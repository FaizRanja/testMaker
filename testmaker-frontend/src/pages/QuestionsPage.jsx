import React, { useState, useEffect } from 'react';
import API from '../api/axios';

const QuestionsPage = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    className: '',
    subject: '',
    type: '',
    verified: ''
  });
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    fetchQuestions();
  }, [filters]);

  const fetchQuestions = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams(filters).toString();
      const res = await API.get(`/questions/all?${query}`);
      setQuestions(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (id) => {
    try {
      await API.put(`/questions/${id}/verify`);
      fetchQuestions();
    } catch (err) {
      alert('Verification failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this question?')) return;
    try {
      await API.delete(`/questions/${id}`);
      fetchQuestions();
    } catch (err) {
      alert('Delete failed');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black text-gray-900 tracking-tight">Question Bank</h1>
            <p className="text-gray-500 font-bold mt-2 uppercase tracking-widest text-xs">Browse and manage exam questions</p>
          </div>
          
          <div className="flex flex-wrap gap-3 bg-white p-3 rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-100">
            <select 
              className="bg-gray-50 border-none rounded-2xl px-4 py-2 text-sm font-black outline-none focus:ring-2 focus:ring-blue-100"
              value={filters.className}
              onChange={(e) => setFilters({...filters, className: e.target.value})}
            >
              <option value="">All Classes</option>
              {['9', '10', '11', '12'].map(c => <option key={c} value={c}>Class {c}</option>)}
            </select>
            <select 
              className="bg-gray-50 border-none rounded-2xl px-4 py-2 text-sm font-black outline-none focus:ring-2 focus:ring-blue-100"
              value={filters.subject}
              onChange={(e) => setFilters({...filters, subject: e.target.value})}
            >
              <option value="">All Subjects</option>
              {['Physics', 'Chemistry', 'Biology', 'Math'].map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <select 
              className="bg-gray-50 border-none rounded-2xl px-4 py-2 text-sm font-black outline-none focus:ring-2 focus:ring-blue-100"
              value={filters.type}
              onChange={(e) => setFilters({...filters, type: e.target.value})}
            >
              <option value="">All Types</option>
              <option value="MCQ">MCQ</option>
              <option value="SHORT">Short</option>
              <option value="LONG">Long</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-24">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {questions.map((q) => (
              <div key={q.id} className="bg-white rounded-[2rem] p-8 shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col relative group">
                {q.verified && (
                  <div className="absolute -top-3 -right-3 bg-green-500 text-white p-2 rounded-full shadow-lg">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                )}
                
                <div className="flex items-center gap-2 mb-4">
                  <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${q.type === 'MCQ' ? 'bg-blue-100 text-blue-700' : q.type === 'SHORT' ? 'bg-purple-100 text-purple-700' : 'bg-orange-100 text-orange-700'}`}>
                    {q.type}
                  </span>
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Chapter {q.chapter}</span>
                </div>

                <div className="flex-grow">
                  <p className="text-lg font-black text-gray-900 leading-tight mb-4">{q.text}</p>
                  {q.textUrdu && (
                    <p className="text-right text-gray-700 font-serif text-xl leading-relaxed mb-6 bg-gray-50 p-4 rounded-2xl">{q.textUrdu}</p>
                  )}
                  
                  {q.type === 'MCQ' && (
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      {q.options?.map((opt, idx) => (
                        <div key={idx} className={`text-xs p-3 rounded-xl border-2 ${opt.isCorrect ? 'bg-green-50 border-green-200 text-green-700 font-black' : 'bg-gray-50 border-gray-100 text-gray-500'}`}>
                          ({opt.label}) {opt.text}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-50">
                  <span className="text-xs font-bold text-gray-400">{q.subject} - Class {q.className}</span>
                  {user?.role === 'ADMIN' && (
                    <div className="flex gap-2">
                      {!q.verified && (
                        <button 
                          onClick={() => handleVerify(q.id)}
                          className="bg-green-600 text-white p-2 rounded-xl hover:bg-green-700 transition-colors"
                          title="Verify"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                        </button>
                      )}
                      <button 
                        onClick={() => handleDelete(q.id)}
                        className="bg-red-50 text-red-600 p-2 rounded-xl hover:bg-red-600 hover:text-white transition-colors"
                        title="Delete"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestionsPage;
