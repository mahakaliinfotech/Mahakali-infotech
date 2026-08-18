/**
 * Run to seed/reset the admin user with username 'sachin' and password '123456'.
 * Usage: node scripts/seed-admin.js
 */
require('dotenv').config({ path: '.env.local' });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const AdminSchema = new mongoose.Schema(
  {
    username: { type: String, unique: true, lowercase: true, trim: true },
    passwordHash: String,
  },
  { timestamps: true }
);
const Admin = mongoose.models.Admin || mongoose.model('Admin', AdminSchema);

async function main() {
  if (!process.env.MONGODB_URI) {
    console.error('MONGODB_URI is not set. Add it to .env.local first.');
    process.exit(1);
  }

  const username = 'sachin';
  const password = '123456';

  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB.');

  const passwordHash = await bcrypt.hash(password, 10);
  
  // Clear any old admins first to avoid email/username collision issues
  await Admin.deleteMany({});
  
  const admin = await Admin.create({
    username,
    passwordHash
  });

  console.log(`Admin user seeded successfully!`);
  console.log(`Username: ${admin.username}`);
  console.log(`Password: 123456`);
  
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
