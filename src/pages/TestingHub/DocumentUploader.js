import React, { useState } from 'react';
import { Upload, FileText } from 'lucide-react';

const DocumentsUploader = ({ setPdfFiles }) => {
  const [fileList, setFileList] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (event) => {
    const newFiles = Array.from(event.target.files);
    const totalFiles = fileList.length + newFiles.length;

    if (totalFiles > 5) {
      alert('You can upload a maximum of 5 PDF files.');
      return;
    }

    const mappedFiles = newFiles.map((file) => ({
      file,
      status: 'NEW',
      output: null,
      message: null,
    }));

    const updatedFiles = [...fileList, ...mappedFiles];
    setFileList(updatedFiles);
    setPdfFiles(updatedFiles);
    
  };

  const handleRemoveFile = (fileName) => {
    const updatedFiles = fileList.filter((file) => file.file.name !== fileName);
    setFileList(updatedFiles);
    setPdfFiles(updatedFiles);
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = `${process.env.PUBLIC_URL}/Shared Files/sample-invoices.zip`; // Make sure the file is in /public
    link.download = '/Shared Files/sample-invoices.zip';
    link.click();
  };



  return (
    <div className="mx-auto rounded-2xl space-y-2 px-6 pb-2 w-full max-w-4xl shadow-lg bg-gray-800 shadow-gray-900">

<div className=" p-2  rounded-xl shadow-md  mx-auto">
      <h3 className="text-lg font-semibold mb-2 text-gray-500">
        Need Sample Documents?
      </h3>
      <p className="text-sm text-gray-600 mb-4">
        You can use the sample documents to test the solution or feel free to use your own.
        The processed data is deleted immediately — <strong>we don’t want to pay for storage!</strong>
      </p>
      <button
        onClick={handleDownload}
        className="py-3 px-6 bg-gradient-to-br from-purple-600 to-indigo-600 text-white rounded-lg shadow-lg transition-all hover:shadow-xl hover:scale-105 active:scale-95"
      >
        Download Sample ZIP
      </button>
    </div>


      {/* File Upload Area */}
      <label className="w-full flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-6 cursor-pointer transition hover:border-green-800 hover:bg-green-900">
        <input
          type="file"
          accept="application/pdf"
          className="hidden"
          multiple
          onChange={handleFileChange}
          disabled={fileList.length >= 5}
        />
        <Upload className="w-12 h-12 text-gray-500" />
        <span className="mt-2 text-gray-600 font-medium">
          {fileList.length >= 5 ? 'Maximum of 5 files reached' : 'Click to upload PDF'}
        </span>
      </label>

      {/* Display Uploaded Files */}
      {fileList.length > 0 && (
        <div className="mt-6">
          <h2 className="text-xl text-white">Uploaded Files</h2>
          <ul className="mt-4 space-y-3">
            {fileList.map((file, index) => (
              <li key={index} className="flex justify-between items-center bg-gray-700 p-3 rounded-lg shadow-sm">
                <div className="flex items-center truncate ...">
                  <FileText className="w-5 h-5 text-gray-400 mr-2" />
                  <span className="text-white truncate ...">{file.file.name}</span>
                </div>
                <button
                  onClick={() => handleRemoveFile(file.file.name)}
                  className="text-red-500 hover:text-red-700"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="text-center mt-4 text-blue-500">Uploading...</div>
      )}
    </div>
  );
};

export default DocumentsUploader;
