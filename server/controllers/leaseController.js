const { Lease, Property, User } = require('../models');

// Tenant: apply for a lease on a property
exports.applyForLease = async (req, res) => {
  try {
    const { property_id, start_date, end_date } = req.body;
    const property = await Property.findByPk(property_id);

    if (!property || property.status !== 'available') {
      return res.status(400).json({ message: 'Property not available for lease' });
    }

    const lease = await Lease.create({
      property_id,
      tenant_id: req.user.id,
      start_date,
      end_date,
      rent_amount: property.monthly_rent,
      status: 'pending',
    });

    res.status(201).json(lease);
  } catch (err) {
    res.status(500).json({ message: 'Failed to apply for lease', error: err.message });
  }
};

// Tenant: view own leases
exports.myLeases = async (req, res) => {
  try {
    const leases = await Lease.findAll({
      where: { tenant_id: req.user.id },
      include: [{ model: Property, as: 'property' }],
    });
    res.json(leases);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch leases', error: err.message });
  }
};

// Landlord: view leases on their properties
exports.landlordLeases = async (req, res) => {
  try {
    const leases = await Lease.findAll({
      include: [
        { model: Property, as: 'property', where: { landlord_id: req.user.id } },
        { model: User, as: 'tenant', attributes: ['id', 'name', 'phone', 'email'] },
      ],
    });
    res.json(leases);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch leases', error: err.message });
  }
};

// Landlord: approve a pending lease application
exports.approveLease = async (req, res) => {
  try {
    const lease = await Lease.findByPk(req.params.id, {
      include: [{ model: Property, as: 'property' }],
    });
    if (!lease) return res.status(404).json({ message: 'Lease not found' });
    if (lease.property.landlord_id !== req.user.id) {
      return res.status(403).json({ message: 'Not your property' });
    }

    lease.status = 'active';
    await lease.save();
    await lease.property.update({ status: 'leased' });

    res.json(lease);
  } catch (err) {
    res.status(500).json({ message: 'Failed to approve lease', error: err.message });
  }
};

exports.rejectLease = async (req, res) => {
  try {
    const lease = await Lease.findByPk(req.params.id, {
      include: [{ model: Property, as: 'property' }],
    });
    if (!lease) return res.status(404).json({ message: 'Lease not found' });
    if (lease.property.landlord_id !== req.user.id) {
      return res.status(403).json({ message: 'Not your property' });
    }

    lease.status = 'rejected';
    await lease.save();

    res.json(lease);
  } catch (err) {
    res.status(500).json({ message: 'Failed to reject lease', error: err.message });
  }
};

// Landlord: end an active lease, freeing up the property
exports.endLease = async (req, res) => {
  try {
    const lease = await Lease.findByPk(req.params.id, {
      include: [{ model: Property, as: 'property' }],
    });
    if (!lease) return res.status(404).json({ message: 'Lease not found' });
    if (lease.property.landlord_id !== req.user.id) {
      return res.status(403).json({ message: 'Not your property' });
    }

    lease.status = 'ended';
    await lease.save();
    await lease.property.update({ status: 'available' });

    res.json(lease);
  } catch (err) {
    res.status(500).json({ message: 'Failed to end lease', error: err.message });
  }
};
