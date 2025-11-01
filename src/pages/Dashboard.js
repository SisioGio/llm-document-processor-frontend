import React, { useEffect, useState } from 'react';
import axios from 'axios';

import { motion } from "framer-motion";
const Dashboard = () => {
  const initialSchemaObj = {
    name:"",
    description:"",
    details:'',
    header: [{ fieldName: "", type: "", comment: "", example: "" }],
    items: [{ fieldName: "", type: "", comment: "", example: "" }],
  }
  const [showForm,setShowForm] = useState(false)
  const [userData, setUserData] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [documents,setDocuments] = useState([])
  const [documentSchema, setDocumentSchema] = useState(initialSchemaObj);
  const [selectedSchema,setSelectedSchmea] = useState(null)
  const [description, setDescription] = useState("");
  const [notes, setNotes] = useState("");



  const handleDescriptionChange = (e) => {
    const text = e.target.value;
    setDescription(text);
    
  };

  const handleNotesChange = (e) => {
    setNotes(e.target.value);
  };


  const fetchUserData = async (e) => {
 
    setLoading(true);
    setMessage('');
    setUserData(null);

    try {
      const response = await axios.get(`documents?email=alessio@gmail.com`);

      
      setDocuments(response.data)

    } catch (error) {
      setMessage('Error fetching user data. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  const handleInputChange = (e, section, index, field) => {
    const { value } = e.target;
    const updatedFields = [...documentSchema[section]];
    updatedFields[index][field] = value;
    setDocumentSchema((prev) => ({ ...prev, [section]: updatedFields }));
  };

  // Add Field
  const handleAddField = (section) => {
    setDocumentSchema((prev) => ({
      ...prev,
      [section]: [...prev[section], { fieldName: "", type: "", comment: "", example: "" }],
    }));
  };

  // Remove Field
  const handleRemoveField = (section, index) => {
    setDocumentSchema((prev) => {
      const updatedFields = prev[section].filter((_, i) => i !== index);
      return { ...prev, [section]: updatedFields };
    });
  };

  // Submit Form
  const handleSubmit = async (e) => {
    e.preventDefault();
    


    setLoading(true);
    setMessage("");

    try {
      const res = await axios.post("documents", {
        email: "alessio@gmail.com",
        schema: documentSchema,
      });
      setMessage(res.data);
      fetchUserData()
    } catch (error) {
      setMessage("Error adding schema. Please try again.");
    } finally {
      setLoading(false);
    }
  };


    
   
  

  const SchemaPrompt =()=>{

    return(
      <div
     
      className="bg-gray-900 text-white  rounded-2xl shadow-lg space-y-3"
    >
      
    </div>
    )
  }
 



  useEffect(()=>{
    fetchUserData()

  },[])
  return (
    <div className="max-w-4xl mx-auto p-8 bg-gray-900 text-white rounded-2xl shadow-lg space-y-10">
      {/* Header Section */}
      <h1 className="text-3xl font-semibold text-center mb-6">Your Saved Schemas</h1>

      {/* Documents Section */}
      <div className="mb-8">
        <h3 className="text-xl font-medium mb-4 border-b pb-2 border-gray-700">
          Saved Documents
        </h3>

        {documents.length > 0 ? (
          <div className="grid gap-4">
            {documents.map((document, index) => (
              <div
               onClick={()=>(setShowForm(true),setDocumentSchema({'name':document.name,'document_id':document.document_id,'header':document.schema.header,'items':document.schema.items}))}
                key={index}
                className={`p-4 ${documentSchema['document_id'] && documentSchema['document_id'] === document.document_id ?'bg-green-800 hover:bg-green-900':'bg-gray-800 hover:bg-gray-700'} rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer `}
              >
             
                <p className="text-lg font-medium">{document.name}</p>
                <p className="text-sm text-gray-400">ID: {document.document_id}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 text-center">No schema saved yet</p>
        )}
      </div>
      <div>
      <btn className='btn bg-green-700 cursor-pointer p-3 rounded-lg hover:bg-green-800' onClick={()=>(setShowForm(true),setSelectedSchmea(null),setDocumentSchema(initialSchemaObj))}>New Schema</btn>
      </div>
      
      {/* Document Schema Form */}
      {showForm&& (
        
        <div className=" mx-auto  bg-gray-900 text-white rounded-2xl shadow-xl space-y-10">
        
        {/* Name */}
        <div>
       
        <h2 className="text-2xl font-semibold text-blue-400 mb-4">Give a name to your document</h2>
        <input 
        type="text"
        value={documentSchema['name']}
        onChange={(e) => setDocumentSchema(prevState => ({
          ...prevState,
          name: e.target.value
          }))}
        placeholder="Enter document name..."
        className="w-full p-3 rounded-lg border border-gray-600 bg-gray-800 text-white 
              focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 shadow-md"
        />
        </div>

 


        <div>
                    <h2 className="text-2xl font-semibold text-blue-400 mb-4">Describe the document</h2>


          <label className="block text-sm text-gray-400 mb-2">Provide here as many informations as possible in order to better identify the type of document.</label>
          <textarea
            
            value={documentSchema['description']}
            onChange={(e) => setDocumentSchema(prevState => ({
                          ...prevState,
                          description: e.target.value
                          }))}
            placeholder="Enter a detailed description..."
            className="w-full p-3 h-32 rounded-lg border border-gray-600 bg-gray-800 text-white 
                      focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 shadow-md"
          />
          
      </div>

  <div className="">
    <h2 className="text-2xl font-semibold text-blue-400 mb-4">Give us some more details!</h2>
    <label className="block text-sm text-gray-400 mb-2">Enter additional comments or information which can help to improve the extraction accuracy</label>
    <textarea
      value={documentSchema['details']}
      onChange={(e) => setDocumentSchema(prevState => ({
                    ...prevState,
                    details: e.target.value
                    }))}
      placeholder="Enter any helpful notes..."
      className="w-full p-3 h-24 rounded-lg border border-gray-600 bg-gray-800 text-white 
                focus:outline-none focus:ring-2 focus:ring-green-500 transition-all duration-300 shadow-md"
    />
  </div>

     
     
      <div>
      

<form onSubmit={handleSubmit}>


            {["header", "items"].map((section) => (
              <div key={section} className="mb-8">
                
                {section ==='Header' ?
                <h2 className="text-2xl font-semibold text-blue-400 mb-4">Describe the header fields</h2>:
                <h2 className="text-2xl font-semibold text-blue-400 mb-4">Describe the line items fields</h2>
              }
               
                {documentSchema[section].map((field, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex gap-4 items-center mb-4 p-4 bg-gray-800 rounded-lg shadow-md "
                  >
                    {["fieldName", "type", "comment", "example"].map((fieldKey) => (
                      <div key={fieldKey} className="w-1/4">
                        <label className="block text-sm text-gray-400 capitalize">{fieldKey}</label>
                        <input
                          type="text"
                          value={field[fieldKey]}
                          onChange={(e) => handleInputChange(e, section, index, fieldKey)}
                          className="w-full p-2 bg-gray-700 border border-gray-600 rounded-md focus:ring focus:ring-blue-500"
                          placeholder={fieldKey}
                        />
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={() => handleRemoveField(section, index)}
                      className="p-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition self-end"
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
                  + Add {section} Field
                </button>
              </div>
            ))}



            {/* Submit Button */}
            <div className="text-center mt-6">
              <button
                type="submit"
                className={`px-6 py-3 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700 transition ${
                  loading && "opacity-50 cursor-not-allowed"
                }`}
                disabled={loading}
              >
                {loading ? "Submitting..." : documentSchema['document_id'] ? "Update Schema":"Create Schema"}
                        </button>
            </div>
          </form>

      </div>

      

      {/* Message Feedback */}
      {message && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className={`mt-6 text-center p-3 rounded-md text-white ${
            message.includes("success") ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {message}
        </motion.div>
      )}
    </div>

      )}
      
    </div>
  );
};

export default Dashboard;
