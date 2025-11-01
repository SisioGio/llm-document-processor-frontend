import { motion } from 'framer-motion';

const PricingOptions = () => {
  return (
    <section
      className="py-32 bg-gradient-to-br from-black via-gray-900 to-black text-white font-sans"
      id="pricing-options"
    >
      <div className="container mx-auto text-center px-6 md:px-12 lg:px-24">
        <motion.h2
          className="text-5xl font-bold mb-16 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Simple & Transparent Pricing
        </motion.h2>

        <p className="text-lg md:text-xl mb-20 text-gray-300 max-w-4xl mx-auto">
          Choose the plan that fits your workflow. Whether you’re processing documents occasionally or integrating DocExtractor into your infrastructure, we’ve got a solution for you.
        </p>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Option 1 - Pay As You Go */}
          <motion.div
            className="bg-gray-800 rounded-2xl p-10 shadow-lg"
            whileHover={{ scale: 1.03 }}
          >
            <h3 className="text-3xl font-semibold text-indigo-400 mb-4">
              Prepaid Page Credits
            </h3>
            <p className="text-lg text-gray-300 mb-6">
              Ideal for teams who want flexibility and zero commitment. Buy only what you need, when you need it.
            </p>
            <ul className="text-left text-gray-400 space-y-3 mb-6">
              <li>✅ $0.025 per page</li>
              <li>✅ No subscription or recurring fees</li>
              <li>✅ Great for startups, one-off projects or trials</li>
            </ul>
            <p className="text-indigo-300 font-medium">
              Example: 1,000 pages = $25
            </p>
          </motion.div>

          {/* Option 2 - On-Premise Installation */}
          <motion.div
            className="bg-gray-800 rounded-2xl p-10 shadow-lg"
            whileHover={{ scale: 1.03 }}
          >
            <h3 className="text-3xl font-semibold text-green-400 mb-4">
              One-Time Installation
            </h3>
            <p className="text-lg text-gray-300 mb-6">
              For high-volume document processors who want full control and maximum efficiency.
            </p>
            <ul className="text-left text-gray-400 space-y-3 mb-6">
              <li>✅ Pay once, install in your own environment</li>
              <li>✅ True cost per page drops below $0.01</li>
              <li>✅ No internet dependency, full data privacy</li>
            </ul>
            <p className="text-green-300 font-medium">
              Best suited for enterprises & internal infrastructure.
            </p>
            <p className="text-green-300 font-medium">
  Pricing ranges from <span className="font-bold">€1,000</span> to <span className="font-bold">€2,000</span>, depending on the complexity of your setup and document volume.
</p>
          </motion.div>
        </div>

        <p className="text-sm text-gray-500 mt-16">
          Need help deciding? <a href="#contact" className="text-blue-400 underline cursor-pointer">Contact us</a> for a personalized recommendation.
        </p>
      </div>
    </section>
  );
};

export default PricingOptions;
