import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const successStories = [
  {
    title: '🚚 Delivery Notes Automation',
    color: 'from-green-400 to-emerald-500',
    description:
      '96% automation of delivery notes — validating vendors, delivery addresses, and matching over 100 lines per document. Final notifications to operators for review.',
  },
  {
    title: '🧾 PO Invoice Automation',
    color: 'from-blue-400 to-cyan-500',
    description:
      '40% auto-posting rate in complex accounting setups. Handles vendor checks, tax codes, PO matching, reminders, and final posting.',
  },
  {
    title: '📄 Contract Analysis',
    color: 'from-purple-500 to-indigo-500',
    description:
      '70% faster compliance review by extracting obligations and filtering key clauses from thousands of contracts.',
  },
  {
    title: '🧾 Expense Receipt Processing',
    color: 'from-yellow-400 to-amber-500',
    description:
      '85% reduction in manual work by automatically classifying and extracting data from receipts.',
  },
  {
    title: '📦 Order Confirmation Matching',
    color: 'from-pink-500 to-rose-500',
    description:
      'Matches confirmations with POs, flags pricing/quantity mismatches, and keeps procurement streamlined.',
  },
  {
    title: '🛡️ Compliance Audits',
    color: 'from-red-400 to-orange-500',
    description:
      'Instant audit trail creation from scanned compliance documents. Improves governance and reduces fines.',
  },
];

const FuturisticCarousel = () => {
  const [index, setIndex] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % successStories.length);
    }, 4000);

    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <section className="py-32 bg-gradient-to-br from-black via-gray-900 to-black text-white font-sans" id="futuristic-carousel">
      <div className="container mx-auto px-6 md:px-12 lg:px-24 text-center">
        <motion.h2
          className="text-5xl font-extrabold mb-20 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Success Stories
        </motion.h2>

        <div className="relative max-w-4xl mx-auto overflow-hidden rounded-3xl shadow-2xl bg-gradient-to-tr from-gray-800/50 to-gray-700/40 p-10">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className={`text-3xl font-semibold mb-4 bg-clip-text text-transparent bg-gradient-to-r ${successStories[index].color}`}>
              {successStories[index].title}
            </h3>
            <p className="text-lg text-gray-300 max-w-xl mx-auto">
              {successStories[index].description}
            </p>
          </motion.div>

          <div className="flex justify-center mt-8 space-x-2">
            {successStories.map((_, i) => (
              <span
                key={i}
                className={`h-2 w-2 rounded-full transition-all duration-300 ${
                  index === i ? 'bg-cyan-400 scale-110' : 'bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>

        <p className="mt-16 text-gray-400 text-lg">
          These futuristic automations are just the beginning.
        </p>
      </div>
    </section>
  );
};

export default FuturisticCarousel;
