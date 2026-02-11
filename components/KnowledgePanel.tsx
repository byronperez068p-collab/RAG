import React, { useState } from 'react';
import { dataService } from '../services/dataService';

const KnowledgePanel = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [selectedClient, setSelectedClient] = useState('');
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    
    setIsUploading(true);
    setUploadStatus(null);
    
    const file = e.target.files[0];
    
    try {
      // Simulate upload to vector DB / NotebookLM
      await dataService.uploadDocument(file, selectedClient || null);
      setUploadStatus(`Successfully ingested "${file.name}" into ${selectedClient || 'General'} context.`);
    } catch (error) {
      setUploadStatus('Error uploading file.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Knowledge Base & Ingestion</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Upload Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <span>📤</span> Ingest New Data
          </h3>
          <p className="text-sm text-gray-500 mb-4">
            Upload contracts, video meeting recordings, or voice notes. The AI will index them immediately.
          </p>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Associate with Client (Optional)</label>
              <input 
                type="text" 
                placeholder="e.g., TechNova" 
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-indigo-500 focus:border-indigo-500"
                value={selectedClient}
                onChange={(e) => setSelectedClient(e.target.value)}
              />
            </div>

            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:bg-gray-50 transition-colors relative">
               <input 
                type="file" 
                onChange={handleFileUpload} 
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                disabled={isUploading}
              />
              <div className="space-y-2">
                <div className="text-4xl">📄</div>
                <p className="text-sm font-medium text-gray-900">
                  {isUploading ? 'Ingesting...' : 'Drop files here or click to upload'}
                </p>
                <p className="text-xs text-gray-500">PDF, MP4, MP3, DOCX supported</p>
              </div>
            </div>

            {uploadStatus && (
              <div className={`text-sm p-3 rounded-md ${uploadStatus.includes('Error') ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
                {uploadStatus}
              </div>
            )}
          </div>
        </div>

        {/* Stats / Info Section */}
        <div className="space-y-6">
            <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100">
                <h4 className="font-semibold text-indigo-900 mb-2">Architecture Note</h4>
                <p className="text-sm text-indigo-800">
                    This module demonstrates the <strong>Write</strong> capability. Files uploaded here are processed and added to the <code>KnowledgeDocument</code> store in memory. The Chat Agent can then retrieve this information via the <code>searchKnowledgeBase</code> tool.
                </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h3 className="text-lg font-semibold mb-4">Indexed Sources</h3>
                <ul className="space-y-3">
                    <li className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2 text-gray-600">
                            📁 <span className="font-medium">Client Contracts</span>
                        </span>
                        <span className="bg-gray-100 px-2 py-1 rounded text-xs text-gray-500">12 docs</span>
                    </li>
                    <li className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2 text-gray-600">
                            🎥 <span className="font-medium">Meeting Recordings</span>
                        </span>
                        <span className="bg-gray-100 px-2 py-1 rounded text-xs text-gray-500">45 mins</span>
                    </li>
                    <li className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2 text-gray-600">
                            📧 <span className="font-medium">Email Threads</span>
                        </span>
                        <span className="bg-gray-100 px-2 py-1 rounded text-xs text-gray-500">Syncing</span>
                    </li>
                </ul>
            </div>
        </div>
      </div>
    </div>
  );
};

export default KnowledgePanel;