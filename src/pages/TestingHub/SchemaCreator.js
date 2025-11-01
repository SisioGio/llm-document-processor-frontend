import React, { useEffect, useState } from 'react';
import { motion } from "framer-motion";
import apiClient from '../../utils/apiClient';
import {Loader,ClipboardCopyIcon} from 'lucide-react'
const SchemaCreator = ({ documentSchema, setDocumentSchema, setPagesAvailable,setPagesProcessed,pagesAvailable,pagesProcessed }) => {
  
  const defaultSchemas = [{
    'document_id': 'invoice-schema-default',
    'default':true,
    'name': "Invoice Example",
    'description': "A standard invoice",
    'details': 'No details',
    'header': [
      { "comment": "", "fieldName": "DocNo", "type": "String", "example": "" },
      { "comment": "dd.MM.yyyy", "fieldName": "DocDate", "type": "Date", "example": "" },
      { "comment": "", "fieldName": "NetAmount", "type": "Number", "example": "" },
      { "comment": "", "fieldName": "TaxAmount", "type": "Number", "example": "" },
      { "comment": "", "fieldName": "TotalAmount", "type": "", "example": "" }
    ],
    'items': [
      { "comment": "", "fieldName": "Description", "type": "", "example": "" },
      { "comment": "", "fieldName": "Quantity", "type": "", "example": "" },
      { "comment": "", "fieldName": "LineAmount", "type": "", "example": "" }
    ]
  },
  {
    'document_id': 'delivery-note-schema-default',
    'name': "Delivery Note",
    'default':true,
    'description': "A standard delivery note",
    'details': 'No details',
    'header': [
      { "comment": "", "fieldName": "DocNo", "type": "String", "example": "" },
      { "comment": "dd.MM.yyyy", "fieldName": "DocDate", "type": "Date", "example": "" },
      { "comment": "", "fieldName": "DeliveryAddress", "type": "String", "example": "" },
      { "comment": "", "fieldName": "DeliveryDate", "type": "Date", "example": "" },
      { "comment": "", "fieldName": "SenderName", "type": "String", "example": "" }
    ],
    'items': [
      { "comment": "", "fieldName": "Description", "type": "String", "example": "" },
      { "comment": "", "fieldName": "Quantity", "type": "Number", "example": "" },
      { "comment": "", "fieldName": "OrderNo", "type": "String", "example": "" },
      { "comment": "", "fieldName": "ArticleNo", "type": "String", "example": "" }
    ]
  }
]

  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [schemas, setSchemas] = useState([]);
 
  const initialSchemaObj = {
    name: "",
    description: "",
    details: '',
    header: [{ fieldName: "", type: "", comment: "", example: "" }],
    items: [{ fieldName: "", type: "", comment: "", example: "" }],
  }

  const fetchUserData = async () => {
    try {
      const res = await apiClient.get('documents');
      const schemas = res.data['schemas']
      const pages_available = res.data['pages_available']
      const pages_processed = res.data['pages_processed']
      setPagesAvailable(pages_available)
      setPagesProcessed(pages_processed)
      if (schemas.length > 0) {
        setSchemas(schemas);
      }
    } catch (error) {
      setMessage('Error fetching user data. Please try again.');
    }
  };

  const handleInputChange = (e, section, index, field) => {
    var { value } = e.target;
    if (field ==='fieldName'){
      var value = value.replace(/\s+/g, '');
    }
   
    const updatedFields = [...documentSchema[section]];
    updatedFields[index][field] = value;
    setDocumentSchema((prev) => ({ ...prev, [section]: updatedFields }));
  };

  // Add Field
  const handleAddField = (section) => {
    setDocumentSchema((prev) => ({
      ...prev,
      [section]: [...prev[section], { fieldName: "", type: "", comment: "", example: "" }]
    }));
  };

  // Remove Field
  const handleRemoveField = (section, index) => {
    const updatedFields = documentSchema[section].filter((_, i) => i !== index);
    setDocumentSchema((prev) => ({ ...prev, [section]: updatedFields }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const res = await apiClient.post("documents", documentSchema);
      setMessage(res.data);
      fetchUserData();
      setShowForm(false);
    } catch (error) {
      setMessage("Error adding schema. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  useEffect(() => {
  
  }, [documentSchema]);


  



  


  if (loading ) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-indigo-800 via-purple-500 to-blue-800">
        <Loader className="animate-spin text-white w-8 h-8" />
      </div>
    );
  } 


  const renderDropdown = (label, items) => (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-200 mb-2">
        {label}
      </label>
  
      <div className="relative">
        <select
          onChange={(e) => {
            const selected = items.find(
              (item) => item.document_id === e.target.value
            );
            setDocumentSchema(selected);
          }}
          value={documentSchema?.document_id || ""}
          className="w-full bg-gray-800 text-white border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <option value="" disabled>Select a schema</option>
          {items.map((schema, idx) => (
            <option key={idx} value={schema.document_id}>
              {schema.name} ({schema.document_id})
            </option>
          ))}
        </select>
      </div>
  
      
    </div>
  );


  return (
    <div className="mx-auto p-1 md:p-8 w-full max-w-4xl bg-gray-800 rounded-2xl shadow-xl space-y-8">
    
   
      {/* Display available schemas */}
      <div className="mb-6">
      {schemas.length > 0 ? (
        renderDropdown("Your Saved Schemas", schemas)
      ) : (
        <p className="text-gray-400 text-center mb-4">No saved schemas yet</p>
      )}

{renderDropdown("Default Schemas", defaultSchemas)}


{/* Copyable document_id display */}
{documentSchema?.document_id && (
        <div className="mt-3 flex items-center space-x-2 bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-300">
          <span className="truncate">{documentSchema.document_id}</span>
          <button
            onClick={() => {
              navigator.clipboard.writeText(documentSchema.document_id);
            }}
            className="text-green-400 hover:text-green-300"
            title="Copy to clipboard"
          >
           <ClipboardCopyIcon/>
          </button>
        </div>
      )}

      </div>

      <div className="flex justify-between">
        <button
          className="p-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
          onClick={() => setShowForm(true)}
        >
          New Schema
        </button>

        <button
        disabled={!documentSchema}
          className={`p-3 ${documentSchema? 'bg-blue-600 hover:bg-blue-700':"bg-gray-600 hover:bg-gray-700"} text-white rounded-lg  transition`}
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Close' : 'Edit Schema'}
        </button>
      </div>

      {/* Show form to create/edit schema */}
      {showForm && (
        <div className="space-y-6 mt-6 bg-gray-900 p-3 md:p-4 lg:p-16 rounded-2xl shadow-xl absolute top-0 left-0 w-full  z-50 overflow-y-auto">
                  <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="p-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition absolute top-5 end-16"
                    >
                      ✕
                    </button>

          <form onSubmit={handleSubmit}>
            <div>
              <h3 className="text-2xl text-blue-400 mb-3" >Document Name</h3>
              <input
                type="text"
                value={documentSchema.name}
                onChange={(e) => setDocumentSchema({ ...documentSchema, name: e.target.value })}
                placeholder="Enter document name..."
                className="w-full p-3 mt-2 rounded-lg border border-gray-600 bg-gray-800 text-white focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <h3 className="text-2xl text-blue-400 mb-3">Document Description</h3>
              <textarea
                value={documentSchema.description}
                onChange={(e) => setDocumentSchema({ ...documentSchema, description: e.target.value })}
                placeholder="Enter a detailed description..."
                className="w-full p-3 mt-2 rounded-lg border border-gray-600 bg-gray-800 text-white focus:ring-2 focus:ring-blue-500 h-32"
              />
            </div>

            <div>
              <h3 className="text-2xl text-blue-400 mb-3">Additional Details</h3>
              <textarea
                value={documentSchema.details}
                onChange={(e) => setDocumentSchema({ ...documentSchema, details: e.target.value })}
                placeholder="Enter any helpful notes..."
                className="w-full p-3 mt-2 rounded-lg border border-gray-600 bg-gray-800 text-white focus:ring-2 focus:ring-green-500 h-24"
              />
            </div>

            {/* Fields (Header and Items) */}
            {["header", "items"].map((section) => (
              <div key={section} className="mb-8">
                <h3 className="text-2xl text-blue-400 mb-3">{section === 'header' ? 'Header Fields' : 'Item Fields'}</h3>

                {documentSchema[section].map((field, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col md:flex-row gap-4 items-center p-4 bg-gray-800 rounded-lg shadow-md mb-4"
                  >
                    {["fieldName", "type", "comment", "example"].map((fieldKey) => (
                      <div key={fieldKey} className="w-full md:w-1/4">
                        <label className="text-sm text-gray-400 capitalize">{fieldKey}</label>
                        <input
                          type="text"
                          value={field[fieldKey]}
                          onChange={(e) => handleInputChange(e, section, index, fieldKey)}
                          placeholder={fieldKey}
                          className="w-full p-2 bg-gray-700 text-white border border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={() => handleRemoveField(section, index)}
                      className="p-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
                    >
                      ✕
                    </button>
                  </motion.div>
                ))}

                <button
                  type="button"
                  onClick={() => handleAddField(section)}
                  className="px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                >
                  + Add {section === 'header' ? 'Header' : 'Item'} Field
                </button>
              </div>
            ))}

            {/* Submit Button */}
            <div className="text-center mt-6">
              <button
                type="submit"
                className={`px-6 py-3 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700 transition ${loading && "opacity-50 cursor-not-allowed"}`}
                disabled={loading}
              >
                {loading ? "Submitting..." : documentSchema['document_id'] ? "Update Schema" : "Create Schema"}
              </button>
            </div>
          </form>

          {/* Feedback Message */}
          {message && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className={`mt-6 text-center p-3 rounded-md text-white ${message.includes("success") ? "bg-green-500" : "bg-red-500"}`}
            >
              {message}
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
};

export default SchemaCreator;
