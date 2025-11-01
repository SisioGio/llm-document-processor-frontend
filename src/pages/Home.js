import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaUpload, FaCog, FaDollarSign, FaTools,FaClock,FaExchangeAlt,FaShieldAlt } from 'react-icons/fa';
import ContactForm from './ContactForm';
import Header from '../components/Header';

import DocumentExtractionFlow from './DocumentExtractionProcess';
import apiClient from '../utils/apiClient';
import IntelligentDocumentProcessing from './IntelligendDocumentProcessing';
import FAQSection from './FAQS';
import BackgroundVideo from '../components/VideoIntro';
import TargetAudience from './TargetAudience';
import PricingOptions from './PricingOptions';
import SuccessStories from './SuccessStories';

const Home = () => {
  return (
    <div className="bg-gradient-to-br from-gray-900 to-black min-h-screen text-white font-sans" id='home'>
      {/* Hero Section */}
    <Header/>
      {/* Features Section */}
      <section className="py-24 bg-gray-900"  id='why-us'>
        <div className="container mx-auto text-center">
          <motion.h2
            className="text-5xl font-bold mb-16 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Why Choose Our Solution?
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 px-4">
            {[
  { 
    icon: FaDollarSign, 
    title: "Low Cost Extraction", 
    description: "Enjoy highly affordable data extraction at just ~0.01 $ per page, without compromising on accuracy."
  },
  { 
    icon: FaCog, 
    title: "High Accuracy Extraction", 
    description: "Leverage advanced AI that ensures high accuracy, with data extraction priced at just ~0.01 $ per page."
  },
  { 
    icon: FaTools, 
    title: "Customizable Fine-Tuning", 
    description: "Fine-tune the extraction process for specific documents, delivering tailored results to fit your needs."
  },
  { 
    icon: FaClock, 
    title: "Quick Setup", 
    description: "Get started in less than 1 hour—no pre-training required, so you can begin right away."
  },
  {
    icon: FaExchangeAlt,
    title: "Post-Processing Integration",
    description: "The extracted data can be easily integrated into your external processes to automate the entire workflow, or we can assist in refining this phase for you."
  },
  { 
    icon: FaShieldAlt, 
    title: "Data Security", 
    description: "Your data is safe and it is not used to train any model, ensuring complete confidentiality and privacy."
  }
]
.map((feature, index) => (
              <motion.div
                key={index}
                className="p-8 bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <feature.icon className="text-5xl mb-6 text-purple-500 mx-auto" />
                <h3 className="text-2xl font-semibold mb-4">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


    <TargetAudience/>


            {/* <PricingOptions/> */}

            <SuccessStories/>
{/* <IntelligentDocumentProcessing/> */}


      {/* How It Works Section */}
      <section className="py-24 bg-black" id='how-it-works'>
        <div className="container mx-auto text-center">
         

          <motion.h2
                    className="text-5xl font-bold mb-16 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-500"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                  >
                       How It Works
                  </motion.h2>
          <div className="flex flex-col md:flex-row justify-center items-start space-y-12 md:space-y-0 md:space-x-8">
            {[
  { 
    step: 1, 
    title: "Specify Your Data", 
    description: "Identify the fields you want to extract from your document, such as names, dates, or amounts." 
  },
  { 
    step: 2, 
    title: "Upload Your Document", 
    description: "Simply drag and drop your document into the platform for processing." 
  },
  { 
    step: 3, 
    title: "Automatic Data Extraction", 
    description: "Our AI-powered system analyzes the document and extracts relevant data automatically in seconds." 
  },
  { 
    step: 4, 
    title: "Download the Results", 
    description: "Download your extracted data in a clean, structured format, ready for use." 
  },
  { 
    step: 5, 
    title: "Automate Your Processes", 
    description: "Reach out to us to learn how to integrate the extracted data into your existing workflows and automate processes." 
  },
].map((step, index) => (
              <motion.div
                key={index}
                className="flex flex-col items-center"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.3 }}
              >
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-3xl font-bold mb-6">
                  {step.step}
                </div>
                <h3 className="text-2xl font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>





<BackgroundVideo/>

<DocumentExtractionFlow/>


<FAQSection/>

     <ContactForm/>
    </div>
  );
};

export default Home;