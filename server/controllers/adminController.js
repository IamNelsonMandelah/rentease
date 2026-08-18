const { User, Property, Lease, Payment } = require('../models');

exports.listUsers = async (req, res) => {
  try {
    const users = await User.findAll({ attributes: { exclude: ['password_hash'] } });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch users', error: err.message });
  }
};

exports.setUserActive = async (req, res) => {
  try {
    const { is_active } = req.body;
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.is_active = is_active;
    await user.save();
    res.json({ id: user.id, is_active: user.is_active });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update user', error: err.message });
  }
};

exports.listAllProperties = async (req, res) => {
  try {
    const properties = await Property.findAll();
    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch properties', error: err.message });
  }
};

exports.flagProperty = async (req, res) => {
  try {
    const property = await Property.findByPk(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });

    property.status = 'flagged';
    await property.save();
    res.json(property);
  } catch (err) {
    res.status(500).json({ message: 'Failed to flag property', error: err.message });
  }
};

exports.stats = async (req, res) => {
  try {
    const [totalProperties, activeLeases, totalRevenue, totalUsers] = await Promise.all([
      Property.count(),
      Lease.count({ where: { status: 'active' } }),
      Payment.sum('amount', { where: { status: 'completed' } }),
      User.count(),
    ]);

    res.json({
      totalProperties,
      activeLeases,
      totalRevenue: totalRevenue || 0,
      totalUsers,
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch stats', error: err.message });
  }
};
