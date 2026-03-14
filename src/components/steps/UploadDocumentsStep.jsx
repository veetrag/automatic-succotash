import React, { useState } from 'react';
import { SectionHeader } from '../common/SectionHeader';
import { Card } from '../common/Card';
import { Upload, FileText, X } from 'lucide-react';

export default function UploadDocumentsStep({ uploadedFiles, setUploadedFiles }) {
  const [isDragOver, setIsDragOver] = useState(false);

  // Mock add file function for demo purposes
  const simulateUpload = () => {
    if (uploadedFiles.length < 10) {
      setUploadedFiles([...uploadedFiles, { id: Date.now(), name: "SOP_Guideline_V2.pdf", size: "3.2 MB", type: "PDF" }]);
    }
  };

  const removeFile = (id) => {
    setUploadedFiles(uploadedFiles.filter(f => f.id !== id));
  };

  return (
    <div className="animate-fade-in-up">
      <SectionHeader 
        title="Source Material" 
        description="Upload documents for the AI to analyze and extract learning objectives."
      />

      <Card style={{ 
        borderStyle: 'dashed', 
        borderColor: isDragOver ? 'var(--accent-blue)' : 'var(--border)',
        background: isDragOver ? 'rgba(91, 140, 255, 0.05)' : 'linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))',
        transition: 'all 0.2s ease',
        textAlign: 'center',
        padding: '60px 20px',
        cursor: 'pointer'
      }}
        onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setIsDragOver(false); simulateUpload(); }}
        onClick={simulateUpload}
      >
        <div style={{ 
          width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(91, 140, 255, 0.1)', 
          margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center' 
        }}>
          <Upload size={32} color="var(--accent-blue)" />
        </div>
        <h3 style={{ fontSize: '18px', color: 'var(--text-primary)', marginBottom: '8px' }}>
          Drag & drop files here to upload
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', maxWidth: '400px', margin: '0 auto' }}>
          Supported formats: PDF, PPT/PPTX, DOC/DOCX, XLS/XLSX, MP4, MP3/WAV.
        </p>
        <div style={{ marginTop: '24px' }}>
          <span className="secondaryButton" style={{ padding: '8px 24px' }}>Browse Files</span>
        </div>
      </Card>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px', marginBottom: '16px' }}>
        <span style={{ fontSize: '14px', color: 'var(--text-primary)', fontWeight: '500' }}>Uploaded Files ({uploadedFiles.length}/10)</span>
        <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Max 200 MB per file</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
        {uploadedFiles.map(file => (
          <div key={file.id} className="card" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'rgba(139, 92, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
               <FileText size={20} color="var(--accent-violet)" />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', margin: 0 }}>
                {file.name}
              </p>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: 0, marginTop: '4px' }}>
                {file.size} • Uploaded
              </p>
            </div>
            <button onClick={() => removeFile(file.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}>
              <X size={16} color="var(--text-secondary)" />
            </button>
          </div>
        ))}
        {uploadedFiles.length === 0 && (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px', border: '1px solid var(--border)', borderRadius: '16px' }}>
             <p style={{ color: 'var(--text-secondary)' }}>No documents uploaded yet.</p>
          </div>
        )}
      </div>

    </div>
  );
}
