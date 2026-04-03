"use client";

import { useState } from "react";

const TESTIMONIALS = [
  { name: "Abhishek Motghare", text: "I am good with the resume; all the details look good and correct." },
  { name: "Madhav Zaveri", text: "Great job! The person working on my resume understood my needs and created it accordingly." },
  { name: "Maneesh Pathak", text: "Thanks for the updated resume. It looks almost done and is in good shape." },
  { name: "Neha Mehta", text: "Mine was a mix of startups and consulting - hard to explain without looking scattered. This rewrite finally ties my story together beautifully" },
  { name: "Ravi Kapoor", text: "I was using ChatGPT to tweak my resume but something always felt 'off'. Your expert version actually brought clarity and punch." },
];

const TRUSTED_BY = [
  "Times Internet", "HCL", "Adobe", "Naukri", "TCS", "Microsoft", "Flipkart",
  "Genpact", "ISRO", "Dabur", "Adani", "Paytm", "Airtel", "Walmart",
  "Amazon", "IBM", "Google", "Sony", "Bosch", "Columbia", "Facebook",
  "Philips", "Nestle", "Siemens", "American Express", "Uber", "FedEx", "Abbott",
];

const FAQS = [
  { q: "Why should I pay for a resume when there are free templates online?", a: "Templates can help with formatting, but they can't tell your story or position you strategically. Our experts write from scratch, tailoring your resume to your exact goals." },
  { q: "Is this done using AI or a real human?", a: "100% written by real humans. Experienced resume strategists who understand hiring psychology, role fit, and positioning." },
  { q: "How long does it take?", a: "You'll get the first draft within 5-7 business days. We also offer priority delivery (2-day turnaround) if you're in a rush." },
  { q: "Will you talk to me before writing?", a: "Yes! We schedule a quick call to understand your background, goals, and target roles." },
  { q: "What if I don't like the first draft?", a: "No worries - we include 2 rounds of free revisions. Your satisfaction is our priority." },
  { q: "Is this only for senior professionals?", a: "Not at all. We work with everyone - from freshers and mid-level managers to CXOs." },
  { q: "Do you include cover letters too?", a: "Yes - we offer a bundle with resume + cover letter if you want both professionally written." },
];

export default function ExpertResumePage() {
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
                  <a href="/expert-resume-maker" className="block px-4 py-2 text-orange-500 font-medium">Expert Resume Makeover</a>
                  <a href="/ai-resume-enhancer" className="block px-4 py-2 text-gray-700 hover:bg-orange-50">AI Resume Enhancer</a>
                  <a href="/profile-makeover-linkedin" className="block px-4 py-2 text-gray-700 hover:bg-orange-50">LinkedIn Makeover</a>
                  <a href="/linkedin-post-buddy" className="block px-4 py-2 text-gray-700 hover:bg-orange-50">Post Buddy</a>
                </div>
              </div>
              <a href="/about-us" className="text-gray-700 hover:text-orange-500">About</a>
              <a href="/contact-us" className="text-gray-700 hover:text-orange-500">Contact</a>
              <a href="/login" className="text-gray-700 hover:text-orange-500">Login</a>
            </nav>
            <a href="/login?reqFrom=expert-resume-maker" className="hidden md:block bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600">
              Get Started
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-orange-500 to-orange-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Get the Resume That Gets You Hired - Crafted by Experts</h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
              We completely rewrite your resume from top to bottom, crafting your story in a way that grabs attention and makes hiring managers say "we need to talk".
            </p>
            <a href="/login?reqFrom=expert-resume-maker" className="inline-block bg-white text-orange-500 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 text-lg">
              Yes, I want an expert-written resume
            </a>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="py-8 bg-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-600 mb-4">Trusted by 100,000 professionals across 30+ industries</p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            {TRUSTED_BY.slice(0, 7).map((company, index) => (
              <span key={index} className="text-gray-500 font-medium text-sm">{company}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">The Resume You're Using Might Be Holding You Back. Does this sound familiar?</h2>
          <div className="space-y-4">
            {[
              "You've led teams, driven results - but your resume still sounds like everyone else's",
              "You've tried online tools, but they just reshuffle words - not strategy",
              "You're aiming for a bigger role, but your resume doesn't reflect that level",
              "You're tired of tweaking the same lines and still getting no traction",
              "You want your resume to show your impact - not just your job titles"
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                <span className="text-orange-500 text-xl">✗</span>
                <p className="text-gray-700">{item}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <a href="/login?reqFrom=expert-resume-maker" className="inline-block bg-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600">
              Yes, I want an expert-written resume
            </a>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4">Your Story Deserves to Be Told Right - By Experts Who Know How Hiring Works</h2>
          <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12">
            At OutSpark, our expert resume writers don't just polish your words. They rewrite your entire resume with a recruiter's lens - tailoring it to your goals, career stage, and the opportunities you want next.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Positioned for the Role You Actually Want", desc: "Not just a list of past roles - your resume is strategically written to match the next level you're aiming for." },
              { title: "Crafted by Real Experts, Not Templates", desc: "Every word is written by a professional who understands hiring psychology - no copy-paste lines, no AI fluff." },
              { title: "Turns Your Experience Into a Powerful Story", desc: "We translate your work into a clear, compelling narrative that communicates leadership, impact, and results." }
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
          <h2 className="text-3xl font-bold text-center mb-12">How We Craft a Standout Resume Just for You</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "We Understand You First", desc: "Our team gets on a quick call to learn about your experience, goals, and the kind of roles you're targeting." },
              { step: "2", title: "Our Experts Get to Work", desc: "A professional resume writer rewrites your entire resume from scratch - refining content, structure, keywords, and tone." },
              { step: "3", title: "You Review and Approve", desc: "We send you the resume draft (in 7-10 working days). You review, give feedback, and we fine-tune it till you love it." }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-orange-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">{item.step}</div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <a href="/login?reqFrom=expert-resume-maker" className="inline-block bg-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600">
              Yes, I want an expert-written resume
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Don't Take Our Word for It. Hear It From the People We Helped</h2>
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

      {/* Trusted By Full */}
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
          <a href="/login?reqFrom=expert-resume-maker" className="inline-block bg-white text-orange-500 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 text-lg">
            Yes, I want an expert-written resume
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
