/**
 * Run once to create (or reset) the single admin user.
 * Usage: ADMIN_EMAIL=you@example.com ADMIN_PASSWORD=yourpassword node scripts/seed-admin.js
 * Falls back to ADMIN_EMAIL from .env.local if ADMIN_PASSWORD is supplied via CLI env only.
 */
require('dotenv').config({ path: '.env.local' });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const readline = require('readline');

const AdminSchema = new mongoose.Schema(
  {
    email: { type: String, unique: true, lowercase: true, trim: true },
    passwordHash: String,
  },
  { timestamps: true }
);
const Admin = mongoose.models.Admin || mongoose.model('Admin', AdminSchema);

function prompt(question) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => rl.question(question, (answer) => {
    rl.close();
    resolve(answer);
  }));
}

async function main() {
  if (!process.env.MONGODB_URI) {
    console.error('MONGODB_URI is not set. Add it to .env.local first.');
    process.exit(1);
  }

  const email = process.env.ADMIN_EMAIL || (await prompt('Admin email: '));
  const password = process.env.ADMIN_PASSWORD || (await prompt('Admin password: '));

  if (!email || !password) {
    console.error('Email and password are required.');
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB.');

  const passwordHash = await bcrypt.hash(password, 10);
  const admin = await Admin.findOneAndUpdate(
    { email: email.toLowerCase() },
    { email: email.toLowerCase(), passwordHash },
    { upsert: true, new: true }
  );

  console.log(`Admin user ready: ${admin.email}`);
  console.log('(Also set ADMIN_EMAIL in .env.local to this email for reference.)');
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
