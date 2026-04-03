export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-orange-500 to-orange-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl font-bold mb-4">About OutSpark</h1>
          <p className="text-xl opacity-90">Empowering Careers Since 2020</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose max-w-none">
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-600 mb-8">
            At OutSpark, we believe that everyone deserves a chance to land their dream job. 
            Our mission is to help job seekers showcase their true potential through professionally 
            crafted resumes and LinkedIn profiles that stand out in today's competitive job market.
          </p>

          <h2 className="text-2xl font-bold mb-4">What We Do</h2>
          <p className="text-gray-600 mb-4">
            OutSpark is a leading online resume service and LinkedIn makeover platform. We help 
            professionals across all career stages - from entry-level to executive - transform 
            their resumes and LinkedIn profiles to maximize their chances of getting noticed by recruiters.
          </p>

          <div className="grid md:grid-cols-3 gap-8 my-12">
            <div className="text-center p-6 bg-orange-50 rounded-lg">
              <div className="text-4xl font-bold text-orange-500 mb-2">100K+</div>
              <p className="text-gray-600">Resumes Created</p>
            </div>
            <div className="text-center p-6 bg-orange-50 rounded-lg">
              <div className="text-4xl font-bold text-orange-500 mb-2">15K+</div>
              <p className="text-gray-600">LinkedIn Profiles</p>
            </div>
            <div className="text-center p-6 bg-orange-50 rounded-lg">
              <div className="text-4xl font-bold text-orange-500 mb-2">95%</div>
              <p className="text-gray-600">Success Rate</p>
            </div>
          </div>

          <h2 className="text-2xl font-bold mb-4">Why Choose Us</h2>
          <ul className="space-y-3 text-gray-600 mb-8">
            <li>✓ Expert writers with industry experience</li>
            <li>✓ AI-powered optimization for ATS</li>
            <li>✓ Industry-specific templates</li>
            <li>✓ 24/7 customer support</li>
            <li>✓ Unlimited revisions</li>
            <li>✓ Fast turnaround time</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">Our Values</h2>
          <ul className="space-y-3 text-gray-600">
            <li><strong>Quality:</strong> We never compromise on the quality of our work</li>
            <li><strong>Customer Success:</strong> Your success is our success</li>
            <li><strong>Innovation:</strong> We continuously improve our services with AI</li>
            <li><strong>Integrity:</strong> We build long-term relationships based on trust</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
