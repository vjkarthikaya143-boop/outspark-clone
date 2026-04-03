export default function PrivacyPolicyPage() {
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

      {/* Content */}
      <div className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <a href="/" className="inline-flex items-center text-orange-500 hover:underline mb-8">
            ← Back
          </a>
          
          <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
          <p className="text-gray-500 mb-8">Updated On: 28-11-2025</p>

          <div className="prose max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold mb-4">General Information</h2>
              <p className="text-gray-600">
                We at COOLBOOTS MEDIA PRIVATE LIMITED ("Coolboots", "Company", "we", "our", "us") respect your privacy and are committed to protecting your personal data. In this privacy policy, we explain how we collect, use, and process your personal information when you access our website or associated mobile application (each, an "App" and together, "Apps"), for delivery of services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">Information We Collect</h2>
              <h3 className="font-medium mb-2">Information submitted to us:</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Identification information such as user name, date of birth, gender, profile picture</li>
                <li>Contact information such as email address, mobile number</li>
                <li>Payment information (securely collected by our payment service provider)</li>
                <li>Additional information relevant to your use of our Platforms</li>
              </ul>
              
              <h3 className="font-medium mb-2 mt-6">Information we collect automatically:</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Your activity logs on the Platform(s)</li>
                <li>Your IP address/device's serial number and general location</li>
                <li>Details of the hardware and software that you are using</li>
                <li>URL and time stamps</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">Purpose of Collection of Information</h2>
              <p className="text-gray-600 mb-4">We collect information (including Personal Information) to provide the Services and for the purposes as outlined below:</p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>To help us identify you when you log into the Platform</li>
                <li>To help facilitate in-app purchases and make subscribed content available</li>
                <li>To enhance the quality of services and improve your experience</li>
                <li>To personalize your browsing experience</li>
                <li>To communicate with you and provide updates</li>
                <li>To provide and process service requests</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">Sharing of Personal Information</h2>
              <p className="text-gray-600 mb-4">
                We use multiple such third-party services like Google Analytics, OpenAI, Cashfree, Stripe, etc. We may combine personal information from one service with information from other services to create a rich profile of you.
              </p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">
                  <strong>Third-party privacy policies:</strong> Google Analytics, OpenAI, Cashfree, Stripe, TimesJobs, Razorpay, Anthropic, and others.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">Cookie Policy</h2>
              <p className="text-gray-600">
                Some of our web pages utilize "cookies" and other tracking technologies. A "cookie" is a small text file that may be used to collect information about website activity. Most browsers allow you to control cookies, including whether or not to accept them and how to remove them.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">Your Rights</h2>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li><strong>Right to Withdraw Consent:</strong> You can withdraw consent given to Coolboots</li>
                <li><strong>Right to Access:</strong> Request summary of your personal data</li>
                <li><strong>Right to Correction and Erasure:</strong> Request correction or deletion of your data</li>
                <li><strong>Right of Grievance Redressal:</strong> Have grievances addressed</li>
                <li><strong>Right to Nominate:</strong> Nominate another individual for your rights</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">Contact Information</h2>
              <p className="text-gray-600">
                Team "OUTSPARK"<br />
                C/o Coolboots Media Private Limited<br />
                C & D-1, 2nd Floor, Centrum Plaza,<br />
                Sector-53, DLF QE, Gurgaon,<br />
                Haryana, India, 122002.
              </p>
              <p className="text-gray-600 mt-4">
                Email: <a href="mailto:support@myoutspark.com" className="text-orange-500">support@myoutspark.com</a>
              </p>
            </section>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">OutSpark</h3>
              <p className="text-gray-400">We enable job seekers to land their dream jobs through expert-written resumes.</p>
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
