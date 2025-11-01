import React, { useState, useEffect } from 'react';
import { X } from "lucide-react";
export default function DocumentOutput({ documentSchema, output,setShowOutput }) {
  const [parsedOutput, setParsedOutput] = useState(null);

  // Parse the JSON output string
  useEffect(() => {

    if (output) {
      try {
        setParsedOutput(JSON.parse(output));
      } catch (e) {
        console.error("Failed to parse output:", e);
      }
    }
  }, [output]);

  // Render the header table
  const renderHeaderTable = () => {
    return (
      <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-sm">
        <thead className="bg-gray-100">
          <tr>
            {documentSchema.header.map((field, index) => (
              <th key={index} className="px-6 py-3 text-left text-gray-700 font-semibold border-b">
                {field.fieldName}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            {documentSchema.header.map((field, index) => (
              <td key={index} className="px-6 py-3 text-gray-700 border-b">
                {parsedOutput?.header[field.fieldName]}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    );
  };

  // Render the items table
  const renderItemsTable = () => {
    return (
      <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-sm mt-6">
        <thead className="bg-gray-100">
          <tr>
            {documentSchema.items.map((field, index) => (
              <th key={index} className="px-6 py-3 text-left text-gray-700 font-semibold border-b">
                {field.fieldName}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {parsedOutput?.items.map((item, itemIndex) => (
            <tr key={itemIndex}>
              {documentSchema.items.map((field, fieldIndex) => (
                <td key={fieldIndex} className="px-6 py-3 text-gray-700 border-b">
                  {item[field.fieldName]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    );
  };
  if (!output){
    return <></>
  }
  return (
    <div className="fixed top-20   right-0 w-full h-screen overflow-y-auto  z-50 p-6 space-y-6">

        <div className='bg-gray-200 w-full  md:w-3/4 lg:w-3/5 mx-auto relative p-4 rounded space-y-6 overflow-auto'>
        <button onClick={() => setShowOutput(null)} className="p-2 rounded-full bg-red-300 hover:bg-gray-300 transition duration-200 absolute top-5 end-5 ">
          <X className="w-5  text-gray-600" />
        </button>
        <h2 className="text-2xl font-semibold text-gray-800">Document Output</h2>
      <div className='overflow-auto'>
     {/* Render Header Table */}
     {renderHeaderTable()}

{/* Render Items Table */}
{parsedOutput?.items && parsedOutput.items.length > 0 && renderItemsTable()}
      </div>
     

      

        </div>
        
      </div>


   
  );
}
