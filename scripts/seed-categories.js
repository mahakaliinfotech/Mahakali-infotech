/**
 * Run once to seed the 6 product categories.
 * Usage: node scripts/seed-categories.js
 */
require('dotenv').config({ path: '.env.local' });
const mongoose = require('mongoose');

const CATEGORIES = [
  { name: 'All IT Products', slug: 'all-it-products', description: 'General IT products and accessories for home and office.', displayOrder: 1 },
  { name: 'Printers', slug: 'printers', description: 'Printers from all major brands — inkjet, laser and multifunction.', displayOrder: 2 },
  { name: 'Laptops', slug: 'laptops', description: 'Laptops from all major brands for work, study and everyday use.', displayOrder: 3 },
  { name: 'Gaming PCs', slug: 'gaming-pcs', description: 'Custom-built new PCs and gaming PCs to your specification.', displayOrder: 4 },
  { name: 'CCTV Cameras', slug: 'cctv-cameras', description: 'CCTV cameras from all major brands, with installation and fitting service.', displayOrder: 5 },
  { name: 'Trolley Speakers', slug: 'trolley-speakers', description: 'Trolley speakers for events, functions and everyday use.', displayOrder: 6 },
];

const CategorySchema = new mongoose.Schema(
  {
    name: String,
    slug: { type: String, unique: true },
    description: String,
    image: String,
    displayOrder: Number,
  },
  { timestamps: true }
);
const Category = mongoose.models.Category || mongoose.model('Category', CategorySchema);

async function main() {
  if (!process.env.MONGODB_URI) {
    console.error('MONGODB_URI is not set. Add it to .env.local first.');
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB.');

  for (const cat of CATEGORIES) {
    await Category.findOneAndUpdate({ slug: cat.slug }, cat, { upsert: true, new: true });
    console.log(`Upserted category: ${cat.name}`);
  }

  console.log('Done seeding categories.');
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
