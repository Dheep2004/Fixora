require('dotenv').config();
const bcrypt = require('bcryptjs');
const { connectDb } = require('./db');
const User = require('./models/User');
const Staff = require('./models/Staff');

// Demo users seeded into the database for testing and presentations
const USERS = [
  { name: 'Student User', email: 'student@college.edu', password: 'student123', role: 'student' },
  { name: 'Admin User', email: 'admin@college.edu', password: 'admin123', role: 'admin' },
];

// Demo maintenance staff seeded into the database
const STAFF = [
  { name: 'R. Kumar', trade: 'Plumber', phone: '9800000001', key: 'R. Kumar (Plumber)' },
  { name: 'S. Verma', trade: 'AV technician', phone: '9800000002', key: 'S. Verma (AV)' },
  { name: 'M. Singh', trade: 'Electrician', phone: '9800000003', key: 'M. Singh (Electrician)' },
  { name: 'Housekeeping team', trade: 'Cleaning and sanitation', phone: '9800000004', key: 'Housekeeping' },
];

async function seed() {
  await connectDb();

  // Insert demo users (skip if already present)
  for (const u of USERS) {
    const exists = await User.findOne({ email: u.email });
    if (exists) {
      console.log(`Skipped existing user: ${u.email}`);
      continue;
    }
    const hash = await bcrypt.hash(u.password, 10);
    await User.create({ name: u.name, email: u.email, password: hash, role: u.role });
    console.log(`Created user: ${u.email} (${u.role})`);
  }

  // Insert demo staff (skip if already present)
  for (const s of STAFF) {
    const exists = await Staff.findOne({ key: s.key });
    if (exists) {
      console.log(`Skipped existing staff: ${s.key}`);
      continue;
    }
    await Staff.create(s);
    console.log(`Created staff: ${s.key}`);
  }

  console.log('Seed complete.');
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
