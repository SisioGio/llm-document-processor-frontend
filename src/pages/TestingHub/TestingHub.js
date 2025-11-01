import React, { useState,useEffect } from "react";
import SchemaCreator from "./SchemaCreator";
import DocumentsUploader from "./DocumentUploader";
import DocumentsList from "./DocumentsList";
import { Link } from "react-router-dom";
import PaymentButton from "../PaymentButton";
import { X,Loader } from "lucide-react";
import apiClient from "../../utils/apiClient";
const TestingHub = () => {
  const [documentSchema, setDocumentSchema] = useState(null);
  const [pdfFiles, setPdfFiles] = useState([]);
  const [pagesProcessed,setPagesProcessed] = useState(0)
  const [pagesAvailable,setPagesAvailable] = useState(0)
  const [showPaymentForm,setShowPaymentForm] = useState(false)
  const [userData, setUserData] = useState(null);
  


  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 py-6">
      <div className="w-full max-w-4xl bg-gray-800 p-1 md:p-8 rounded-lg shadow-lg space-y-8">

        <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 sm:p-8 rounded-2xl shadow-2xl w-full ">
  <h2 className="text-white text-2xl sm:text-3xl font-bold mb-4">📊 Your Current Usage</h2>
  
  <p className="text-gray-300 text-lg mb-6">
    <span className="font-semibold text-green-400">{pagesProcessed}</span> of{" "}
    <span className="font-semibold text-white">{pagesAvailable}</span> pages used
  </p>

  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
    {/* <button
      onClick={() => setShowPaymentForm(true)}
      className="p-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
    >
      ➕ Buy More Pages
    </button> */}

    <p className="text-sm text-gray-400 text-center sm:text-right">
      Want to know more?{" "}
      <Link
        to="/contact"
        className="text-green-400 hover:text-green-300 underline transition font-medium"
      >
        Contact Us
      </Link>
    </p>
  </div>
</div>

        {showPaymentForm && (

          <div className="fixed top-0 left-0 w-full h-screen z-50 bg-indigo-500 bg-opacity-40 py-2" style={{marginTop:'0px'}}>

            <div className="bg-gradient-to-br from-indigo-800 via-purple-800 to-fuchsia-700 w-full md:w-1/2 lg:w-1/3 px-2 lg:px-4 mx-auto relative rounded-lg  h-full ">
            <button onClick={() => setShowPaymentForm(false)} className="p-2 rounded-full bg-red-400 hover:bg-gray-300 transition duration-200 absolute top-2 right-2">
                      <X className="w-5 h-5 text-gray-600" />
                    </button>

            <PaymentButton/>
              </div>
           
            </div>

        )}
       
        <div className="space-y-6">
          {/* Schema Creator */}
          <div className="p-1 md:p-8 bg-gray-700 rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold text-white mb-4">Schema Creator</h3>
            <SchemaCreator documentSchema={documentSchema} setDocumentSchema={setDocumentSchema} setPagesProcessed={setPagesProcessed} setPagesAvailable={setPagesAvailable} pagesAvailable={pagesAvailable} pagesProcessed={pagesProcessed}/>
          </div>

          {/* Documents Uploader */}
          <div className="p-1 md:p-8 bg-gray-700 rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold text-white mb-4">Documents Uploader</h3>
            <DocumentsUploader setPdfFiles={setPdfFiles} />
          </div>

          {/* Documents List */}
          <div className="p-1 md:p-8 bg-gray-700 rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold text-white mb-4">Documents List</h3>
            <DocumentsList documents={pdfFiles} setDocuments={setPdfFiles} documentSchema={documentSchema} setPagesProcessed={setPagesProcessed} setPagesAvailable={setPagesAvailable} pagesAvailable={pagesAvailable} pagesProcessed={pagesProcessed}/>
          </div>

          <div>
          <small className="text-gray-400 text-xs text-center block mt-4">
  ⚠️ The results obtained from this demo might not be 100% accurate. This is for illustration purposes only, and accuracy can be improved with additional fine-tuning.
</small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestingHub;
