/**
 * Seed clean script — deletes all products and inserts 2 premium testing products with multiple photos.
 * Usage: node scripts/seed-clean.js
 */
require('dotenv').config({ path: '.env.local' });
const mongoose = require('mongoose');

// Schemas
const CategorySchema = new mongoose.Schema(
  { name: String, slug: { type: String, unique: true }, description: String, displayOrder: Number },
  { timestamps: true }
);
const Category = mongoose.models.Category || mongoose.model('Category', CategorySchema);

const ProductSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    brand: { type: String, default: '' },
    price: { type: Number, required: true, min: 0 },
    description: { type: String, default: '' },
    images: { type: [{ url: String, public_id: String }], default: [] },
    videos: { type: [{ url: String, public_id: String }], default: [] },
    isFeatured: { type: Boolean, default: false },
    inStock: { type: Boolean, default: true },
    isActive: { type: Boolean, default: true },
    specifications: { type: [{ key: String, value: String }], default: [] },
  },
  { timestamps: true }
);
const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);

async function main() {
  if (!process.env.MONGODB_URI) {
    console.error('MONGODB_URI is not set in .env.local');
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB.');

  // Delete all existing products
  const deleteRes = await Product.deleteMany({});
  console.log(`Deleted ${deleteRes.deletedCount} existing products.`);

  // Fetch categories
  const laptopCat = await Category.findOne({ slug: 'laptops' });
  const printerCat = await Category.findOne({ slug: 'printers' });

  if (!laptopCat || !printerCat) {
    console.error('Error: "laptops" and "printers" categories must exist first. Run npm run seed:all or node scripts/seed-categories.js.');
    await mongoose.disconnect();
    process.exit(1);
  }

  // Insert 2 high-quality testing products with multiple image urls
  const testProducts = [
    {
      title: 'HP Pavilion 15 Gaming Laptop (Testing)',
      slug: 'hp-pavilion-15-gaming-laptop-testing',
      category: laptopCat._id,
      brand: 'HP',
      price: 64999,
      description: 'Experience high-grade graphics and processing power for gaming and multitasking, plus improved thermal cooling for overall performance and stability. Features a beautiful micro-edge bezel display and custom-tuned audio.',
      isFeatured: true,
      inStock: true,
      isActive: true,
      images: [
        {
          url: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=600&auto=format&fit=crop',
          public_id: 'hp-pavilion-testing-image-1'
        },
        {
          url: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=600&auto=format&fit=crop',
          public_id: 'hp-pavilion-testing-image-2'
        },
        {
          url: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=600&auto=format&fit=crop',
          public_id: 'hp-pavilion-testing-image-3'
        }
      ],
      specifications: [
        { key: 'Processor', value: 'AMD Ryzen 5-5600H' },
        { key: 'RAM', value: '16GB DDR4' },
        { key: 'Storage', value: '512GB NVMe SSD' },
        { key: 'Graphics', value: 'NVIDIA GTX 1650 4GB' }
      ]
    },
    {
      title: 'Canon PIXMA G3010 Ink Tank Printer (Testing)',
      slug: 'canon-pixma-g3010-ink-tank-printer-testing',
      category: printerCat._id,
      brand: 'Canon',
      price: 13499,
      description: 'Designed for high volume printing at low running cost, this high performance wireless multi-function printer combines compact design and borderless photo printing up to A4 size.',
      isFeatured: true,
      inStock: true,
      isActive: true,
      images: [
        {
          url: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?q=80&w=600&auto=format&fit=crop',
          public_id: 'canon-printer-testing-image-1'
        },
        {
          url: 'https://images.unsplash.com/photo-1557200134-90327ee9fafa?q=80&w=600&auto=format&fit=crop',
          public_id: 'canon-printer-testing-image-2'
        },
        {
          url: 'https://images.unsplash.com/photo-1562408590-e32931084e23?q=80&w=600&auto=format&fit=crop',
          public_id: 'canon-printer-testing-image-3'
        }
      ],
      specifications: [
        { key: 'Function', value: 'Print, Scan, Copy' },
        { key: 'Connectivity', value: 'Wireless LAN, USB 2.0' },
        { key: 'Ink Bottle Yield', value: '7,000 pages (Color)' },
        { key: 'Print Speed', value: '8.8 ipm (Mono) / 5.0 ipm (Color)' }
      ]
    }
  ];

  for (const prod of testProducts) {
    await Product.create(prod);
    console.log(`Created testing product: ${prod.title}`);
  }

  console.log('Seeding testing products complete.');
  
  // Try clearing Upstash Redis cache if configured
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    try {
      const { Redis } = require('@upstash/redis');
      const redis = new Redis({
        url: process.env.UPSTASH_REDIS_REST_URL,
        token: process.env.UPSTASH_REDIS_REST_TOKEN,
      });
      const keys = await redis.keys('public:*');
      if (keys && keys.length > 0) {
        await redis.del(...keys);
        console.log('Invalidated Redis cache.');
      }
    } catch (err) {
      console.warn('Could not invalidate Redis cache:', err.message);
    }
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
