import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { toast } from 'react-hot-toast';

const MyPapersPage = () => {
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchPapers = async () => {
    try {
      const res = await API.get('/papers/my-papers');
      setPapers(res.data);
    } catch (err) {
      toast.error("Failed to load your papers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPapers();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this paper?")) return;
    try {
      await API.delete(`/papers/${id}`);
      setPapers(papers.filter(p => p.id !== id));
      toast.success("Paper deleted");
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">My Generated Papers</h1>
            <p className="text-gray-500 mt-2">Manage and print your historical exam papers.</p>
          </div>
          <button 
            onClick={() => navigate('/generate-paper')}
            className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition-all"
          >
            + Create New Paper
          </button>
        </div>

        {papers.length === 0 ? (
          <div className="bg-white rounded-3xl p-20 text-center border-2 border-dashed border-gray-200">
            <div className="text-6xl mb-4">📄</div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">No papers found</h2>
            <p className="text-gray-500 mb-8">You haven't generated any papers yet.</p>
            <button 
              onClick={() => navigate('/generate-paper')}
              className="text-indigo-600 font-bold hover:underline"
            >
              Start generating your first paper →
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {papers.map(paper => (
              <div key={paper.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                   <button 
                    onClick={() => handleDelete(paper.id)}
                    className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                   >
                     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                   </button>
                </div>

                <div className="mb-4">
                  <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded ${paper.languageMode === 'URDU' ? 'bg-green-100 text-green-700' : paper.languageMode === 'ENGLISH' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                    {paper.languageMode}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-1 truncate">{paper.title}</h3>
                <p className="text-sm font-medium text-gray-500 mb-4">{paper.subject} • Class {paper.className}</p>

                <div className="flex justify-between items-center text-xs text-gray-400 mb-6">
                  <span>{new Date(paper.createdAt).toLocaleDateString()}</span>
                  <span className="font-bold text-gray-700">{paper.totalMarks} Marks</span>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={() => navigate(`/paper/preview/${paper.id}`)}
                    className="flex-1 bg-gray-50 text-gray-800 py-2 rounded-lg font-bold hover:bg-gray-100 transition-colors border"
                  >
                    View / Print
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyPapersPage;
