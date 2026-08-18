import mongoose from 'mongoose';

const MediaSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    public_id: { type: String, required: true },
  },
  { _id: false }
);

const SpecSchema = new mongoose.Schema(
  {
    key: { type: String, required: true },
    value: { type: String, required: true },
  },
  { _id: false }
);

const ProductSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    brand: { type: String, default: '' },
    price: { type: Number, required: true, min: 0 },
    description: { type: String, default: '' },
    images: { type: [MediaSchema], default: [] },
    videos: { type: [MediaSchema], default: [] },
    isFeatured: { type: Boolean, default: false },
    inStock: { type: Boolean, default: true },
    isActive: { type: Boolean, default: true },
    specifications: { type: [SpecSchema], default: [] },
  },
  { timestamps: true }
);

ProductSchema.index({ category: 1, isFeatured: 1 });

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);
