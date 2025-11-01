import { motion } from 'framer-motion';

const TargetAudience = () => {
  return (
    <section className="py-32 bg-gradient-to-br from-gray-900 to-black text-white font-sans" id="target-audience">
      <div className="container mx-auto text-center px-6 md:px-12 lg:px-24">

        <motion.h2
                    className="text-5xl font-bold mb-16 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-500"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                  >
                     Who Can Benefit from AiDocExtractor?
                  </motion.h2>


      
       
        <p className="text-lg md:text-xl mb-16 text-gray-300">
          DocExtractor is designed to streamline document processing for businesses of all sizes, especially those dealing with high volumes of diverse documents such as invoices, delivery notes, order confirmations, contracts, and much more.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-16">
          <div className="space-y-6">
            <h3 className="text-3xl font-semibold text-indigo-400">Medium to Large Enterprises</h3>
            <p className="text-lg text-gray-300">
              Managing extensive document flows can lead to inefficiencies and increased operational costs. DocExtractor automates the extraction and processing of critical data from various documents, reducing manual effort and minimizing errors.
            </p>
          </div>
          <div className="space-y-6">
            <h3 className="text-3xl font-semibold text-indigo-400">Small Businesses</h3>
            <p className="text-lg text-gray-300">
              Time-consuming manual document handling can hinder growth and productivity. DocExtractor simplifies data extraction from incoming documents, allowing small businesses to focus on core activities and enhance customer satisfaction.
            </p>
          </div>
          <div className="space-y-6">
            <h3 className="text-3xl font-semibold text-indigo-400">Any Organization with Document Challenges</h3>
            <p className="text-lg text-gray-300">
              Whether it's dealing with misplaced files, compliance issues, or slow processing times, DocExtractor addresses common document management challenges by providing secure, organized, and efficient solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TargetAudience;
