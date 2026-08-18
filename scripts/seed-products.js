/**
 * Seed script — inserts realistic sample products for all 6 categories.
 * Usage: node scripts/seed-products.js
 * Safe to re-run (upserts by slug).
 */
require('dotenv').config({ path: '.env.local' });
const mongoose = require('mongoose');

/* ── Schemas (inline so no ESM import issues) ─────────────────────────── */
const CategorySchema = new mongoose.Schema(
  { name: String, slug: { type: String, unique: true }, description: String, displayOrder: Number },
  { timestamps: true }
);
const Category = mongoose.models.Category || mongoose.model('Category', CategorySchema);

const ProductSchema = new mongoose.Schema(
  {
    title:          { type: String, required: true, trim: true },
    slug:           { type: String, required: true, unique: true, trim: true, lowercase: true },
    category:       { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    brand:          { type: String, default: '' },
    price:          { type: Number, required: true, min: 0 },
    description:    { type: String, default: '' },
    images:         { type: [{ url: String, public_id: String }], default: [] },
    videos:         { type: [{ url: String, public_id: String }], default: [] },
    isFeatured:     { type: Boolean, default: false },
    inStock:        { type: Boolean, default: true },
    specifications: { type: [{ key: String, value: String }], default: [] },
  },
  { timestamps: true }
);
const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);

/* ── Product definitions (no images — admin can add via dashboard) ──────── */
const PRODUCTS = [
  /* ── All IT Products ──────────────────────────────────────────── */
  {
    slug: 'sandisk-ultra-128gb-usb-32',
    categorySlug: 'all-it-products',
    title: 'SanDisk Ultra 128GB USB 3.2 Pen Drive',
    brand: 'SanDisk',
    price: 699,
    isFeatured: true,
    inStock: true,
    description:
      'SanDisk Ultra USB 3.2 Gen 1 flash drive with speeds up to 130MB/s. Compact design with SanDisk SecureAccess software. Perfect for transferring files quickly.',
    specifications: [
      { key: 'Capacity', value: '128GB' },
      { key: 'Interface', value: 'USB 3.2 Gen 1' },
      { key: 'Read Speed', value: 'Up to 130 MB/s' },
      { key: 'Form Factor', value: 'Swivel cap' },
    ],
  },
  {
    slug: 'logitech-mk215-wireless-keyboard-mouse',
    categorySlug: 'all-it-products',
    title: 'Logitech MK215 Wireless Keyboard & Mouse Combo',
    brand: 'Logitech',
    price: 1495,
    isFeatured: true,
    inStock: true,
    description:
      'Compact wireless keyboard and mouse combo with 2.4GHz wireless connection. Up to 24 months battery life for the keyboard. Plug-and-play Nano receiver.',
    specifications: [
      { key: 'Connectivity', value: 'Wireless 2.4GHz' },
      { key: 'Keyboard Battery Life', value: 'Up to 24 months' },
      { key: 'Mouse Battery Life', value: 'Up to 12 months' },
      { key: 'Range', value: 'Up to 10 meters' },
    ],
  },
  {
    slug: 'tp-link-tl-wr840n-300mbps-router',
    categorySlug: 'all-it-products',
    title: 'TP-Link TL-WR840N 300Mbps Wireless Router',
    brand: 'TP-Link',
    price: 999,
    isFeatured: false,
    inStock: true,
    description:
      '300Mbps wireless N router for home and small office use. 4 LAN ports, 2 external antennas for wide coverage. Easy setup with Tether app.',
    specifications: [
      { key: 'Speed', value: '300 Mbps' },
      { key: 'Frequency', value: '2.4GHz' },
      { key: 'LAN Ports', value: '4 × 10/100 Mbps' },
      { key: 'Antennas', value: '2 × Fixed External' },
    ],
  },

  /* ── Printers ─────────────────────────────────────────────────── */
  {
    slug: 'canon-pixma-g3010-multifunction-printer',
    categorySlug: 'printers',
    title: 'Canon PIXMA G3010 All-in-One Ink Tank Printer',
    brand: 'Canon',
    price: 13499,
    isFeatured: true,
    inStock: true,
    description:
      'Canon PIXMA G3010 megatank ink tank printer with Wi-Fi. Print, scan and copy with ultra-low running cost. Yields up to 7000 black & 7700 colour pages per bottle.',
    specifications: [
      { key: 'Type', value: 'Ink Tank (MegaTank)' },
      { key: 'Functions', value: 'Print, Scan, Copy' },
      { key: 'Connectivity', value: 'Wi-Fi, USB' },
      { key: 'Print Speed (Black)', value: '8.8 ipm' },
      { key: 'Page Yield (Black)', value: 'Up to 7000 pages' },
    ],
  },
  {
    slug: 'hp-laserjet-1020-plus-printer',
    categorySlug: 'printers',
    title: 'HP LaserJet 1020 Plus Monochrome Laser Printer',
    brand: 'HP',
    price: 8999,
    isFeatured: true,
    inStock: true,
    description:
      'Compact laser printer ideal for home and small office. USB 2.0 connectivity, fast print speeds and low cost per page. Works with HP 12A toner cartridge.',
    specifications: [
      { key: 'Type', value: 'Monochrome Laser' },
      { key: 'Print Speed', value: 'Up to 15 ppm' },
      { key: 'Resolution', value: '600 × 600 dpi' },
      { key: 'Connectivity', value: 'USB 2.0' },
      { key: 'Toner Cartridge', value: 'HP 12A (Q2612A)' },
    ],
  },
  {
    slug: 'epson-l3250-multifunction-ink-tank-printer',
    categorySlug: 'printers',
    title: 'Epson EcoTank L3250 Wi-Fi All-in-One Ink Tank Printer',
    brand: 'Epson',
    price: 14999,
    isFeatured: false,
    inStock: true,
    description:
      'Epson L3250 with Wi-Fi and Epson Smart Panel app support. Print, scan and copy with ultra-low running costs. Large ink tanks with easy-fill design.',
    specifications: [
      { key: 'Type', value: 'Ink Tank (EcoTank)' },
      { key: 'Functions', value: 'Print, Scan, Copy' },
      { key: 'Connectivity', value: 'Wi-Fi, USB' },
      { key: 'Print Speed (Black)', value: '10 ipm' },
      { key: 'Page Yield (Black)', value: 'Up to 4500 pages' },
    ],
  },

  /* ── Laptops ──────────────────────────────────────────────────── */
  {
    slug: 'hp-victus-15-gaming-laptop-ryzen5',
    categorySlug: 'laptops',
    title: 'HP Victus 15 Gaming Laptop (AMD Ryzen 5 / RTX 3050)',
    brand: 'HP',
    price: 62990,
    isFeatured: true,
    inStock: true,
    description:
      'HP Victus 15 gaming laptop with AMD Ryzen 5 5600H, 8GB RAM, 512GB SSD and NVIDIA GeForce RTX 3050 4GB. 144Hz FHD display for smooth gameplay.',
    specifications: [
      { key: 'Processor', value: 'AMD Ryzen 5 5600H' },
      { key: 'RAM', value: '8GB DDR4' },
      { key: 'Storage', value: '512GB NVMe SSD' },
      { key: 'Display', value: '15.6" FHD 144Hz' },
      { key: 'GPU', value: 'NVIDIA RTX 3050 4GB' },
    ],
  },
  {
    slug: 'lenovo-ideapad-slim-3-15iru8',
    categorySlug: 'laptops',
    title: 'Lenovo IdeaPad Slim 3 (Intel Core i5 / 16GB / 512GB)',
    brand: 'Lenovo',
    price: 45990,
    isFeatured: true,
    inStock: true,
    description:
      'Thin and light everyday laptop with Intel Core i5-12th Gen, 16GB RAM and 512GB SSD. Great for students and professionals. Backlit keyboard, 15.6" FHD display.',
    specifications: [
      { key: 'Processor', value: 'Intel Core i5-1235U (12th Gen)' },
      { key: 'RAM', value: '16GB DDR4' },
      { key: 'Storage', value: '512GB NVMe SSD' },
      { key: 'Display', value: '15.6" FHD IPS' },
      { key: 'Battery', value: 'Up to 9 hours' },
    ],
  },
  {
    slug: 'asus-vivobook-15-x1502za',
    categorySlug: 'laptops',
    title: 'Asus VivoBook 15 (Intel Core i3 / 8GB / 512GB)',
    brand: 'Asus',
    price: 34990,
    isFeatured: false,
    inStock: true,
    description:
      'Reliable everyday laptop for students and home use. Intel Core i3-12th Gen, 8GB RAM, 512GB SSD and a bright 15.6" FHD display. Lightweight at 1.7 kg.',
    specifications: [
      { key: 'Processor', value: 'Intel Core i3-1215U (12th Gen)' },
      { key: 'RAM', value: '8GB DDR4' },
      { key: 'Storage', value: '512GB NVMe SSD' },
      { key: 'Display', value: '15.6" FHD' },
      { key: 'Weight', value: '1.7 kg' },
    ],
  },

  /* ── Gaming PCs ───────────────────────────────────────────────── */
  {
    slug: 'budget-gaming-pc-ryzen5-rx6600',
    categorySlug: 'gaming-pcs',
    title: 'Budget Gaming PC — Ryzen 5 5600 + RX 6600',
    brand: 'Custom Build',
    price: 44999,
    isFeatured: true,
    inStock: true,
    description:
      'Entry-level custom gaming desktop perfect for 1080p gaming. AMD Ryzen 5 5600, 16GB DDR4 RAM, 512GB SSD, AMD Radeon RX 6600 8GB. Assembly and testing included.',
    specifications: [
      { key: 'CPU', value: 'AMD Ryzen 5 5600 (6-Core)' },
      { key: 'GPU', value: 'AMD Radeon RX 6600 8GB' },
      { key: 'RAM', value: '16GB DDR4 3200MHz' },
      { key: 'Storage', value: '512GB NVMe SSD' },
      { key: 'Cabinet', value: 'Mid-Tower ATX with RGB' },
    ],
  },
  {
    slug: 'mid-range-gaming-pc-ryzen5-rtx4060',
    categorySlug: 'gaming-pcs',
    title: 'Mid-Range Gaming PC — Ryzen 5 7600 + RTX 4060',
    brand: 'Custom Build',
    price: 74999,
    isFeatured: true,
    inStock: true,
    description:
      'High-performance 1080p/1440p gaming desktop. AMD Ryzen 5 7600, 16GB DDR5 RAM, 1TB NVMe SSD, NVIDIA RTX 4060 8GB. Full assembly, cable management and testing.',
    specifications: [
      { key: 'CPU', value: 'AMD Ryzen 5 7600 (6-Core)' },
      { key: 'GPU', value: 'NVIDIA GeForce RTX 4060 8GB' },
      { key: 'RAM', value: '16GB DDR5 5200MHz' },
      { key: 'Storage', value: '1TB NVMe SSD' },
      { key: 'PSU', value: '650W 80+ Bronze' },
    ],
  },
  {
    slug: 'high-end-gaming-pc-i7-rtx4070',
    categorySlug: 'gaming-pcs',
    title: 'High-End Gaming PC — Intel i7-13700K + RTX 4070',
    brand: 'Custom Build',
    price: 119999,
    isFeatured: false,
    inStock: true,
    description:
      'Top-tier 1440p / 4K gaming beast. Intel Core i7-13700K, 32GB DDR5 RAM, 1TB NVMe SSD, NVIDIA RTX 4070 12GB. Premium RGB build with liquid cooling.',
    specifications: [
      { key: 'CPU', value: 'Intel Core i7-13700K (16-Core)' },
      { key: 'GPU', value: 'NVIDIA GeForce RTX 4070 12GB' },
      { key: 'RAM', value: '32GB DDR5 6000MHz' },
      { key: 'Cooling', value: '240mm AIO Liquid Cooler' },
      { key: 'PSU', value: '750W 80+ Gold' },
    ],
  },

  /* ── CCTV Cameras ─────────────────────────────────────────────── */
  {
    slug: 'hikvision-4ch-dvr-kit-2mp',
    categorySlug: 'cctv-cameras',
    title: 'Hikvision 4-Channel DVR Kit with 4 × 2MP Dome Cameras',
    brand: 'Hikvision',
    price: 8499,
    isFeatured: true,
    inStock: true,
    description:
      'Complete Hikvision 4-channel CCTV kit for home or small shop. Includes 4-port DVR, 4 × 2MP HD dome cameras and all cables. CCTV installation service available.',
    specifications: [
      { key: 'DVR Channels', value: '4 Channels' },
      { key: 'Camera Resolution', value: '2MP (1080p)' },
      { key: 'Night Vision', value: 'Up to 20 metres (IR)' },
      { key: 'Storage', value: 'Supports up to 6TB HDD' },
      { key: 'Remote Access', value: 'Hik-Connect app' },
    ],
  },
  {
    slug: 'cp-plus-8ch-dvr-kit-5mp',
    categorySlug: 'cctv-cameras',
    title: 'CP Plus 8-Channel DVR Kit with 8 × 5MP Cameras',
    brand: 'CP Plus',
    price: 18999,
    isFeatured: true,
    inStock: true,
    description:
      'Professional CP Plus 8-channel 5MP CCTV system with colour night vision cameras. Ideal for shops, offices and farmhouses. Remote monitoring via gCMOS app.',
    specifications: [
      { key: 'DVR Channels', value: '8 Channels' },
      { key: 'Camera Resolution', value: '5MP' },
      { key: 'Night Vision', value: 'Colour Night Vision' },
      { key: 'Storage', value: 'Supports up to 8TB HDD' },
      { key: 'Remote Access', value: 'gCMOS / CP Plus app' },
    ],
  },
  {
    slug: 'dahua-2mp-wifi-ip-dome-camera',
    categorySlug: 'cctv-cameras',
    title: 'Dahua 2MP Wi-Fi IP Dome Camera with Two-Way Audio',
    brand: 'Dahua',
    price: 2799,
    isFeatured: false,
    inStock: true,
    description:
      'Standalone Wi-Fi IP camera for indoor use. Full HD 1080p, two-way audio, motion detection and mobile alerts. Easy setup via DMSS app — no DVR required.',
    specifications: [
      { key: 'Resolution', value: '2MP (1080p Full HD)' },
      { key: 'Connectivity', value: 'Wi-Fi (2.4GHz)' },
      { key: 'Night Vision', value: 'Up to 10 metres (IR)' },
      { key: 'Audio', value: 'Two-Way Audio' },
      { key: 'App', value: 'DMSS (iOS & Android)' },
    ],
  },

  /* ── Trolley Speakers ─────────────────────────────────────────── */
  {
    slug: 'zebronics-zeb-bt9400ruf-trolley-speaker',
    categorySlug: 'trolley-speakers',
    title: 'Zebronics Zeb-BT9400RUCF 200W Trolley Speaker',
    brand: 'Zebronics',
    price: 8999,
    isFeatured: true,
    inStock: true,
    description:
      '200W RMS wireless trolley speaker with built-in FM radio, USB, SD card and Bluetooth 5.0. LED display, remote control, and telescopic handle with wheels.',
    specifications: [
      { key: 'Output Power', value: '200W RMS' },
      { key: 'Connectivity', value: 'Bluetooth 5.0, USB, SD Card, FM, AUX' },
      { key: 'Battery', value: 'Rechargeable, 4–6 hours backup' },
      { key: 'Display', value: 'LED Display with Remote' },
      { key: 'Special', value: 'Telescopic handle + wheels' },
    ],
  },
  {
    slug: 'kroak-t8-pro-120w-trolley-speaker',
    categorySlug: 'trolley-speakers',
    title: 'KROAK T8 Pro 120W Portable Party Speaker',
    brand: 'KROAK',
    price: 5499,
    isFeatured: true,
    inStock: true,
    description:
      'Portable 120W party speaker with colourful RGB lighting, Bluetooth 5.0, USB, FM radio and microphone support. Perfect for small events and functions.',
    specifications: [
      { key: 'Output Power', value: '120W' },
      { key: 'Connectivity', value: 'Bluetooth 5.0, USB, FM, AUX, Mic' },
      { key: 'Lighting', value: 'RGB LED lighting' },
      { key: 'Battery', value: 'Rechargeable Li-ion, ~5 hours' },
      { key: 'Weight', value: 'Approx 5.5 kg' },
    ],
  },
  {
    slug: 'befree-sound-bfs-26-dual-12-speaker',
    categorySlug: 'trolley-speakers',
    title: 'beFree Sound Dual 12" 600W Bluetooth Tower Speaker',
    brand: 'beFree Sound',
    price: 15999,
    isFeatured: false,
    inStock: true,
    description:
      'Professional 600W tower speaker with dual 12" woofers and LED lighting. Bluetooth, USB, SD, FM, AUX and microphone input. Suitable for large events and DJ use.',
    specifications: [
      { key: 'Output Power', value: '600W Peak' },
      { key: 'Woofers', value: 'Dual 12" woofers' },
      { key: 'Connectivity', value: 'Bluetooth, USB, SD, FM, AUX, Mic' },
      { key: 'Lighting', value: 'Multi-colour LED' },
      { key: 'Height', value: 'Approx 105 cm' },
    ],
  },
];

/* ── Main ────────────────────────────────────────────────────────────── */
async function main() {
  if (!process.env.MONGODB_URI) {
    console.error('❌  MONGODB_URI is not set. Add it to .env.local first.');
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGODB_URI);
  console.log('✅  Connected to MongoDB.\n');

  // Load category map slug → ObjectId
  const categories = await Category.find({});
  if (!categories.length) {
    console.error('❌  No categories found. Run seed-categories.js first.');
    await mongoose.disconnect();
    process.exit(1);
  }
  const catMap = Object.fromEntries(categories.map((c) => [c.slug, c._id]));

  let seeded = 0;
  let skipped = 0;
  for (const p of PRODUCTS) {
    const categoryId = catMap[p.categorySlug];
    if (!categoryId) {
      console.warn(`⚠️  Unknown category slug: ${p.categorySlug} — skipping ${p.slug}`);
      skipped++;
      continue;
    }
    const { categorySlug, ...productData } = p;
    await Product.findOneAndUpdate(
      { slug: productData.slug },
      { ...productData, category: categoryId },
      { upsert: true, new: true }
    );
    console.log(`  ✓ ${productData.title}`);
    seeded++;
  }

  console.log(`\n🎉  Done! ${seeded} products seeded${skipped ? `, ${skipped} skipped` : ''}.`);
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
