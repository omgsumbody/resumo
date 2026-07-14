import React, { useState } from 'react';
import { PDFViewer, PDFDownloadLink } from '@react-pdf/renderer';
import { Printer, RefreshCw } from 'lucide-react';
import ResumeDocument from './components/ResumePreview';
import { initialResumeData } from './data/initialData';
import type { ResumeData } from './types/resume';
import './App.css';

function App() {
  const [jsonText, setJsonText] = useState<string>(JSON.stringify(initialResumeData, null, 2));
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData);
  const [error, setError] = useState<string | null>(null);

  const handleJsonChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setJsonText(e.target.value);
  };

  const handleRefresh = () => {
    try {
      const parsed = JSON.parse(jsonText);
      setResumeData(parsed);
      setError(null);
    } catch (err) {
      if (err instanceof Error) {
        setError(`Invalid JSON: ${err.message}`);
      } else {
        setError('Invalid JSON');
      }
    }
  };

  const fileName = `${resumeData.basics.name.replace(/\s+/g, '_')}_Resume.pdf`;

  return (
    <div className="app-container">
      <div className="editor-pane">
        <div className="editor-header">
          <h1>ATS Resume Editor</h1>
          <p>Paste your Gemini JSON rewrite below.</p>
        </div>
        
        <textarea 
          className="json-input"
          value={jsonText}
          onChange={handleJsonChange}
          placeholder="Paste JSON here..."
          spellCheck={false}
        />
        
        {error && <div className="error-message">{error}</div>}
        
        <div className="action-buttons">
          <button 
            className="btn" 
            onClick={handleRefresh} 
            style={{ flex: 1, backgroundColor: '#e5e7eb', color: '#374151', border: '1px solid #d1d5db' }}
          >
            <RefreshCw size={18} />
            Refresh PDF
          </button>
          
          {!error ? (
            <PDFDownloadLink
              document={<ResumeDocument data={resumeData} />}
              fileName={fileName}
              style={{ flex: 1, textDecoration: 'none' }}
            >
              {({ loading }) => (
                <button className="btn btn-primary" disabled={loading} style={{ width: '100%' }}>
                  <Printer size={18} />
                  {loading ? 'Preparing PDF...' : 'Download PDF'}
                </button>
              )}
            </PDFDownloadLink>
          ) : (
            <button className="btn btn-primary" disabled style={{ opacity: 0.5 }}>
              <Printer size={18} />
              Fix JSON to Download
            </button>
          )}
        </div>
      </div>
      
      <div className="preview-pane" style={{ padding: 0 }}>
        {/* We use PDFViewer to embed the actual PDF directly in the browser */}
        {!error ? (
          <PDFViewer width="100%" height="100%" style={{ border: 'none' }}>
            <ResumeDocument data={resumeData} />
          </PDFViewer>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', width: '100%', color: '#6b7280' }}>
            Waiting for valid JSON...
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
