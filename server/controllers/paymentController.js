const { Payment, Lease, Property } = require('../models');

// Tenant: make a rent payment against their active lease
exports.makePayment = async (req, res) => {
  try {
    const { lease_id, amount, method } = req.body;
    const lease = await Lease.findByPk(lease_id);

    if (!lease || lease.tenant_id !== req.user.id) {
      return res.status(403).json({ message: 'Not your lease' });
    }
    if (lease.status !== 'active') {
      return res.status(400).json({ message: 'Lease is not active' });
    }

    const payment = await Payment.create({
      lease_id,
      amount,
      method: method || 'manual',
      status: 'completed',
    });

    res.status(201).json(payment);
  } catch (err) {
    res.status(500).json({ message: 'Payment failed', error: err.message });
  }
};

// Tenant: view own payment history
exports.myPayments = async (req, res) => {
  try {
    const payments = await Payment.findAll({
      include: [{ model: Lease, as: 'lease', where: { tenant_id: req.user.id } }],
    });
    res.json(payments);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch payments', error: err.message });
  }
};

// Landlord: view payments received across their properties
exports.landlordPayments = async (req, res) => {
  try {
    const payments = await Payment.findAll({
      include: [{
        model: Lease,
        as: 'lease',
        include: [{ model: Property, as: 'property', where: { landlord_id: req.user.id } }],
      }],
    });
    res.json(payments);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch payments', error: err.message });
  }
};
