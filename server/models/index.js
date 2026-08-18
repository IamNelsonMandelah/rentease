const sequelize = require('../config/db');
const User = require('./User');
const Property = require('./Property');
const Lease = require('./Lease');
const Payment = require('./Payment');

// User -> Property (landlord lists properties)
User.hasMany(Property, { foreignKey: 'landlord_id', as: 'properties' });
Property.belongsTo(User, { foreignKey: 'landlord_id', as: 'landlord' });

// User -> Lease (tenant rents), Property -> Lease
User.hasMany(Lease, { foreignKey: 'tenant_id', as: 'leases' });
Lease.belongsTo(User, { foreignKey: 'tenant_id', as: 'tenant' });

Property.hasMany(Lease, { foreignKey: 'property_id', as: 'leases' });
Lease.belongsTo(Property, { foreignKey: 'property_id', as: 'property' });

// Lease -> Payment
Lease.hasMany(Payment, { foreignKey: 'lease_id', as: 'payments' });
Payment.belongsTo(Lease, { foreignKey: 'lease_id', as: 'lease' });

module.exports = { sequelize, User, Property, Lease, Payment };
