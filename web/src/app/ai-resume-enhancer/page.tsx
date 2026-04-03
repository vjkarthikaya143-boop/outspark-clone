"use client";

import { useState } from "react";

const TESTIMONIALS = [
  { name: "Aarav Malhotra", text: "Before OutSpark, I was applying everywhere and hearing nothing back. Now after using the AI Resume Enhancer, my resume looks sharp, ATS-ready, and speaks to the job I want." },
  { name: "Simran Kaur", text: "After uploading it to OutSpark, everything was aligned - format, keywords, tone - like a pro had done it." },
  { name: "Nikhil Sharma", text: "With OutSpark's AI Enhancer, I got a solid, clear version that just made sense. And within a week - 2 interviews booked." },
  { name: "Neha", text: "I was stuck using the same old format. The AI-enhanced version helped me stand out - and I landed a call in 3 days." },
  { name: "Rajat", text: "My resume looked fine… until I realized why it wasn't working. OutSpark fixed the structure and tone - now I feel job-ready again." },
];

const TRUSTED_BY = [
  "Times Internet", "HCL", "Adobe", "Naukri", "TCS", "Microsoft", "Flipkart",
  "Genpact", "ISRO", "Dabur", "Adani", "Paytm", "Airtel", "Walmart",
  "Amazon", "IBM", "Google", "Sony", "Bosch", "Columbia", "Facebook",
  "Philips", "Nestle", "Siemens", "American Express", "Uber", "FedEx", "Abbott",
];

const FAQS = [
  { q: "Is this really worth the price?", a: "Absolutely. Think of it this way - one good interview can change your entire career." },
  { q: "How long does it take to enhance my resume?", a: "Just minutes. Upload your resume, let the AI do the work, and download your upgraded version almost instantly." },
  { q: "Do I need to create my resume from scratch?", a: "Not at all! You upload what you already have, and we improve it. We don't start over - we make what you have work." },
  { q: "How do I know AI can actually improve my resume?", a: "Our AI is trained on lakhs of real resumes and recruiter patterns. It doesn't guess - it enhances based on what's proven to work." },
  { q: "Will it really help me get interview calls?", a: "Yes, when combined with smart job targeting. Our users have reported more views, more replies, and more interviews." },
  { q: "Is my information safe?", a: "100%. Your data is encrypted, secure, and never shared. You're in control at every step." },
  { q: "I'm not very tech-savvy. Will I be able to use this?", a: "Yes! It's super simple - just upload your current resume, click a button, and download the enhanced version." },
];

export default function AIResumePage() {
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
                  <a href="/ai-resume-enhancer" className="block px-4 py-2 text-orange-500 font-medium">AI Resume Enhancer</a>
                  <a href="/profile-makeover-linkedin" className="block px-4 py-2 text-gray-700 hover:bg-orange-50">LinkedIn Makeover</a>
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
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Get More Interview Calls with a Resume That Works</h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
              Upgrade your existing resume with improved structure, keywords, and formatting - ensuring recruiters can't ignore you!
            </p>
            <a href="/login" className="inline-block bg-white text-orange-500 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 text-lg">
              Yes, upgrade my resume now
            </a>
            <p className="mt-6 text-white/80">Trusted by 100K+ professionals 😊</p>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Not Getting Interview Calls? You're Probably Facing One of These...</h2>
          <div className="space-y-4">
            {[
              "You've applied to dozens of jobs - and barely heard back",
              "You've edited your resume so many times, but it still feels off",
              "You're not sure what recruiters or ATS bots are looking for",
              "Your resume looks okay... but doesn't really sell your story",
              "You're starting to wonder if the problem is you - it's not you, it's your resume"
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                <span className="text-orange-500 text-xl">✗</span>
                <p className="text-gray-700">{item}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <a href="/login" className="inline-block bg-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600">
              Yes, upgrade my resume now
            </a>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4">We Know Why Your Resume Isn't Working - And We're Here to Fix It.</h2>
          <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12">
            We've helped over 100,000 job seekers turn their resumes from "just okay" to "interview-ready" - using the power of smart AI and proven formatting strategies.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Smarter Than Templates", desc: "We don't just format your resume - we enhance it with AI that fixes layout, tone, and structure." },
              { title: "Matched to the Job You Want", desc: "Our tool scans your resume against real job descriptions to align keywords, skills, and achievements." },
              { title: "Fast, Easy, No Overthinking", desc: "Upload. Enhance. Download. That's it. No complicated tools, no messy templates." }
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
          <h2 className="text-3xl font-bold text-center mb-12">How It Works (It's Super Simple)</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Upload Your Current Resume", desc: "Drag and drop your resume - or just copy-paste your experience. That's it." },
              { step: "2", title: "Paste a Job Description (Optional)", desc: "Want even more precision? Add the job you're targeting so we can tailor your resume." },
              { step: "3", title: "Download and Apply with Confidence", desc: "You'll get a polished, recruiter-ready resume that you can start using immediately." }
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
              Yes, upgrade my resume now
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Real Stories. Real Results.</h2>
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
            Yes, upgrade my resume now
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
