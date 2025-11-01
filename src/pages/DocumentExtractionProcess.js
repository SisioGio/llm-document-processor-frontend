import React from 'react';
import { motion } from 'framer-motion';

const DocumentExtractionFlow = () => {
  const steps = [
    {
      step: 1,
      title: "Send a document",
      description:
        "Upload your document by dragging it into the space or selecting from your files.",
      icon: "📄",
    },
    {
      step: 2,
      title: "Data Extraction",
      description:
        "Our AI system extracts key data points automatically from your document.",
      icon: "🤖",
    },
    {
      step: 3,
      title: "Data Review & Validation",
      description:
        "Review the extracted data and validate it through manual or automatic checks.",
      icon: "✅",
    },
    {
      step: 4,
      title: "Integrate with Application",
      description:
        "Integrate the validated data into your application seamlessly via API or automation tools.",
      icon: "🔗",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-r  text-white from-blue-950 to-black">
      <div className="container mx-auto text-center">
        <motion.h2
          className="text-4xl font-bold mb-16 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          The Document Extraction Journey
        </motion.h2>

        <div className="space-y-24">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className={`flex flex-col items-center md:flex-row md:space-x-12 md:justify-center ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.3 }}
            >
              {/* Circle Container */}
              <div
  className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-r from-blue-600 to-purple-500 text-white flex items-center justify-center text-3xl font-bold mb-8 md:mb-0 
  shadow-xl transition-all transform hover:scale-110 hover:shadow-2xl hover:rotate-6"
>
  {step.icon}
</div>

              {/* Step Description */}
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-semibold mb-4">{step.title}</h3>
                <p className="text-lg text-gray-200">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="text-center mt-16">
      <a 
        href="#contact" // Or provide a link to a contact page if needed
        className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-500 text-white font-semibold text-lg rounded-full shadow-lg hover:scale-105 hover:shadow-2xl transition-all"
      >
        <span className="mr-2">🔗</span> {/* You can replace the icon with a relevant one */}
        Learn More About ERP Integrations
      </a>
    </div>
    </section>
  );
};

export default DocumentExtractionFlow;
