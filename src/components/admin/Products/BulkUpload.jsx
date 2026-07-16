import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { FiUpload, FiFile, FiX, FiDownload } from 'react-icons/fi';
import useToast from '../../../hooks/useToast';

const BulkUpload = ({ onUpload, onCancel }) => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const { showSuccess, showError } = useToast();

  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      'text/csv': ['.csv'],
      'application/vnd.ms-excel': ['.xlsx'],
    },
    maxFiles: 1,
    onDrop: (acceptedFiles) => {
      setFile(acceptedFiles[0]);
    },
  });

  const handleUpload = async () => {
    if (!file) {
      showError('Please select a file');
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      await onUpload(formData);
      showSuccess('Products uploaded successfully');
      setFile(null);
    } catch (error) {
      showError(error.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const downloadTemplate = () => {
    // Generate CSV template
    const headers = ['Name', 'Description', 'Price', 'Category', 'Stock', 'Brand', 'Discount'];
    const csvContent = headers.join(',') + '\n' + 'Example Product,Description here,99.99,Electronics,10,Apple,10';
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'product_template.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-xl font-semibold">Bulk Upload Products</h4>
          <button onClick={onCancel} className="text-gray-500 hover:text-gray-700">
            <FiX className="w-6 h-6" />
          </button>
        </div>
        
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
            file ? 'border-green-500 bg-green-50' : 'border-gray-300 hover:border-primary-500'
          }`}
        >
          <input {...getInputProps()} />
          {file ? (
            <div className="flex items-center justify-center gap-3">
              <FiFile className="w-8 h-8 text-green-500" />
              <div className="text-left">
                <p className="font-medium">{file.name}</p>
                <p className="text-sm text-gray-500">
                  {(file.size / 1024).toFixed(2)} KB
                </p>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setFile(null);
                }}
                className="text-red-500 hover:text-red-700"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <>
              <FiUpload className="w-12 h-12 mx-auto text-gray-400" />
              <p className="mt-2 text-sm text-gray-500">
                Drag & drop a CSV or Excel file here, or click to select
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Supported formats: .csv, .xlsx
              </p>
            </>
          )}
        </div>

        <div className="flex flex-wrap gap-3 mt-4">
          <button
            onClick={handleUpload}
            disabled={!file || uploading}
            className="btn-primary"
          >
            {uploading ? 'Uploading...' : 'Upload'}
          </button>
          <button onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
          <button
            onClick={downloadTemplate}
            className="btn-outline flex items-center gap-2 ml-auto"
          >
            <FiDownload /> Download Template
          </button>
        </div>

        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>Template Format:</strong> Name, Description, Price, Category, Stock, Brand, Discount
          </p>
          <p className="text-xs text-blue-600 mt-1">
            * Required fields: Name, Description, Price, Category, Stock
          </p>
        </div>
      </div>
    </div>
  );
};

export default BulkUpload;