import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

const DocumentSchemaForm = ({documentSchema,setDocumentSchema,fetchUserData}) => {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
 

  // Handle Input Change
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

  return (
    <div className=" mx-auto  bg-gray-900 text-white rounded-2xl shadow-xl">
      <h2 className="text-3xl font-bold text-center text-blue-400 mb-6">Define Document Schema</h2>

      <form onSubmit={handleSubmit}>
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

        {["header", "items"].map((section) => (
          <div key={section} className="mb-8">
            <h3 className="text-2xl font-semibold text-green-400 mb-4 capitalize">{section}</h3>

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
  );
};

export default DocumentSchemaForm;
