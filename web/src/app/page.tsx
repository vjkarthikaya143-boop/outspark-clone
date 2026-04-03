"use client";

import { useState } from "react";

const PRODUCTS = [
  {
    id: "1",
    title: "Expert Resume Makeover",
    description: "Our professionals rewrite resumes that recruiters / HR love.",
    price: 8999,
    originalPrice: 6000,
    link: "/expert-resume-maker",
  },
  {
    id: "2",
    title: "AI Resume Enhancer",
    description: "Give your current resume an AI-powered makeover to clear ATS shortlisting.",
    price: 2999,
    link: "/ai-resume-enhancer",
  },
  {
    id: "3",
    title: "Makeover for LinkedIn Profile",
    description: "We rewrite your full LinkedIn profile to help you get found & boost your career growth.",
    price: 9999,
    originalPrice: 8999,
    link: "/profile-makeover-linkedin",
  },
  {
    id: "4",
    title: "Post Buddy for LinkedIn Growth",
    description: "Your personal LinkedIn assistant - tells you what to post, when to post, & how to grow.",
    price: 4999,
    link: "/linkedin-post-buddy",
  },
];

const TESTIMONIALS = [
  { name: "Neha Sharma", text: "Resume toh tha, but calls nahi aa rahe the. OutSpark ne jo polish kiya, next week hi 3 interviews mil gaye!" },
  { name: "Rohit Joshi", text: "Wasn't sure AI can improve resumes... but damn, this actually worked. Recruiters finally replying." },
  { name: "Siddharth G.", text: "I had no clue what to post on LinkedIn. Post Buddy literally gave me a full plan with daily ideas. Game changer!" },
  { name: "Surbhi T.", text: "OutSpark's team didn't just fix my resume - they made me sound like the best version of myself." },
  { name: "Madhav Zaveri", text: "They really understood my career goals and shaped the resume accordingly. It felt personal." },
  { name: "Shruti Rana", text: "I always thought my resume was fine until I used OutSpark's Resume Checker — it showed exactly what needed fixing." },
  { name: "Harshil Verma", text: "OutSpark's LinkedIn makeover helped me appear in more search results. I saw a noticeable spike in profile views." },
];

const BLOG_POSTS = [
  { title: "How to create a LinkedIn impressive profile that gets noticed", date: "4 weeks ago", author: "Laxmi Eturi" },
  { title: "8 best resume hacks to make your resume stand out", date: "4 weeks ago", author: "Laxmi Eturi" },
  { title: "How to end your resume - Tips for a powerful closing", date: "2 months ago", author: "Laxmi Eturi" },
];

const TRUSTED_BY = [
  "Times Internet", "HCL", "Adobe", "Naukri", "TCS", "Microsoft", "Flipkart",
  "Genpact", "ISRO", "Dabur", "Adani", "Paytm", "Airtel", "Walmart",
  "Amazon", "IBM", "Google", "Sony", "Bosch", "Columbia", "Facebook",
  "Philips", "Nestle", "Siemens", "American Express", "Uber", "FedEx", "Abbott",
];

const CAREER_STAGES = [
  {
    title: "Early Career",
    subtitle: "(Entry-Level Professionals)",
    products: ["AI Resume Enhancer", "Expert Resume Makeover", "LinkedIn Profile Review", "LinkedIn Makeover", "Post Buddy"],
  },
  {
    title: "Mid-Level Career",
    subtitle: "(Growth-Oriented Professionals)",
    products: ["AI Resume Enhancer", "Expert Resume Makeover", "LinkedIn Profile Review", "LinkedIn Makeover", "Post Buddy"],
  },
  {
    title: "Senior-Level Career",
    subtitle: "(Leadership)",
    products: ["AI Resume Enhancer", "Expert Resume Makeover", "LinkedIn Profile Review", "LinkedIn Makeover", "Post Buddy"],
  },
];

const PLANS = [
  { name: "Exclusive Silver Plan", link: "#" },
  { name: "Spark Offer", link: "#" },
  { name: "Post Buddy Offer", link: "#" },
  { name: "Gold Plan", link: "#" },
  { name: "LinkedIn Makeover", link: "#" },
  { name: "Career Boost Pack", link: "#" },
  { name: "LinkedIn Profile Checker", link: "#" },
  { name: "Visibility+", link: "#" },
  { name: "Career+", link: "#" },
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <a href="/" className="text-2xl font-bold text-orange-500">OutSpark</a>
            </div>
            
            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-8">
              <div className="relative group">
                <button className="flex items-center text-gray-700 hover:text-orange-500 py-2">
                  Products ▾
                </button>
                <div className="absolute top-full left-0 w-56 bg-white shadow-lg rounded-md hidden group-hover:block">
                  <a href="/expert-resume-maker" className="block px-4 py-2 text-gray-700 hover:bg-orange-50">Expert Resume Makeover</a>
                  <a href="/ai-resume-enhancer" className="block px-4 py-2 text-gray-700 hover:bg-orange-50">AI Resume Enhancer</a>
                  <a href="/profile-makeover-linkedin" className="block px-4 py-2 text-gray-700 hover:bg-orange-50">LinkedIn Makeover</a>
                  <a href="/linkedin-post-buddy" className="block px-4 py-2 text-gray-700 hover:bg-orange-50">Post Buddy</a>
                </div>
              </div>
              <a href="#why" className="text-gray-700 hover:text-orange-500">Why OutSpark</a>
              <a href="#careers" className="text-gray-700 hover:text-orange-500">Who's This For</a>
              <a href="/blog" className="text-gray-700 hover:text-orange-500">Blog</a>
              <a href="/about-us" className="text-gray-700 hover:text-orange-500">About</a>
              <a href="/contact-us" className="text-gray-700 hover:text-orange-500">Contact</a>
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              <a href="/login" className="text-gray-700 hover:text-orange-500">Login</a>
              <a href="/login" className="bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600">Make my resume</a>
            </div>

            {/* Mobile menu button */}
            <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-2 space-y-2">
              <a href="/expert-resume-maker" className="block py-2 text-gray-700">Expert Resume Makeover</a>
              <a href="/ai-resume-enhancer" className="block py-2 text-gray-700">AI Resume Enhancer</a>
              <a href="/profile-makeover-linkedin" className="block py-2 text-gray-700">LinkedIn Makeover</a>
              <a href="#why" className="block py-2 text-gray-700">Why OutSpark</a>
              <a href="#careers" className="block py-2 text-gray-700">Who's This For</a>
              <a href="/blog" className="block py-2 text-gray-700">Blog</a>
              <a href="/contact-us" className="block py-2 text-gray-700">Contact</a>
              <a href="/login" className="block py-2 text-orange-500 font-semibold">Login</a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-12 bg-gradient-to-br from-orange-500 to-orange-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <p className="text-sm uppercase tracking-wider mb-2">Limited time</p>
            <p className="text-lg mb-4">Last chance to book before prices increase! From 5th April</p>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Power of AI in your resume</h1>
            <p className="text-xl md:text-2xl mb-4">10x your shortlisting chances with AI Powered customized Resumes</p>
            <p className="text-lg opacity-90 max-w-2xl mx-auto mb-8">
              Our AI knows what employers look for in candidates across 150 roles. Get your own customized AI powered resume.
            </p>
            <a href="/login" className="inline-block bg-white text-orange-500 px-8 py-3 rounded-full font-semibold hover:bg-gray-100">
              Make my resume
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8 bg-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-orange-500">15K+</p>
              <p className="text-gray-600">LinkedIn profiles processed</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-orange-500">100K+</p>
              <p className="text-gray-600">Resumes created</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4">Real People. Real Results. Real Talk.</h2>
          <p className="text-center text-gray-600 mb-12">What users are saying after using OutSpark to fix their resume & LinkedIn.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 italic mb-4">"{testimonial.text}"</p>
                <p className="font-semibold text-orange-500">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Our Products</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {PRODUCTS.map((product) => (
              <div key={product.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <span className="text-gray-400 text-sm">{product.title}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{product.title}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-orange-500">₹{product.price}</span>
                      {product.originalPrice && (
                        <span className="ml-2 text-gray-400 line-through">₹{product.originalPrice}</span>
                      )}
                    </div>
                    <a href={product.link} className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600">
                      Get Started
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* One Size Doesn't Fit All */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4">One size doesn't fit all</h2>
          <p className="text-center text-gray-600 mb-8 max-w-3xl mx-auto">
            Get different resumes for different job openings. Every job opening is unique and requires a certain skillset. Our resumes are tailormade for each job opening you apply for, increasing your selection likeliness manifold.
          </p>
          <div className="text-center">
            <a href="/login" className="inline-block bg-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600">
              Make my resume
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section id="why" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4">Why 100K+ Professionals Choose OutSpark</h2>
          <p className="text-center text-gray-600 mb-12">Because we make your resume and LinkedIn unforgettable.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-white rounded-xl shadow-sm">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="font-semibold mb-2">Tailored</h3>
              <p className="text-gray-600">to your career goals</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="font-semibold mb-2">AI Powered</h3>
              <p className="text-gray-600">driven by experts</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm">
              <div className="text-4xl mb-4">📋</div>
              <h3 className="font-semibold mb-2">ATS Friendly</h3>
              <p className="text-gray-600">industry-specific templates</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm">
              <div className="text-4xl mb-4">✅</div>
              <h3 className="font-semibold mb-2">Proven Results</h3>
              <p className="text-gray-600">helped 100K+ land better jobs</p>
            </div>
          </div>
        </div>
      </section>

      {/* Who's This For */}
      <section id="careers" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4">Wherever You Are in Your Career, We've Got You Covered!</h2>
          <p className="text-center text-gray-600 mb-12">Whether you're starting out, growing fast, or aiming for the top - OutSpark is with you every step of the way.</p>
          <div className="grid md:grid-cols-3 gap-8">
            {CAREER_STAGES.map((stage, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <div className="text-4xl font-bold text-orange-500 mb-2">0{index + 1}</div>
                <h3 className="text-xl font-semibold mb-1">{stage.title}</h3>
                <p className="text-gray-500 mb-4">{stage.subtitle}</p>
                <ul className="space-y-2">
                  {stage.products.map((product, i) => (
                    <li key={i} className="text-gray-600 flex items-center gap-2">
                      <span className="text-orange-500">•</span> {product}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-500 mb-8">Trusted by Professionals who've worked at</p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            {TRUSTED_BY.map((company, index) => (
              <span key={index} className="text-gray-400 font-semibold">{company}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4">Blog</h2>
          <p className="text-center text-xl text-gray-600 mb-12">Career Insights to Accelerate Your Professional Growth</p>
          <div className="grid md:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post, index) => (
              <div key={index} className="bg-white border rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                <div className="h-40 bg-gradient-to-br from-gray-200 to-gray-300"></div>
                <div className="p-4">
                  <p className="text-sm text-gray-500">{post.author} • {post.date}</p>
                  <h4 className="font-semibold mt-2 text-gray-800 hover:text-orange-500">{post.title}</h4>
                  <a href="/blog" className="text-orange-500 mt-2 inline-block">Know more →</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-gray-800 to-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Your Dream Job Starts with the Right Resume & LinkedIn Profile</h2>
          <a href="/login" className="inline-block bg-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600 mt-4">
            Make my resume
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">OutSpark</h3>
              <p className="text-gray-400">We enable job seekers to land their dream jobs through expert-written resumes, interview preparation, and more.</p>
              <div className="flex space-x-4 mt-4">
                <a href="#" className="text-gray-400 hover:text-white">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Plans & Offers</h4>
              <ul className="space-y-2 text-gray-400">
                {PLANS.map((plan, index) => (
                  <li key={index}><a href={plan.link} className="hover:text-white">{plan.name}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/about-us" className="hover:text-white">About Us</a></li>
                <li><a href="/blog" className="hover:text-white">Blog</a></li>
                <li><a href="/privacy-policy" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="/terms-condition" className="hover:text-white">Terms & Conditions</a></li>
                <li><a href="/refund-cancellation-policy" className="hover:text-white">Refund & Cancellation</a></li>
                <li><a href="/cookies-policy" className="hover:text-white">Cookie Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-gray-400">hello@myoutspark.com</p>
              <p className="text-gray-400 mt-2">support@myoutspark.com</p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© 2025 OutSpark. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
