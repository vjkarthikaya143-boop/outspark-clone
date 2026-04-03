"use client";

import { useState } from "react";

const FEATURES = [
  { num: "1", title: "Weekly Post Ideas, Done for You", desc: "No more overthinking or blank screens. Get scroll-stopping post prompts personalized for your industry, goals, and audience." },
  { num: "2", title: "Your Personalized LinkedIn Calendar", desc: "Know exactly what to post and when. Stay consistent with a done-for-you weekly plan built around your growth goals." },
  { num: "3", title: "Proven Engagement Strategies That Work", desc: "Discover precisely how to write posts that grab attention, spark conversation, and grow your network." },
  { num: "4", title: "The Growth System Top Professionals Swear By", desc: "Boost your LinkedIn visibility by up to 10X with the same proven formula trusted by leaders." },
  { num: "5", title: "Post Smarter in Minutes, Not Hours", desc: "No more content stress. Just log in, choose from personalized topics, and hit post." },
];

const TESTIMONIALS = [
  { name: "Riya M", text: "I used to stare at the LinkedIn post box for 20 minutes with no clue what to write. Post Buddy gave me actual post ideas and prompts that made it so easy." },
  { name: "Aman T", text: "Posting regularly felt like a chore. Now I have a weekly guide that literally tells me what to post and when. Total game-changer." },
  { name: "Neha D", text: "I've tried so many LinkedIn tips, but nothing stuck. Post Buddy finally gave me a routine I could follow. My engagement has doubled!" },
  { name: "Karan S", text: "Between work and home, I just didn't have time for LinkedIn. Post Buddy helped me stay visible in just 15 minutes a day." },
  { name: "Shalini J", text: "I was afraid of sounding silly on LinkedIn. The templates and prompts helped me write with confidence and clarity." },
  { name: "Deepak M", text: "This is the assistant I didn't know I needed. I wake up, follow my LinkedIn calendar, and people think I'm a content pro." },
];

const TRUSTED_BY = [
  "Times Internet", "HCL", "Adobe", "Naukri", "TCS", "Microsoft", "Flipkart",
  "Genpact", "ISRO", "Dabur", "Adani", "Paytm", "Airtel", "Walmart",
  "Amazon", "IBM", "Google", "Sony", "Bosch", "Columbia", "Facebook",
  "Philips", "Nestle", "Siemens", "American Express", "Uber", "FedEx", "Abbott",
];

const FAQS = [
  { q: "What exactly is Post Buddy?", a: "Post Buddy is your personal LinkedIn growth assistant. It provides you with personalized post ideas, engagement tasks, and a weekly content calendar." },
  { q: "Do I need any content writing skills?", a: "Nope! You don't have to be a writer. Post Buddy gives you ready-to-use, customizable post ideas." },
  { q: "How do I know the content is right for my industry or experience?", a: "Post Buddy tailors every suggestion based on your job role, industry, and career level." },
  { q: "Can I still use Post Buddy if I barely use LinkedIn?", a: "Yes! Post Buddy is built for beginners and pros alike." },
  { q: "What kind of support or guidance do I get?", a: "You'll get a clear weekly activity calendar, post ideas, engagement tasks, and LinkedIn growth tips." },
  { q: "Will I get reminders or tracking to stay on schedule?", a: "Yes! Post Buddy includes a built-in progress tracker." },
  { q: "What makes Post Buddy different from AI writing tools?", a: "Unlike generic tools, Post Buddy isn't just about writing — it's about visibility and strategic growth." },
  { q: "Is it only for job seekers?", a: "Not at all. It's for anyone who wants to grow on LinkedIn—professionals, founders, freelancers, coaches." },
  { q: "How much time will it take me each week?", a: "Just 10-15 minutes a few times a week." },
  { q: "What if I miss a few days or fall behind?", a: "No pressure! Post Buddy's calendar is flexible. You can always pick up where you left off." },
];

export default function PostBuddyPage() {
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
                  <a href="/profile-makeover-linkedin" className="block px-4 py-2 text-gray-700 hover:bg-orange-50">LinkedIn Makeover</a>
                  <a href="/linkedin-post-buddy" className="block px-4 py-2 text-orange-500 font-medium">Post Buddy</a>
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
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Stay Active on LinkedIn! Get Your Daily Action Plan</h1>
            <p className="text-xl mb-6 opacity-90">It helps You Write Better, Engage Smarter & Grow Your Career on LinkedIn</p>
            <div className="space-y-2 text-lg mb-8">
              <p>#1 Tool To Stay Active on LinkedIn, used by thousands of professionals</p>
              <p>Start Posting Like a Pro - Without the Hassle.</p>
              <p>Join the top 1% of Professionals Using Post Buddy to Build Authority & Attract More Opportunities!</p>
            </div>
            <a href="/login" className="inline-block bg-white text-orange-500 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 text-lg">
              Start My LinkedIn Growth Journey
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Here's What You'll Instantly Unlock When You Get Started Today</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURES.map((f, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl">
                <div className="w-10 h-10 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold mb-4">{f.num}</div>
                <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <a href="/login" className="inline-block bg-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600">
              Start My LinkedIn Growth Journey
            </a>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Struggling to Stay Consistent on LinkedIn? Does this sound familiar?</h2>
          <div className="space-y-4">
            {[
              "I never know what to post or when to post.",
              "I start with great energy and then stop after a few days.",
              "I don't have time to plan or create content regularly.",
              "I scroll LinkedIn but rarely show up with my own voice.",
              "I want to grow my network, but I don't know how."
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-4 p-4 bg-white rounded-lg">
                <span className="text-orange-500 text-xl">✗</span>
                <p className="text-gray-700">{item}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <a href="/login" className="inline-block bg-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600">
              Start My LinkedIn Growth Journey
            </a>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4">You Don't Need to Be a LinkedIn Expert. You Just Need the Right Buddy.</h2>
          <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12">
            You don't need to be a LinkedIn expert. You just need the right buddy. Post Buddy gives you a clear strategy so you finally show up, get seen, and grow with purpose.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Saves You Hours Every Week", desc: "No more thinking what to post or when to post. We give you a weekly LinkedIn action calendar with ready-to-use post ideas." },
              { title: "Grows Your Reach, Fast", desc: "Post Buddy is designed to get you noticed. Every activity you do is part of a proven strategy to grow your visibility." },
              { title: "Clear Game Plan. No Guesswork", desc: "You'll get a structured content + engagement roadmap every week. Think of it as your personal LinkedIn coach." }
            ].map((item, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl">
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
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
            Start My LinkedIn Growth Journey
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
