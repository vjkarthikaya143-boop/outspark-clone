"use client";

import { useState } from "react";

const TESTIMONIALS = [
  { name: "Yuvraj Tapse", text: "Thanks for the quick TAT! Appreciate the team's politeness and prompt delivery. Kudos to everyone behind this effort!" },
  { name: "Preetha Prabhakar", text: "Thank you for promptly making the requested changes. They meet my expectations!" },
  { name: "Jayesh Mhatre", text: "Exceptional job! Worth every penny spent." },
  { name: "Divya S", text: "Before I wasn't sure what to write in my achievements. Your expert rewrote it so well, I finally stand out in my industry." },
  { name: "Vikram C", text: "Before my LinkedIn felt outdated and inconsistent. Now, it feels modern, aligned with my personal brand." },
  { name: "Reena A", text: "Before I had no clue what keywords matter. After the review, everything's SEO-optimized for my industry." },
];

const TRUSTED_BY = [
  "Times Internet", "HCL", "Adobe", "Naukri", "TCS", "Microsoft", "Flipkart",
  "Genpact", "ISRO", "Dabur", "Adani", "Paytm", "Airtel", "Walmart",
  "Amazon", "IBM", "Google", "Sony", "Bosch", "Columbia", "Facebook",
  "Philips", "Nestle", "Siemens", "American Express", "Uber", "FedEx", "Abbott",
];

const FAQS = [
  { q: "I don't even know where to start-will you guide me?", a: "Absolutely! As soon as you sign up, we'll guide you step-by-step. You just need to share your LinkedIn profile link." },
  { q: "I have a busy schedule-will this take a lot of my time?", a: "Not at all. We respect your time. Once you share your profile, our team does the heavy lifting." },
  { q: "My LinkedIn is a mess. Can it really be fixed?", a: "Totally. We've transformed profiles that were empty, outdated, or inconsistent." },
  { q: "Will this actually make a difference in getting noticed?", a: "Yes! A professionally optimized profile gets more visibility, connection requests, and messages from recruiters." },
  { q: "What if I'm not actively looking for a job right now?", a: "Your LinkedIn isn't just for job hunting. It helps with networking, building credibility, and attracting clients." },
  { q: "Do I need to write anything myself?", a: "Nope. Our experts handle the complete writing and optimization for you." },
  { q: "How is this different from using AI tools or templates?", a: "This is personalized, human-crafted work. Our experts deeply analyze your career path." },
  { q: "Will I get a chance to give feedback?", a: "Yes! Once we share the makeover draft, you'll be able to request changes." },
];

export default function LinkedInPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <a href="/" className="text-2xl font-bold text-orange-500">OutSpark</a>
            <nav className="hidden md:flex space-x-8">
              <div className="relative group">
                <button className="flex items-center text-gray-700 hover:text-orange-500 py-2">
                  Products ▾
                </button>
                <div className="absolute top-full left-0 w-48 bg-white shadow-lg rounded-md hidden group-hover:block">
                  <a href="/expert-resume-maker" className="block px-4 py-2 text-gray-700 hover:bg-orange-50">Expert Resume Makeover</a>
                  <a href="/ai-resume-enhancer" className="block px-4 py-2 text-gray-700 hover:bg-orange-50">AI Resume Enhancer</a>
                  <a href="/profile-makeover-linkedin" className="block px-4 py-2 text-orange-500 font-medium">LinkedIn Makeover</a>
                  <a href="/linkedin-post-buddy" className="block px-4 py-2 text-gray-700 hover:bg-orange-50">Post Buddy</a>
                </div>
              </div>
              <a href="/about-us" className="text-gray-700 hover:text-orange-500">About</a>
              <a href="/contact-us" className="text-gray-700 hover:text-orange-500">Contact</a>
              <a href="/login" className="text-gray-700 hover:text-orange-500">Login</a>
            </nav>
            <a href="/login" className="hidden md:block bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600">
              Get Started
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-orange-500 to-orange-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Get the LinkedIn Profile That Gets You Hired</h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
              Your LinkedIn profile is either opening doors-or being ignored. We completely rewrite every section.
            </p>
            <a href="/login" className="inline-block bg-white text-orange-500 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 text-lg">
              Yes, I want a powerful LinkedIn makeover
            </a>
            <p className="mt-4 text-white/80">Backed by The Times of India Group and have worked with over 100,000 Professionals from Top Companies</p>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Struggling to Make Your LinkedIn Profile Stand Out? The reason might be one of these</h2>
          <div className="space-y-6">
            {[
              { title: "Your profile feels incomplete or outdated.", desc: "You've added your job titles, but it doesn't truly represent who you are or what you do." },
              { title: "You're not getting any visibility or profile views.", desc: "Despite being active, your profile isn't attracting recruiters or opportunities." },
              { title: "You're unsure how to write your About section.", desc: "Writing about yourself is hard - and generic templates just don't cut it." },
              { title: "You're just too busy with work and life.", desc: "Between meetings and deadlines, optimizing LinkedIn always gets pushed to 'someday.'" }
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                <span className="text-orange-500 text-xl">✗</span>
                <div>
                  <p className="font-semibold text-gray-800">{item.title}</p>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <a href="/login" className="inline-block bg-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600">
              Yes, I want a powerful LinkedIn makeover
            </a>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4">We Turn Your LinkedIn Into a Magnet for Opportunities</h2>
          <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12">
            At OutSpark, we don't just review your LinkedIn-we completely transform it. Our experts rewrite your entire profile from the headline to the recommendations section.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Stand Out at First Glance", desc: "We revamp your headshot, banner, and profile layout to make sure you grab attention in seconds." },
              { title: "Speak Directly to Your Dream Recruiters", desc: "Your headline, about, and experience sections are rewritten to showcase your strengths." },
              { title: "Show Up & Shine in Searches", desc: "We optimize every detail-from your skills to keywords-so your profile gets discovered." }
            ].map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works - Transform Your LinkedIn in Just 3 Simple Steps</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Share Your LinkedIn Profile Link", desc: "Just send us your current LinkedIn URL. No lengthy forms or uploads - we keep it simple." },
              { step: "2", title: "Expert Assigned to Your Profile", desc: "We assign your profile to a dedicated expert. They thoroughly study your current content. This can take up to 2 days." },
              { step: "3", title: "We Craft Your Complete Makeover", desc: "Our expert rewrites every section - headline, about, banner ideas, experience, and more. This can take up to 5 working days." }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-orange-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">{item.step}</div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <a href="/login" className="inline-block bg-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600">
              Yes, I want a powerful LinkedIn makeover
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Real People. Real Results.</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                <p className="text-gray-700 italic mb-4">"{t.text}"</p>
                <p className="font-semibold text-orange-500">- {t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-500 mb-8">Trusted by Professionals who've worked at</p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            {TRUSTED_BY.map((company, index) => (
              <span key={index} className="text-gray-400 font-semibold">{company}</span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {FAQS.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg shadow-sm">
                <button
                  className="w-full text-left p-4 font-semibold flex justify-between items-center"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span>{faq.q}</span>
                  <span className="text-orange-500">{openFaq === index ? '−' : '+'}</span>
                </button>
                {openFaq === index && (
                  <div className="px-4 pb-4 text-gray-600">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-orange-500 to-orange-600 text-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <a href="/login" className="inline-block bg-white text-orange-500 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 text-lg">
            Yes, I want a powerful LinkedIn makeover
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
            </div>
            <div>
              <h4 className="font-semibold mb-4">Plans & Offers</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Silver Plan</a></li>
                <li><a href="#" className="hover:text-white">Gold Plan</a></li>
                <li><a href="#" className="hover:text-white">LinkedIn Makeover</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/about-us" className="hover:text-white">About Us</a></li>
                <li><a href="/blog" className="hover:text-white">Blog</a></li>
                <li><a href="/privacy-policy" className="hover:text-white">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-gray-400">support@myoutspark.com</p>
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
