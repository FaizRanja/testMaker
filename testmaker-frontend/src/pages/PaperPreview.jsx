import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../api/axios';
import PaperPrintLayout from '../components/PaperPrintLayout';

const PaperPreview = () => {
  const { id } = useParams();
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
      } finally {
        setLoading(false);
      }
    };
    fetchPaper();
  }, [id]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
    </div>
  );

  if (!paper) return <div className="p-12 text-center font-black text-red-600">Paper not found.</div>;

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 no-print-bg">
      <div className="max-w-4xl mx-auto mb-8 flex justify-between items-center no-print">
        <Link to="/dashboard" className="text-gray-500 font-bold hover:text-blue-600 transition-colors flex items-center gap-2">
          &larr; Back to Dashboard
        </Link>
        <button 
          onClick={() => window.print()}
          className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-black shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95"
        >
          Print Paper
        </button>
      </div>

      <div className="max-w-[8.5in] mx-auto bg-white p-[0.75in] shadow-2xl rounded-sm print:shadow-none print:p-0 print:m-0 print:block print:visible">

        <PaperPrintLayout paper={paper} user={user} />
      </div>
    </div>
  );
};

export default PaperPreview;
