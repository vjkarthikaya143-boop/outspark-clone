export const API_URL = 'http://localhost:5000/api';

export const COLORS = {
  primary: '#FF6B35',
  secondary: '#2D3142',
  accent: '#4F5D75',
  background: '#FFFFFF',
  text: '#1A1A2E',
  lightText: '#6C757D',
  success: '#28A745',
  error: '#DC3545',
  warning: '#FFC107',
  white: '#FFFFFF',
  lightGray: '#F8F9FA',
  gray: '#E9ECEF',
  darkGray: '#343A40',
};

export const PRODUCTS = [
  {
    id: '1',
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
      '24-hour delivery',
    ],
    link: '/expert-resume-maker',
  },
  {
    id: '2',
    title: 'AI Resume Enhancer',
    description: 'Give your current resume an AI-powered makeover to clear ATS shortlisting.',
    price: 2999,
    category: 'resume',
    features: [
      'AI-powered formatting',
      'Keyword optimization',
      'ATS compatibility check',
      'Multiple format options',
    ],
    link: '/ai-resume-enhancer',
  },
  {
    id: '3',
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
      'Skills & endorsements strategy',
    ],
    link: '/profile-makeover-linkedin',
  },
  {
    id: '4',
    title: 'Post Buddy for LinkedIn',
    description: 'Your personal LinkedIn assistant - tells you what to post, when to post, & how to grow.',
    price: 4999,
    category: 'linkedin',
    features: [
      'Daily post ideas',
      'Content calendar',
      'Trending topics',
      'Engagement tips',
      'Growth analytics',
    ],
    link: '/linkedin-post-buddy',
  },
];

export const TESTIMONIALS = [
  {
    id: '1',
    name: 'Neha Sharma',
    text: 'Resume toh tha, but calls nahi aa rahe the. OutSpark ne jo polish kiya, next week hi 3 interviews mil gaye!',
  },
  {
    id: '2',
    name: 'Rohit Joshi',
    text: "Wasn't sure AI can improve resumes... but damn, this actually worked. Recruiters finally replying.",
  },
  {
    id: '3',
    name: 'Siddharth G.',
    text: 'I had no clue what to post on LinkedIn. Post Buddy literally gave me a full plan with daily ideas. Game changer!',
  },
  {
    id: '4',
    name: 'Surbhi T.',
    text: "OutSpark's team didn't just fix my resume - they made me sound like the best version of myself.",
  },
  {
    id: '5',
    name: 'Madhav Zaveri',
    text: 'They really understood my career goals and shaped the resume accordingly. It felt personal.',
  },
];

export const TRUSTED_BY = [
  'Times Internet', 'HCL', 'Adobe', 'Naukri', 'TCS', 'Microsoft', 'Flipkart',
  'Genpact', 'ISRO', 'Dabur', 'Adani', 'Paytm', 'Airtel', 'Walmart',
  'Amazon', 'IBM', 'Google', 'Sony', 'Bosch', 'Facebook',
];

export const CAREER_STAGES = [
  {
    title: 'Early Career',
    subtitle: 'Entry-Level Professionals',
    products: ['AI Resume Enhancer', 'Expert Resume Makeover', 'LinkedIn Profile Review'],
  },
  {
    title: 'Mid-Level Career',
    subtitle: 'Growth-Oriented Professionals',
    products: ['AI Resume Enhancer', 'Expert Resume Makeover', 'LinkedIn Makeover'],
  },
  {
    title: 'Senior-Level Career',
    subtitle: 'Leadership',
    products: ['Expert Resume Makeover', 'LinkedIn Makeover', 'Post Buddy'],
  },
];
