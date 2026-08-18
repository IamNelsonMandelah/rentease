require('dotenv').config();
const bcrypt = require('bcryptjs');
const { sequelize, User, Property, Lease, Payment } = require('./models');

async function seed() {
  await sequelize.sync({ force: true }); // WARNING: drops and recreates all tables

  const passwordHash = await bcrypt.hash('Password123!', 10);

  const admin = await User.create({
    name: 'Grace Admin',
    email: 'admin@rentease.test',
    password_hash: passwordHash,
    role: 'admin',
    phone: '0700000001',
  });

  const landlord1 = await User.create({
    name: 'Peter Landlord',
    email: 'peter@rentease.test',
    password_hash: passwordHash,
    role: 'landlord',
    phone: '0700000002',
  });

  const landlord2 = await User.create({
    name: 'Alice Landlord',
    email: 'alice@rentease.test',
    password_hash: passwordHash,
    role: 'landlord',
    phone: '0700000003',
  });

  const tenant1 = await User.create({
    name: 'Brian Tenant',
    email: 'brian@rentease.test',
    password_hash: passwordHash,
    role: 'tenant',
    phone: '0700000004',
  });

  const tenant2 = await User.create({
    name: 'Faith Tenant',
    email: 'faith@rentease.test',
    password_hash: passwordHash,
    role: 'tenant',
    phone: '0700000005',
  });

  const propertiesData = [
    {
      landlord_id: landlord1.id,
      title: 'Sunrise Apartments, 2BR',
      description: 'Bright 2-bedroom unit near the CBD with parking.',
      address: 'Kilimani, Nairobi',
      monthly_rent: 45000,
      bedrooms: 2,
      status: 'available',
    },
    {
      landlord_id: landlord1.id,
      title: 'Garden View Studio',
      description: 'Compact studio, ideal for a single tenant.',
      address: 'Kileleshwa, Nairobi',
      monthly_rent: 25000,
      bedrooms: 1,
      status: 'available',
    },
    {
      landlord_id: landlord2.id,
      title: 'Riverside 3BR Townhouse',
      description: 'Spacious family townhouse with a small garden.',
      address: 'Lavington, Nairobi',
      monthly_rent: 80000,
      bedrooms: 3,
      status: 'available',
    },
    {
      landlord_id: landlord2.id,
      title: 'Baraka Court 1BR',
      description: 'Secure gated compound, walking distance to shops.',
      address: 'South B, Nairobi',
      monthly_rent: 30000,
      bedrooms: 1,
      status: 'available',
    },
  ];

  const properties = await Property.bulkCreate(propertiesData, { returning: true });

  // brian is already renting the Sunrise apartment, with a few months of payments logged
  const activeLease = await Lease.create({
    property_id: properties[0].id,
    tenant_id: tenant1.id,
    start_date: '2026-06-01',
    end_date: '2027-05-31',
    rent_amount: properties[0].monthly_rent,
    status: 'active',
  });
  await properties[0].update({ status: 'leased' });

  await Payment.bulkCreate([
    { lease_id: activeLease.id, amount: 45000, payment_date: '2026-06-01', method: 'mpesa', status: 'completed' },
    { lease_id: activeLease.id, amount: 45000, payment_date: '2026-07-01', method: 'mpesa', status: 'completed' },
    { lease_id: activeLease.id, amount: 45000, payment_date: '2026-08-01', method: 'mpesa', status: 'completed' },
  ]);

  // faith just applied for the townhouse, still waiting on approval
  await Lease.create({
    property_id: properties[2].id,
    tenant_id: tenant2.id,
    start_date: '2026-09-01',
    end_date: '2027-08-31',
    rent_amount: properties[2].monthly_rent,
    status: 'pending',
  });

  console.log('Seed complete.');
  console.log('---');
  console.log('Login with any of these (password: Password123!):');
  console.log(`Admin:    ${admin.email}`);
  console.log(`Landlord: ${landlord1.email} / ${landlord2.email}`);
  console.log(`Tenant:   ${tenant1.email} / ${tenant2.email}`);

  await sequelize.close();
}

seed().catch((err) => {
  console.error('Seeding failed:', err);
  process.exit(1);
});
