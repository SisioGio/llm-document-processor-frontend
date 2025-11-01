import React from 'react';
import { Lightbulb, FileText, Sparkles, Code2 } from 'lucide-react';

const features = [
  {
    icon: <Lightbulb className="w-6 h-6 text-purple-500" />,
    title: 'AI-Powered Insights',
    desc: 'Leverage machine learning to understand, extract, and categorize data automatically.'
  },
  {
    icon: <FileText className="w-6 h-6 text-blue-500" />,
    title: 'Document Parsing',
    desc: 'Parse structured and unstructured documents like PDFs, invoices, or forms with precision.'
  },
  {
    icon: <Sparkles className="w-6 h-6 text-yellow-500" />,
    title: 'Workflow Automation',
    desc: 'Integrate seamlessly into your business processes to save time and reduce manual work.'
  },
  {
    icon: <Code2 className="w-6 h-6 text-green-500" />,
    title: 'Developer Friendly',
    desc: 'Built with APIs and SDKs in mind to let you scale document understanding fast.'
  }
];

const IntelligentDocumentProcessing = () => {
  return (
    <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-black text-white py-16 px-6 lg:px-20">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold mb-4">What is Intelligent Document Processing?</h2>
        <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-10">
          Intelligent Document Processing (IDP) is the next evolution in document automation, combining OCR, AI,
          and natural language processing to understand, extract, and structure data from documents—faster and smarter than ever.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 mt-10 max-w-6xl mx-auto">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-slate-800 bg-opacity-60 backdrop-blur-sm p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 border border-slate-700 hover:border-purple-600"
          >
            <div className="flex items-center justify-center mb-4">{feature.icon}</div>
            <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
            <p className="text-sm text-gray-400">{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default IntelligentDocumentProcessing;
