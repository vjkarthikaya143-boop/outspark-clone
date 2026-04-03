export default function BlogPage() {
  const blogPosts = [
    { title: "Salary Negotiations: How to Ask for More Money in a Job Offer", author: "Vinay Mehta", date: "6 months ago", category: "Career Tips" },
    { title: "How to Effectively Showcase Temporary Work Experience on Your Resume", author: "Vinay Mehta", date: "6 months ago", category: "Resume Writing" },
    { title: "Should You Add Unrelated Work Experience on Your Resume?", author: "Vinay Mehta", date: "6 months ago", category: "Career Tips" },
    { title: "How to Choose Which Resume Format is Right for You", author: "Vinay Mehta", date: "6 months ago", category: "Career Tips" },
    { title: "Explaining a Job Termination on Applications: Professional Tips", author: "Vinay Mehta", date: "7 months ago", category: "Career Tips" },
    { title: "Announcing Your Job Search on LinkedIn: Best Practices for 2025", author: "Vinay Mehta", date: "7 months ago", category: "Career Tips" },
    { title: "15 Expert Tips to Make Your LinkedIn Profile Shine and Attract Recruiters", author: "Vinay Mehta", date: "7 months ago", category: "LinkedIn Makeover" },
    { title: "Listing Multiple Roles at the Same Company on Your Resume: A Guide", author: "Vinay Mehta", date: "7 months ago", category: "Resume Writing" },
    { title: "Resume Headings That Will Make You Shine in 2025", author: "Vinay Mehta", date: "7 months ago", category: "Resume Writing" },
    { title: "Maximizing Your Resume with Freelance Work Experience", author: "Vinay Mehta", date: "7 months ago", category: "Career Tips" },
    { title: "How to Create a LinkedIn Impressive Profile that Gets Noticed?", author: "Laxmi Eturi", date: "1 year ago", category: "LinkedIn Makeover" },
    { title: "How to End Your Resume: Tips for a Powerful Closing", author: "Laxmi Eturi", date: "1 year ago", category: "Resume Mastery" },
  ];

  const categories = [
    "Resume Mastery",
    "LinkedIn Makeover",
    "Interview Tips",
    "AI & Career Tools",
    "Job Search Strategy",
    "Career Tips",
    "Resume Writing",
  ];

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

      {/* Hero */}
      <section className="pt-24 pb-12 bg-gradient-to-br from-orange-500 to-orange-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl font-bold mb-4">Expert Tips and Guides for Building Professional Resumes</h1>
          <p className="text-xl opacity-90">Career Insights to Accelerate Your Professional Growth</p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((cat, index) => (
              <button
                key={index}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  index === 0 ? 'bg-orange-500 text-white' : 'bg-white text-gray-700 hover:bg-orange-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article key={index} className="bg-white border rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                <div className="h-48 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <span className="text-gray-400 text-sm">Featured Image</span>
                </div>
                <div className="p-6">
                  <span className="text-xs text-orange-500 font-medium">{post.category}</span>
                  <h2 className="text-lg font-semibold mt-2 mb-3 text-gray-800 line-clamp-2 hover:text-orange-500">
                    {post.title}
                  </h2>
                  <div className="flex items-center text-sm text-gray-500">
                    <span>{post.author}</span>
                    <span className="mx-2">•</span>
                    <span>{post.date}</span>
                  </div>
                  <a href="#" className="inline-block mt-4 text-orange-500 font-medium hover:underline">
                    Read More →
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-12 gap-2">
            <button className="px-4 py-2 bg-orange-500 text-white rounded-lg font-medium">1</button>
            <button className="px-4 py-2 bg-white text-gray-700 rounded-lg font-medium hover:bg-gray-50">2</button>
            <button className="px-4 py-2 bg-white text-gray-700 rounded-lg font-medium hover:bg-gray-50">3</button>
            <button className="px-4 py-2 bg-white text-gray-700 rounded-lg font-medium hover:bg-gray-50">Next →</button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Subscribe to Our Newsletter</h2>
          <p className="text-gray-600 mb-6">Get the latest career tips and resume advice delivered to your inbox.</p>
          <form className="flex gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
            <button className="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600">
              Subscribe
            </button>
          </form>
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
