import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/outspark';

const productSchema = new mongoose.Schema({
  title: String,
  description: String,
  price: Number,
  originalPrice: Number,
  category: String,
  features: [String],
  imageUrl: String,
  isActive: Boolean,
  createdAt: Date
});

const blogSchema = new mongoose.Schema({
  title: String,
  slug: String,
  content: String,
  excerpt: String,
  author: String,
  imageUrl: String,
  category: String,
  isPublished: Boolean,
  createdAt: Date,
  updatedAt: Date
});

const testimonialSchema = new mongoose.Schema({
  name: String,
  text: String,
  product: String,
  rating: Number,
  avatar: String,
  isActive: Boolean,
  createdAt: Date
});

const Product = mongoose.model('Product', productSchema);
const Blog = mongoose.model('Blog', blogSchema);
const Testimonial = mongoose.model('Testimonial', testimonialSchema);

const products = [
  {
    title: 'Expert Resume Makeover',
    description: 'Our professionals rewrite resumes that recruiters / HR love.',
    price: 8999,
    originalPrice: 6000,
    category: 'resume',
    features: [
      'Professional resume rewrite by experts',
      'ATS-optimized formatting',
      'Industry-specific keywords',
      'Unlimited revisions',
      '24-hour delivery'
    ],
    isActive: true,
    createdAt: new Date()
  },
  {
    title: 'AI Resume Enhancer',
    description: 'Give your current resume an AI-powered makeover to clear ATS shortlisting.',
    price: 2999,
    category: 'resume',
    features: [
      'AI-powered formatting',
      'Keyword optimization',
      'ATS compatibility check',
      'Multiple format options'
    ],
    isActive: true,
    createdAt: new Date()
  },
  {
    title: 'LinkedIn Profile Makeover',
    description: 'We rewrite your full LinkedIn profile to help you get found & boost your career growth.',
    price: 9999,
    originalPrice: 8999,
    category: 'linkedin',
    features: [
      'Complete profile rewrite',
      'Headline optimization',
      'Summary crafting',
      'Experience highlighting',
      'Skills & endorsements strategy'
    ],
    isActive: true,
    createdAt: new Date()
  },
  {
    title: 'Post Buddy for LinkedIn',
    description: 'Your personal LinkedIn assistant - tells you what to post, when to post, & how to grow.',
    price: 4999,
    category: 'linkedin',
    features: [
      'Daily post ideas',
      'Content calendar',
      'Trending topics',
      'Engagement tips',
      'Growth analytics'
    ],
    isActive: true,
    createdAt: new Date()
  }
];

const testimonials = [
  { name: 'Neha Sharma', text: 'Resume toh tha, but calls nahi aa rahe the. OutSpark ne jo polish kiya, next week hi 3 interviews mil gaye!', product: 'Expert Resume Makeover', rating: 5, isActive: true, createdAt: new Date() },
  { name: 'Rohit Joshi', text: "Wasn't sure AI can improve resumes... but damn, this actually worked. Recruiters finally replying.", product: 'AI Resume Enhancer', rating: 5, isActive: true, createdAt: new Date() },
  { name: 'Siddharth G.', text: 'I had no clue what to post on LinkedIn. Post Buddy literally gave me a full plan with daily ideas. Game changer!', product: 'Post Buddy', rating: 5, isActive: true, createdAt: new Date() },
  { name: 'Surbhi T.', text: "OutSpark's team didn't just fix my resume - they made me sound like the best version of myself.", product: 'Expert Resume Makeover', rating: 5, isActive: true, createdAt: new Date() },
  { name: 'Madhav Zaveri', text: 'They really understood my career goals and shaped the resume accordingly. It felt personal.', product: 'Expert Resume Makeover', rating: 5, isActive: true, createdAt: new Date() },
  { name: 'Shruti Rana', text: "I always thought my resume was fine until I used OutSpark's Resume Checker — it showed exactly what needed fixing.", product: 'AI Resume Enhancer', rating: 5, isActive: true, createdAt: new Date() },
  { name: 'Harshil Verma', text: "OutSpark's LinkedIn makeover helped me appear in more search results. I saw a noticeable spike in profile views.", product: 'LinkedIn Makeover', rating: 5, isActive: true, createdAt: new Date() },
  { name: 'Abhishek Motghare', text: 'I am good with the resume; all the details look good and correct.', product: 'Expert Resume Makeover', rating: 5, isActive: true, createdAt: new Date() },
  { name: 'Aarav Malhotra', text: 'Before OutSpark, I was applying everywhere and hearing nothing back. Now after using the AI Resume Enhancer, my resume looks sharp, ATS-ready.', product: 'AI Resume Enhancer', rating: 5, isActive: true, createdAt: new Date() },
  { name: 'Yuvraj Tapse', text: 'Thanks for the quick TAT! Appreciate the team\'s politeness and prompt delivery.', product: 'LinkedIn Makeover', rating: 5, isActive: true, createdAt: new Date() }
];

const blogs = [
  {
    title: 'How to create a LinkedIn impressive profile that gets noticed',
    slug: 'how-to-create-a-linkedin-impressive-profile',
    excerpt: 'Have you ever wondered how some people are constantly active on LinkedIn',
    content: 'Full blog content here...',
    author: 'Laxmi Eturi',
    category: 'LinkedIn',
    isPublished: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    title: '8 best resume hacks to make your resume stand out',
    slug: '8-best-resume-hacks-to-make-your-resume-stand-out',
    excerpt: 'A great resume stands out by clearly communicating intent, aligning with job requirements.',
    content: 'Full blog content here...',
    author: 'Laxmi Eturi',
    category: 'Resume',
    isPublished: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    title: 'How to end your resume - Tips for a powerful closing',
    slug: 'how-to-end-your-resume-tips-for-a-powerful-closing',
    excerpt: 'When reviewing your resume, hiring managers typically focus on key sections.',
    content: 'Full blog content here...',
    author: 'Laxmi Eturi',
    category: 'Resume',
    isPublished: true,
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    await Product.deleteMany({});
    await Testimonial.deleteMany({});
    await Blog.deleteMany({});

    await Product.insertMany(products);
    console.log(`✅ Inserted ${products.length} products`);

    await Testimonial.insertMany(testimonials);
    console.log(`✅ Inserted ${testimonials.length} testimonials`);

    await Blog.insertMany(blogs);
    console.log(`✅ Inserted ${blogs.length} blogs`);

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📦 Data Summary:');
    console.log(`   - Products: ${products.length}`);
    console.log(`   - Testimonials: ${testimonials.length}`);
    console.log(`   - Blog Posts: ${blogs.length}`);

    await mongoose.connection.close();
    console.log('\n👋 Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seed();
