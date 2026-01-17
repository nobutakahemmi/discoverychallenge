import Button from '@/components/Button';
import PricingCard, { PricingTier } from '@/components/PricingCard';
import FAQItem from '@/components/FAQItem';

const pricingTiers: PricingTier[] = [
  {
    id: 'blueprint',
    name: 'Blueprint',
    price: 2500,
    billingPeriod: 'month',
    description: 'Cities starting to attract solution providers',
    features: [
      'Post up to 3 problems per month',
      'Receive and review applications',
      'See how many people viewed and applied to each problem',
      'Email support',
      'We show your problems to relevant companies'
    ],
    cta: 'Access Platform',
    featured: false
  },
  {
    id: 'foundation',
    name: 'Foundation',
    price: 7500,
    billingPeriod: 'month',
    description: 'Cities with multiple departments posting problems',
    features: [
      'Post up to 12 problems per month',
      'Your problems appear at the top of search results',
      'Smart matching shows your problems to the right companies',
      'Detailed reports on who\'s applying and how well they fit',
      'Help writing problems that attract better applicants',
      'Quarterly strategy calls',
      'We\'ll connect you with your top matches'
    ],
    cta: 'Access Platform',
    featured: true,
    badge: 'Recommended'
  }
];

const faqs = [
  {
    question: 'How does billing work?',
    answer: 'Monthly subscription, cancel anytime. No long-term contracts or commitments required.'
  },
  {
    question: 'Can I upgrade or downgrade?',
    answer: 'Yes, changes take effect next billing cycle. You can switch between tiers at any time from your account settings.'
  },
  {
    question: 'What counts as a problem?',
    answer: 'Each unique problem statement you post counts as one problem. You can edit and update existing problems without counting against your limit.'
  },
  {
    question: 'What if I don\'t use all my problem posts in a month?',
    answer: 'Unused posts don\'t roll over to next month. Each month your allocation resets to your tier limit.'
  },
  {
    question: 'Who can apply to my problems?',
    answer: 'All verified companies on the platform can apply. It\'s completely free for companies to join and apply to your problems.'
  },
  {
    question: 'How quickly will I get applicants?',
    answer: 'Typically within 48 hours of posting. Foundation tier problems often receive applications even faster due to priority placement.'
  },
  {
    question: 'What kind of companies will see my problems?',
    answer: 'Startups, established companies, and entrepreneurs with relevant expertise. Our matching algorithm ensures your problems reach the most qualified solution providers.'
  }
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
            Get connected to startups at scale.
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto text-balance">
            Get exposure to startups through our engaging challenge platform. Finally, a way to get matched with qualified startups.
          </p>
          <Button variant="primary" href="/signup" className="bg-white text-primary-600 hover:bg-gray-100">
            Access Platform
          </Button>
        </div>
      </section>

      {/* Pricing Cards Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Plan</h2>
            <p className="text-xl text-gray-600">
              Select the tier that best fits your city's needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {pricingTiers.map((tier) => (
              <PricingCard key={tier.id} tier={tier} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about our platform
            </p>
          </div>

          <div className="space-y-2">
            {faqs.map((faq, index) => (
              <FAQItem key={index} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust/Social Proof Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Trusted by Cities Like Yours</h2>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <div className="text-4xl font-bold text-primary-600 mb-2">500+</div>
                <div className="text-gray-600">Problems Posted</div>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <div className="text-4xl font-bold text-primary-600 mb-2">1,200+</div>
                <div className="text-gray-600">Companies Ready to Solve</div>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <div className="text-4xl font-bold text-primary-600 mb-2">48hrs</div>
                <div className="text-gray-600">Average Time to First Application</div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg max-w-2xl mx-auto">
              <p className="text-gray-600 italic mb-4">
                "This platform transformed how we connect with innovative solution providers.
                We've found partnerships we never would have discovered otherwise."
              </p>
              <p className="text-gray-900 font-semibold">- City Innovation Director</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary-700 to-primary-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to find solutions to your city's problems?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Join cities transforming how they connect with solution providers
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" href="/signup" className="bg-white text-primary-600 hover:bg-gray-100">
              Access Platform
            </Button>
            <Button variant="secondary" href="/signup" className="border-white text-white hover:bg-white/10">
              Access Platform
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p>&copy; 2026 Discovery Challenge Platform. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
