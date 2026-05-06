import React from 'react';
import './PaperPreview.css';

const PaperPreview = ({ paper, language, subject, className, board, onEdit }) => {
  
  const handlePrint = () => {
    window.print();
  };

  const isBilingualOrUrdu = language === 'urdu' || language === 'both';
  const paperClass = isBilingualOrUrdu ? 'paper-urdu' : 'paper-english';

  return (
    <div className="flex flex-col items-center gap-6 bg-slate-100 py-10 min-h-screen">
      
      {/* Control Panel - hidden during print */}
      <div className="no-print w-full max-w-[210mm] flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex gap-2">
          <button 
            onClick={onEdit}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold text-sm transition-all"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
            Edit Paper
          </button>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-blue-100"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
            Print / Save PDF
          </button>
        </div>
      </div>

      {/* Paper Container */}
      <div className={`paper-container ${paperClass}`}>
        <pre className="paper-content">
          {paper}
        </pre>
      </div>

      {/* Footer Info - hidden during print */}
      <div className="no-print text-center text-slate-400 text-xs py-4">
        <p>Tip: To save as PDF, select "Save as PDF" in the destination dropdown of the print dialog.</p>
      </div>

    </div>
  );
};

export default PaperPreview;
