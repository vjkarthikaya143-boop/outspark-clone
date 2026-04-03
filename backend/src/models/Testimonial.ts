import mongoose, { Schema, Document } from 'mongoose';

export interface ITestimonial extends Document {
  name: string;
  text: string;
  product?: string;
  rating?: number;
  avatar?: string;
  isActive: boolean;
  createdAt: Date;
}

const testimonialSchema = new Schema<ITestimonial>({
  name: { type: String, required: true },
  text: { type: String, required: true },
  product: { type: String },
  rating: { type: Number, min: 1, max: 5 },
  avatar: { type: String },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<ITestimonial>('Testimonial', testimonialSchema);
