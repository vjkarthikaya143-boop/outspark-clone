export default function TermsPage() {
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
          
          <h1 className="text-3xl font-bold mb-2">Terms & Conditions</h1>
          <p className="text-gray-500 mb-8">Updated On: 28-11-2025 | Effective From: 28 August 2023</p>

          <div className="prose max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold mb-4">Introduction</h2>
              <p className="text-gray-600">
                Please read on to learn the rules and restrictions that govern your use of "OUTSPARK" and its services. If you have any questions, comments, or concerns regarding these terms or the Services, please contact us at support@myoutspark.com.
              </p>
              <p className="text-gray-600 mt-4">
                By using, or otherwise accessing our Services, you confirm your agreement to be bound by these Terms. If you do not agree with any of these terms, you may not use, or otherwise access our Services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">OUTSPARK Rules</h2>
              <p className="text-gray-600 mb-4">
                OUTSPARK is aimed to provide its users a better way to create Customized updated resumes, prepare for job interviews with AI (Artificial Intelligence) and connect them to the potential job opportunities available on TimesJobs.
              </p>
              <p className="text-gray-600 mb-4">
                In order to use the product, user may be asked to provide:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Last updated resume</li>
                <li>Job details including Job Description to which user wishes to apply</li>
                <li>Personal information such as Name, Email address, Current location, Date of Birth, Contact details, Image/personal photograph</li>
                <li>Job role and years of experience</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">Fees and Payment</h2>
              <p className="text-gray-600">
                We accept various methods of payment including debit/credit cards and UPI using third party Payment Gateways. All Fees/amount for the services will be exclusive of all applicable taxes. We may change our prices at any time. All payments shall be in the currency indicated on the payment/pricing page.
              </p>
              <p className="text-gray-600 mt-4">
                Our plan pricing starts from Rs9 and goes up to Rs19999, depending on the value and features included in the plan.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">Cancellation and Refunds</h2>
              <p className="text-gray-600">
                Refunds and Cancellations shall be governed as per our Refund and Cancellation Policy. In general, and except as specifically noted on our refund and cancellation policy, to the extent permitted by law, all purchases of our services are final and no refunds will be provided.
              </p>
              <p className="text-gray-600 mt-4">
                If you are dissatisfied with any of our services, please contact the support team at support@myoutspark.com and we will provide appropriate assistance.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">Intellectual Property Rights</h2>
              <p className="text-gray-600">
                All information, content, material, trademarks, services marks, trade names, and trade secrets including but not limited to the software, text, images, graphics, video, script and audio, contained in the Website, Application, Services and products are proprietary property of the Company. No Proprietary Information may be copied, downloaded, reproduced, modified, republished, uploaded, posted, transmitted or distributed in any way without obtaining prior written permission from the Company.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">No Warranties</h2>
              <p className="text-gray-600">
                OUTSPARK services are provided "as is," with all faults, and Coolboots Media Pvt. Ltd. makes no express or implied representations or warranties, of any kind related to OUTSPARK or the materials contained on them.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">Limitation of Liability</h2>
              <p className="text-gray-600">
                In no event shall the Company, nor any of its officers, directors and employees, be liable to you for anything arising out of or in any way connected with your use of OUTSPARK, whether such liability is under contract, tort or otherwise.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">Indemnification</h2>
              <p className="text-gray-600">
                You agree to defend, indemnify and hold harmless the Company, its officers, directors, employees and agents, from and against any and all claims, damages, obligations, losses, liabilities, costs or debt, and expenses arising from your use and access of the OUTSPARK Services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">Governing Law and Jurisdiction</h2>
              <p className="text-gray-600">
                The Terms shall be governed by and construed in accordance with the laws of India, without regard to conflict of law principles. Further, the Terms shall be subject to the exclusive jurisdiction of the competent courts located in Gurugram, Haryana, India.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">Contact Information</h2>
              <p className="text-gray-600">
                Email: <a href="mailto:support@myoutspark.com" className="text-orange-500">support@myoutspark.com</a><br />
                Address: Coolboots Media Private Limited,<br />
                C & D-1, 2nd Floor, Centrum Plaza,<br />
                Sector-53, DLF QE, Gurgaon,<br />
                Haryana, India, 122002.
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
