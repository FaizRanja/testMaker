import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import PaperPrintLayout from '../components/PaperPrintLayout';
import { toast } from 'react-hot-toast';

const PaperPreviewPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [paper, setPaper] = useState(null);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    const fetchPaper = async () => {
      try {
        const res = await API.get(`/papers/${id}`);
        setPaper(res.data);
      } catch (err) {
        console.error('Error fetching paper', err);
        toast.error("Failed to load paper data");
      } finally {
        setLoading(false);
      }
    };
    fetchPaper();
  }, [id]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent"></div>
    </div>
  );

  if (!paper) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
      <div className="bg-white p-8 rounded-3xl shadow-xl text-center max-w-md">
        <div className="text-6xl mb-4">⚠️</div>
        <h2 className="text-2xl font-black text-gray-900 mb-2">Paper Not Found</h2>
        <p className="text-gray-500 mb-6">The paper you are looking for does not exist or has been deleted.</p>
        <Link to="/my-papers" className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-2xl font-bold shadow-lg hover:bg-indigo-700 transition-all">
          Back to My Papers
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 no-print-bg print:bg-white print:p-0">
      {/* Premium Header - Hidden on Print */}
      <div className="max-w-5xl mx-auto mb-8 flex justify-between items-center no-print bg-white p-4 rounded-2xl shadow-sm border border-gray-200">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/my-papers')}
            className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-xl text-gray-600 hover:bg-gray-200 transition-all"
          >
            ←
          </button>
          <div>
            <h3 className="font-black text-gray-900 leading-none">Paper Preview</h3>
            <p className="text-xs text-gray-500 mt-1">{paper.title}</p>
          </div>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={() => window.print()}
            className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
            Print Paper
          </button>
        </div>
      </div>

      {/* Main Print Container */}
      <div className="max-w-[210mm] mx-auto bg-white p-[15mm] shadow-2xl rounded-sm print:shadow-none print:p-0 print:m-0 print:block print:visible">
        <PaperPrintLayout paper={paper} user={user} />
      </div>

      <style>{`
        @media print {
          .no-print-bg { background-color: white !important; }
          .no-print { display: none !important; }
          body { margin: 0; padding: 0; background: white !important; }
        }
      `}</style>
    </div>
  );
};

export default PaperPreviewPage;
