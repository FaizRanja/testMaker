import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const UploadPage = () => {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState(''); // 'idle', 'uploading', 'extracting', 'success', 'error'
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) navigate('/login');
  }, [navigate]);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type !== 'application/pdf') {
        setErrorMessage('Please select a valid PDF file.');
        return;
      }
      setFile(selectedFile);
      setErrorMessage('');
    }
  };

  const handleUploadAndExtract = async () => {
    if (!file) {
      setErrorMessage('Please select a file first.');
      return;
    }

    try {
      setErrorMessage('');
      const token = localStorage.getItem('token');
      
      // Step 1: Upload the PDF
      setStatus('uploading');
      const formData = new FormData();
      formData.append('pdf', file);

      const uploadRes = await axios.post('http://localhost:5000/api/upload/pdf', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${token}`
        }
      });

      if (!uploadRes.data.success) {
        throw new Error(uploadRes.data.message || 'Upload failed');
      }

      const uploadedFilename = uploadRes.data.data.filename;
      const originalName = uploadRes.data.data.originalName;

      // Step 2: Extract questions using Gemini API
      setStatus('extracting');
      const extractRes = await axios.post('http://localhost:5000/api/questions/extract', {
        filename: uploadedFilename,
        originalName: originalName
      }, {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (!extractRes.data.success) {
        throw new Error(extractRes.data.message || 'Extraction failed');
      }

      setStatus('success');
      
      setTimeout(() => {
        navigate('/questions');
      }, 1500);

    } catch (error) {
      console.error(error);
      setStatus('error');
      setErrorMessage(error.response?.data?.message || error.message || 'An unexpected error occurred.');
      if (error.response?.status === 401) navigate('/login');
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Upload Past Paper</h1>
        <Link to="/" className="text-blue-500 hover:text-blue-700 transition font-medium">
          &larr; Back to Home
        </Link>
      </div>

      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        
        {/* Upload Area */}
        <div 
          className={`p-10 border-2 border-dashed rounded-xl text-center transition-colors
            ${file ? 'border-green-400 bg-green-50' : 'border-gray-300 bg-gray-50 hover:bg-gray-100'}`}
        >
          {file ? (
            <div className="text-green-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="font-semibold text-lg">{file.name}</p>
              <p className="text-sm text-green-600 mt-1">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
              
              <button 
                onClick={() => setFile(null)} 
                className="mt-4 text-sm text-red-500 hover:text-red-700 underline"
                disabled={status === 'uploading' || status === 'extracting'}
              >
                Remove file
              </button>
            </div>
          ) : (
            <div>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <p className="text-gray-600 mb-4 text-lg">Drag and drop your PDF here, or click to select</p>
              <input 
                type="file" 
                accept=".pdf" 
                className="hidden" 
                id="pdf-upload" 
                onChange={handleFileChange}
              />
              <label 
                htmlFor="pdf-upload" 
                className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg shadow-sm cursor-pointer hover:bg-blue-700 transition"
              >
                Browse Files
              </label>
            </div>
          )}
        </div>

        {/* Error Message */}
        {errorMessage && (
          <div className="mt-6 p-4 bg-red-50 text-red-700 border border-red-200 rounded-lg">
            <strong>Error:</strong> {errorMessage}
          </div>
        )}

        {/* Status Indicators */}
        {status === 'uploading' && (
          <div className="mt-6 p-4 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg flex items-center gap-3">
            <div className="animate-spin h-5 w-5 border-2 border-blue-600 border-t-transparent rounded-full"></div>
            <p className="font-medium">Uploading PDF to server...</p>
          </div>
        )}

        {status === 'extracting' && (
          <div className="mt-6 p-4 bg-purple-50 text-purple-700 border border-purple-200 rounded-lg flex items-center gap-3">
            <div className="animate-spin h-5 w-5 border-2 border-purple-600 border-t-transparent rounded-full"></div>
            <div>
              <p className="font-medium">Extracting questions using AI...</p>
              <p className="text-sm mt-1">This might take 10-30 seconds depending on the PDF size. Please don't close the page.</p>
            </div>
          </div>
        )}

        {status === 'success' && (
          <div className="mt-6 p-4 bg-green-50 text-green-700 border border-green-200 rounded-lg flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <p className="font-medium">Success! Redirecting to Question Bank...</p>
          </div>
        )}

        {/* Action Button */}
        <div className="mt-8 text-center">
          <button
            onClick={handleUploadAndExtract}
            disabled={!file || status === 'uploading' || status === 'extracting' || status === 'success'}
            className={`w-full md:w-auto px-10 py-4 rounded-xl text-lg font-bold shadow-sm transition-all
              ${!file || status === 'uploading' || status === 'extracting' || status === 'success'
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-md'
              }`}
          >
            {status === 'uploading' ? 'Uploading...' : 
             status === 'extracting' ? 'Processing AI...' : 
             status === 'success' ? 'Done!' : 
             'Generate Questions'}
          </button>
        </div>

      </div>
    </div>
  );
};

export default UploadPage;
