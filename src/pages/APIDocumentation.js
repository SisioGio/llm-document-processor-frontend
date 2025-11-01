import React, { useState,useEffect } from "react";
import { motion } from "framer-motion";
import { ClipboardCopy, Check } from "lucide-react";
import {Link} from 'react-router-dom'
import { CopyBlock,dracula } from 'react-code-blocks';

const steps = [
  {
    title: "1. Get Upload URL",
    method: "POST",
    methodColor: "from-green-500 to-blue-500",
    url: "https://tmwp5w0h1c.execute-api.eu-central-1.amazonaws.com/prod/extract/upload`",
    headers: {
      "x-api-key": "{API_KEY}",
      "Content-Type": "application/json",
    },
    response: {
      job_id: "string",
      upload_url:"string"
    },
    tip: ['The API Key can be found under your Account tab.',
       "The {upload_url} must be saved for the next call.",
      "The {job_id} must be saved for the next calls."]

  },
  {
    title: "2. Document upload",
    method: "PUT",
    methodColor: "from-green-500 to-blue-500",
    url: "{upload_url}",
    headers: {
      
      "Content-Type": "application/json",
    },
    tip: ['After the call, make sure it returns 200']

  },

  {
    title: "3. Start Extraction",
    method: "POST",
    methodColor: "from-green-500 to-blue-500",
    url: "https://tmwp5w0h1c.execute-api.eu-central-1.amazonaws.com/prod/extract/start",
    headers: {
      "x-api-key": "{API_KEY}",
      "Content-Type": "application/json",
    },
    body: {
      schema: "string",
      job_id: "string",
    },
    response: {
      job_id: "uuid",
      status: "NEW",
    },
    tip: ['The API Key can be found under your Account tab.',
          "The {documentSchemaId} can be retrieved from the Testing Hub under the tab 'Try it Out!'.",
          "The {job_id} is obtained from the first step.",
    ]

  },
  {
    title: "4. Check Status",
    method: "GET",
    methodColor: "from-yellow-500 to-pink-500",
    url: "https://tmwp5w0h1c.execute-api.eu-central-1.amazonaws.com/prod/extract/status?job_id={job_id}",
    headers: {
      "x-api-key": "{API_KEY}",
      "Content-Type": "application/json",
    },
    response: {
      job_id: "string",
      status: "enum(NEW|PROCESSING|OCR STARTED|OCR COMPLETED|EXTRACTION STARTED|COMPLETED|FAILED)",
      output: "{...stringified JSON...}",
      cost: "float",
    },
    tip: ["Always extract the substring between the first `{` and the last `}` in the output before parsing it as JSON."],
  },
];

const CodeBox = ({ title, content }) => (
  <div className="bg-gray-800/70 border border-gray-700 p-4 rounded-xl text-sm font-mono text-gray-100 overflow-x-auto">
    <p className="text-xs text-gray-400 mb-2">{title}</p>
    <pre>{JSON.stringify(content, null, 2)}</pre>
  </div>
);

const CopyableEndpoint = ({ url }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="flex items-center justify-between bg-gray-800/70 border border-gray-700 px-4 py-3 rounded-xl text-sm font-mono text-gray-200">
      <div className="truncate">{url}</div>
      <button
        onClick={handleCopy}
        className="ml-4 text-blue-400 hover:text-blue-300 transition"
        title="Copy to clipboard"
      >
        {copied ? <Check size={18} /> : <ClipboardCopy size={18} />}
      </button>
    </div>
  );
};

const handleDownload = () => {
  const link = document.createElement('a');
  link.href = `${process.env.PUBLIC_URL}/Shared Files/docaiextraction_example.zip`; // Make sure the file is in /public
  link.download = '/Shared Files/docaiextraction_example.zip';
  link.click();
};

const APIDocumentation = () => {

  const [codeContent, setCodeContent] = useState("");

  useEffect(() => {
    fetch(`${process.env.PUBLIC_URL}/extraction-flow-code-sample.py`)
      .then((res) =>{
        if (!res.ok) throw new Error("Failed to load Python file");
        return res.text();
      })
      .then((text) => setCodeContent(text))
      .catch((err) => {
        console.error("Failed to load code sample:", err);
        setCodeContent("# Error loading file");
      });
  }, []);


  return (

 
  <section className="py-24 bg-gray-900" id="api-docs">
    
   <div className="container mx-auto px-6 max-w-5xl">
    <motion.h2
      className="text-4xl font-bold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-500"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      Document Extraction API
    </motion.h2>


    <div className="mb-12 text-sm text-gray-300">
  Not set up yet?{" "}
  <Link
    to="/gettingstarted"
    className="relative text-blue-400 hover:text-blue-500 transition-all duration-300"
  >
    <span className="relative z-10">Follow the Getting Started guide</span>
    <span className="absolute inset-0 border-b-2 border-transparent group-hover:border-blue-400 transition-all duration-300" />
  </Link>{" "}
  first to create your schema and API key.
</div>

      <button
        onClick={handleDownload}
        className="my-2 py-3 px-6 bg-gradient-to-br from-purple-600 to-indigo-600 text-white rounded-lg shadow-lg transition-all hover:shadow-xl hover:scale-105 active:scale-95"
      >
        Download Sample Code
      </button>

    <div className="space-y-16">
      {steps.map((step, index) => (
        <motion.div
              key={index}
              className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700 shadow-lg backdrop-blur-sm"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span
                  className={`px-3 py-1 text-xs font-bold rounded-full text-white bg-gradient-to-r ${step.methodColor}`}
                >
                  {step.method}
                </span>
                <h3 className="text-xl font-semibold text-white">{step.title}</h3>
              </div>

              <CopyableEndpoint url={step.url} />

              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <CodeBox title="Headers" content={step.headers} />
                {step.body && <CodeBox title="Request Body" content={step.body} />}
                <CodeBox title="Response" content={step.response} />
              </div>

              {step.tip && (
                step.tip.map((tip)=>{
                    return (
                      <div className="mt-6 p-4 bg-blue-950/60 border border-blue-800 rounded-xl text-sm text-blue-300">
                  💡 {tip}
                </div>
                    )
                })
                
              )}
            </motion.div>
          ))}
      </div>

       

      <div className=" gap-6 mt-6">
             
                <CopyBlock
      text={codeContent}
      language={'python'}
      showLineNumbers={true}
      wrapLines
      theme={dracula}
    />
              </div>


      </div> 
    </section>
   )
};

export default APIDocumentation;
