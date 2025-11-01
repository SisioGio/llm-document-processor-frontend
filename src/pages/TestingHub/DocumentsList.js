import { useState, useRef, useEffect } from "react";
import apiClient from "../../utils/apiClient";
import {DollarSign, FileText, CheckCircle, X, Clock, AlertCircle, Download, View, FileJson2Icon,FileJsonIcon,File, Table, DockIcon  } from "lucide-react";
import * as pdfjsLib from 'pdfjs-dist/webpack';
import DocumentOutput from "./DocumentOutput";
import axios from 'axios'
import { useNotification } from './../../components/Notification'
export default function DocumentList({ documents, setDocuments, documentSchema,setPagesProcessed,setPagesAvailable,pagesProcessed }) {
  const [processing, setProcessing] = useState(false);
  const canvasRef = useRef(null);
  const [showPreview, setShowPreview] = useState(false);
  const [showOutput,setShowOutput] = useState(null)
  const { showNotification } = useNotification();
  useEffect(() => {
    // Cleanup the canvas if the component is unmounted or preview is closed
    return () => {
      const canvas = canvasRef.current;
      if (canvas) {
        const context = canvas.getContext("2d");
        context.clearRect(0, 0, canvas.width, canvas.height);  // Clear canvas
      }
    };

  }, [showPreview]);

  const convertPdfToImage = async (file) => {
    const reader = new FileReader();
    return new Promise((resolve, reject) => {
      reader.readAsArrayBuffer(file);
      reader.onload = async () => {
        try {
          const pdfData = new Uint8Array(reader.result);
          const loadingTask = pdfjsLib.getDocument(pdfData);
          const pdf = await loadingTask.promise;
          const scale = 1.5;
          const pageImages = [];
          let totalHeight = 0;
          let maxWidth = 0;
          const numOfPages = pdf.numPages
      
          for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
            const page = await pdf.getPage(pageNum);
            const viewport = page.getViewport({ scale });
            const canvas = document.createElement("canvas");
            const context = canvas.getContext("2d");
            canvas.width = viewport.width;
            canvas.height = viewport.height;

            await page.render({ canvasContext: context, viewport }).promise;
            pageImages.push(canvas);
            totalHeight += canvas.height;
            if (canvas.width > maxWidth) maxWidth = canvas.width;
          }

          const finalCanvas = document.createElement("canvas");
          const finalCtx = finalCanvas.getContext("2d");
          finalCanvas.width = maxWidth;
          finalCanvas.height = totalHeight;

          let yOffset = 0;
          for (const canvas of pageImages) {
            finalCtx.drawImage(canvas, 0, yOffset);
            yOffset += canvas.height;
          }

          const mergedBase64 = finalCanvas.toDataURL("image/png");
          resolve({
            image: mergedBase64,
            numOfPages: numOfPages, 
          });
        } catch (error) {
          console.error("Error merging PDF pages to image:", error);
          reject(error);
        }
      };
      reader.onerror = reject;
    });
  };

  const displayPdf = async (file) => {
    setProcessing(true);
    try {
      const {image,numOfPages} = await convertPdfToImage(file);
      
      const img = new Image();
      img.onload = () => {
        console.log("Rendering image...")
        const canvas = canvasRef.current;
       
        const context = canvas.getContext("2d");
        canvas.width = img.width;
        canvas.height = img.height;
        context.drawImage(img, 0, 0);
        
        setProcessing(false);
      };
      img.src = image;
      console.log("Rendering concluded")
    } catch (error) {
      console.error("Error rendering the merged image:", error);
      setProcessing(false);
    }
  };


  const checkJobStatus = async (jobId) => {
    
    try {
      const api_key = localStorage.getItem("api_key")
      const response = await axios.get(`https://tmwp5w0h1c.execute-api.eu-central-1.amazonaws.com/prod/extract/status?job_id=${jobId}`,{headers:{'x-api-key':api_key}} );
      return response.data;
    } catch (error) {
      console.error("Error checking job status:", error);
      throw error;
    }
  };

  const uploadToS3 = async (file) => {
    
    
    const api_key = localStorage.getItem("api_key")
    const res = await axios.post(`https://tmwp5w0h1c.execute-api.eu-central-1.amazonaws.com/prod/extract/upload`,null,{headers:{'x-api-key':api_key}});
    const data =  res.data;
    const job_id = data.job_id
    const upload = await fetch(data.upload_url, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/pdf',
      },
      body: file
    });
  
    if (upload.ok) {
      console.log('✅ Upload success!');
      return job_id
    } else {
      
      console.error('❌ Upload failed!');
      return null
    }
  };



  const sendImageToBackend = async (file) => {
    try {

      const job_id = await uploadToS3(file)

      const body ={
        "schema_id": documentSchema.document_id,
        "job_id": job_id
      }
      const api_key = localStorage.getItem("api_key")
      const response = await axios.post('https://tmwp5w0h1c.execute-api.eu-central-1.amazonaws.com/prod/extract/start', body,{headers:{'x-api-key':api_key}});
      
      
      return response.data;
    } catch (error) {
      console.error('Error uploading image:', error);
      if (error.response.data){
        return error.response.data
        
      }
      
    }
  };

  const updateDocumentStatus = (index, newStatus, message, output = null,cost=null) => {
    setDocuments((prevDocs) =>
      prevDocs.map((doc, i) =>
        i === index ? { ...doc, status: newStatus, message, output,cost } : doc
      )
    );
  };

 

  const processDocument = async (doc, index) => {
    try {
      updateDocumentStatus(index, "STARTED", null);
      // const {image,numOfPages}= await convertPdfToImage(doc.file);
      // setPagesProcessed(pagesProcessed+numOfPages)

      const init_response = await sendImageToBackend(doc.file);
      
      if (!init_response['job_id']){
        const error_message = init_response && init_response.message ? init_response.message : 'Unknown error';

        updateDocumentStatus(index, "ERROR", error_message);
        return
      }
      const jobId = init_response.job_id
      console.log("Processing " + jobId)
      const pollStatus = async () => {
        try {
          const statusResponse = await checkJobStatus(jobId);
          if (statusResponse.status === "COMPLETED") {
            const cost = statusResponse.cost
            const output = statusResponse.output
            updateDocumentStatus(index, "COMPLETED", null,output,cost);
          } else if (statusResponse.status === "FAILED") {
            const msg = statusResponse.message
            
            updateDocumentStatus(index, "ERROR", msg?msg:"Something went wrong");
          } else {
            const current_status = statusResponse.status
            updateDocumentStatus(index,current_status, null);
            setTimeout(pollStatus, 5000);
          }
        } catch (err) {
          updateDocumentStatus(index, "ERROR", "Something went wrong");
        }
      };

      pollStatus();
    } catch (error) {
      console.log(error)
      updateDocumentStatus(index, "ERROR", "Failed to start extraction");
    }
  };

  const startProcessing = async () => {
    setProcessing(true);
    for (let index = 0; index < documents.length; index++) {
      await processDocument(documents[index], index);
    }
    setProcessing(false);
  };

  const downloadOutput = (content, filename) => {
    const blob = new Blob([content], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };
 

  return (
    <div className="mx-auto rounded-2xl space-y-6 p-4 w-full shadow-xl">
    {documents.length > 0 ? (
      <ul className="space-y-3">
        {documents.map((doc, index) => (
          <li key={index} >

            <div className="flex flex-col md:flex-row gap-4 p-4 bg-gray-100 rounded-lg shadow-sm cursor-pointer">

            
            <div className="flex items-center gap-3  max-w-56 text-clip ">
              <FileText className="w-6 h-6 text-gray-600" />
              <span className="text-gray-800 font-medium text-sm md:text-base truncate ...">{doc.file.name}</span>
            </div>

            {doc.cost && (
          <div className=" col-span-1 flex items-center gap-2 text-sm text-green-600 font-medium bg-green-50 border border-green-200 px-3 py-1.5 rounded-xl w-fit shadow-sm">
            <span><DollarSign className="w-4 h-4" /></span>
            <span>{parseFloat(doc.cost).toFixed(4)} USD</span>
          </div>
        )}
                  

           

            <div className=" flex flex-grow gap-2 justify-start md:justify-end ">
              <button onClick={() => (setShowPreview(true),displayPdf(doc.file))} className="ml-2 px-3 py-1 text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-lg transition">
                <File />
              </button>
              {doc.output && (
                <>
                <button onClick={() => downloadOutput(doc.output, `output_${index}.json`)} className="ml-2 px-3 py-1 text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-lg transition">
                  <Download />
                </button>

                <button onClick={() => setShowOutput(doc.output)} className="ml-2 px-3 py-1 text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-lg transition">
                  <View />
                </button>
                </>
                
              )}
            </div>
            <div className="flex items-center gap-2 text-sm ">
              {doc.status === "NEW" && <Clock className="w-4 h-4 text-blue-500" />}
              {doc.status === "STARTED" && <Clock className="w-4 h-4 text-yellow-500 animate-spin" />}
              {doc.status === "OCR STARTED" && <Clock className="w-4 h-4 text-yellow-500 animate-spin" />}
              {doc.status === "OCR COMPLETED" && <Clock className="w-4 h-4 text-yellow-500 animate-spin" />}
              {doc.status === "EXTRACTION STARTED" && <Clock className="w-4 h-4 text-yellow-500 animate-spin" />}
              {doc.status === "COMPLETED" && <CheckCircle className="w-4 h-4 text-green-500" />}
              {doc.status === "error" && <AlertCircle className="w-4 h-4 text-red-500" />}
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${doc.status === "NEW" ? "bg-blue-100 text-blue-600" : (doc.status === "STARTED" || doc.status === "OCR COMPLETED" || doc.status === "OCR STARTED" || doc.status === "EXTRACTION STARTED" ) ? "bg-yellow-100 text-yellow-600" : doc.status === "COMPLETED" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"}`}>
                {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
              </span>
            </div>

            </div>

            <small className="text-red-500 text-center">{doc.message}</small>
          </li>
        ))}
      </ul>
    ) : (
      <p className="text-gray-500 text-center">No documents uploaded yet.</p>
    )}


<canvas ref={canvasRef} className="hidden" ></canvas>
    {showPreview && (
      <div className="fixed top-10 left-0 w-full h-screen overflow-y-auto bg-gray-200 z-50">
        <button onClick={() => setShowPreview(false)} className="p-2 rounded-full bg-red-300 hover:bg-gray-300 transition duration-200 absolute top-5 right-5">
          <X className="w-5 h-5 text-gray-600" />
        </button>
        <canvas ref={canvasRef} className="mx-auto cursor-pointer max-w-full" onClick={() => setShowPreview(false)}></canvas>
      </div>
    )}

    <DocumentOutput documentSchema={documentSchema} output={showOutput} setShowOutput={setShowOutput}/>

    <button disabled={(processing | !documentSchema)?true:false}  onClick={startProcessing} className="bg-green-600 text-white font-semibold py-3 px-4 rounded-lg w-full text-center cursor-pointer disabled:bg-gray-400 transition" >
      {processing ? "Processing..." : "Start Extraction"}
    </button>
  </div>
  );
}
