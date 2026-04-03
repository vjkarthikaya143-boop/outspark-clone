import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: 'resume' | 'linkedin' | 'combo';
  features: string[];
  imageUrl?: string;
  isActive: boolean;
  createdAt: Date;
}

const productSchema = new Schema<IProduct>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  originalPrice: { type: Number },
  category: { type: String, enum: ['resume', 'linkedin', 'combo'], required: true },
  features: [{ type: String }],
  imageUrl: { type: String },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<IProduct>('Product', productSchema);
