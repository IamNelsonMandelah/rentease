const { Property, User } = require('../models');
const { Op } = require('sequelize');

// Public: browse available properties, with optional filters
exports.listProperties = async (req, res) => {
  try {
    const { location, minPrice, maxPrice, bedrooms } = req.query;
    const where = { status: 'available' };

    if (location) where.address = { [Op.like]: `%${location}%` };
    if (bedrooms) where.bedrooms = bedrooms;
    if (minPrice || maxPrice) {
      where.monthly_rent = {};
      if (minPrice) where.monthly_rent[Op.gte] = minPrice;
      if (maxPrice) where.monthly_rent[Op.lte] = maxPrice;
    }

    const properties = await Property.findAll({
      where,
      include: [{ model: User, as: 'landlord', attributes: ['id', 'name', 'phone'] }],
    });
    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch properties', error: err.message });
  }
};

exports.getProperty = async (req, res) => {
  try {
    const property = await Property.findByPk(req.params.id, {
      include: [{ model: User, as: 'landlord', attributes: ['id', 'name', 'phone'] }],
    });
    if (!property) return res.status(404).json({ message: 'Property not found' });
    res.json(property);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch property', error: err.message });
  }
};

// Landlord: create a listing
exports.createProperty = async (req, res) => {
  try {
    const { title, description, address, monthly_rent, bedrooms } = req.body;
    const property = await Property.create({
      landlord_id: req.user.id,
      title,
      description,
      address,
      monthly_rent,
      bedrooms,
    });
    res.status(201).json(property);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create property', error: err.message });
  }
};

// Landlord: update own listing (or admin)
exports.updateProperty = async (req, res) => {
  try {
    const property = await Property.findByPk(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });

    if (req.user.role !== 'admin' && property.landlord_id !== req.user.id) {
      return res.status(403).json({ message: 'Not your listing' });
    }

    await property.update(req.body);
    res.json(property);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update property', error: err.message });
  }
};

exports.deleteProperty = async (req, res) => {
  try {
    const property = await Property.findByPk(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });

    if (req.user.role !== 'admin' && property.landlord_id !== req.user.id) {
      return res.status(403).json({ message: 'Not your listing' });
    }

    await property.destroy();
    res.json({ message: 'Property deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete property', error: err.message });
  }
};

// Landlord: view properties they own
exports.myProperties = async (req, res) => {
  try {
    const properties = await Property.findAll({ where: { landlord_id: req.user.id } });
    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch properties', error: err.message });
  }
};
