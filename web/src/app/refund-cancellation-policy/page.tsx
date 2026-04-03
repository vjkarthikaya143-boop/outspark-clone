export default function RefundPolicyPage() {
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
          
          <h1 className="text-3xl font-bold mb-8">Refund and Cancellation Policy</h1>

          <div className="prose max-w-none space-y-8">
            <section>
              <p className="text-gray-600">
                Thank you for choosing OutSpark for your resume enhancement needs. We are committed to offering our customers a seamless and satisfactory experience. This Refund and Cancellation Policy aims to ensure clarity on situations wherein a refund might be applicable.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">Conditions for Refund</h2>
              <p className="text-gray-600 mb-4">Refunds will ONLY be issued under the following conditions:</p>
              
              <div className="bg-orange-50 p-6 rounded-lg space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">1. Duration</h3>
                  <p className="text-gray-600">The refund request must be made within 7 days of the original payment date. Any requests made beyond this time frame will not be entertained.</p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">2. Refund Timeline</h3>
                  <p className="text-gray-600">Once refund is processed, users should be able to receive the refund into their original payment method in the next 7-10 working days.</p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">3. Product Failure</h3>
                  <p className="text-gray-600">Refunds will be processed only in cases where our platform fails to generate a product at all (with valid evidences only). If you experience any other technical difficulties, our support team will work closely with you to address and resolve the issue, but this will not be grounds for a refund.</p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">4. Validation by OutSpark Team</h3>
                  <p className="text-gray-600">Each refund claim will be subjected to rigorous verification and validation by our team. We reserve the sole and absolute right to reject any refund request if it does not meet our verification criteria.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">Process for Refund Requests</h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold shrink-0">1</div>
                  <div>
                    <h3 className="font-semibold">Send us a detailed email</h3>
                    <p className="text-gray-600">Send us a detailed email at <a href="mailto:support@myoutspark.com" className="text-orange-500">support@myoutspark.com</a>, clearly explaining the problem you faced.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold shrink-0">2</div>
                  <div>
                    <h3 className="font-semibold">Assessment</h3>
                    <p className="text-gray-600">Our team will assess your claim based on the conditions stated above.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold shrink-0">3</div>
                  <div>
                    <h3 className="font-semibold">Refund Processing</h3>
                    <p className="text-gray-600">Upon successful verification, refund shall be processed within a period of 14 days from the date of receipt of the refund request. Please allow up to 14 days for the refund to be completed.</p>
                  </div>
                </div>
              </div>
              
              <p className="text-gray-600 mt-6">
                <strong>Note:</strong> Refunds will be made in the original form of payment. Depending on your payment method, it might take a few days to reflect in your account.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">Cancellation Policy</h2>
              <p className="text-gray-600">
                If you wish to cancel your order, kindly contact our support team at <a href="mailto:support@myoutspark.com" className="text-orange-500">support@myoutspark.com</a>. However, please note that cancellations do not automatically qualify for refunds. Refunds are strictly governed by the conditions mentioned above.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">Conclusion</h2>
              <p className="text-gray-600">
                We believe in our product's capability to deliver exceptional results. It is in this spirit that we have laid down a clear and assertive refund policy. We encourage our users to familiarize themselves with this policy to ensure a smooth transactional experience.
              </p>
              <p className="text-gray-600 mt-4">
                Thank you for placing your trust in OutSpark. We remain dedicated to providing you with unparalleled service and quality.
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
