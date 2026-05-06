import React, { useState, useEffect } from 'react';
import API from '../../api/axios';

const SUBJECTS = ["Physics", "Chemistry", "Biology", "Math", "English", "Urdu", "Islamiat", "Computer", "Pak Studies", "Tarjuma Tul Quran"];
const CLASSES = ["9", "10", "11", "12", "1", "2", "3", "4", "5", "6", "7", "8"];
const BOARDS = ["Lahore", "Faisalabad", "Multan", "Gujranwala", "Sargodha", "DG Khan", "Bahawalpur", "Federal"];

const UploadPage = () => {
  // Form State
  const [file, setFile] = useState(null);
  const [formData, setFormData] = useState({
    subject: '',
    className: '',
    board: '',
    chapter: '',
    chapterName: '',
    isExercise: false
  });

  // UI State
  const [status, setStatus] = useState('idle'); // idle, uploading, extracting, done
  const [extractedQuestions, setExtractedQuestions] = useState([]);
  const [existingQuestions, setExistingQuestions] = useState([]);
  const [filters, setFilters] = useState({
    subject: '',
    className: '',
    board: '',
    chapter: '',
    type: '',
    verified: ''
  });
  const [loadingQuestions, setLoadingQuestions] = useState(false);

  useEffect(() => {
    fetchExistingQuestions();
  }, [filters]);

  const fetchExistingQuestions = async () => {
    setLoadingQuestions(true);
    try {
      const res = await API.get('/questions/all', { params: filters });
      setExistingQuestions(res.data);
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoadingQuestions(false);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select a PDF file.");
    if (!formData.subject || !formData.className) return alert("Subject and Class are required.");

    try {
      setStatus('uploading');
      const fd = new FormData();
      fd.append('pdf', file);

      // 1. Upload
      const uploadRes = await API.post('/upload/pdf', fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      const { uploadedFileId, filePath } = uploadRes.data;

      // 2. Extract
      setStatus('extracting');
      const extractRes = await API.post('/extract', {
        uploadedFileId,
        filePath,
        ...formData,
        chapter: parseInt(formData.chapter) || 0
      });


      setExtractedQuestions(extractRes.data.questions);
      setStatus('done');
      fetchExistingQuestions();
    } catch (err) {
      alert("Error: " + (err.response?.data?.message || err.message));
      setStatus('idle');
    }
  };

  const handleVerify = async (id) => {
    try {
      await API.put(`/questions/${id}/verify`);
      setExtractedQuestions(prev => prev.map(q => q.id === id ? { ...q, verified: true } : q));
      setExistingQuestions(prev => prev.map(q => q.id === id ? { ...q, verified: true } : q));
    } catch (err) {
      alert("Verification failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this question?")) return;
    try {
      await API.delete(`/questions/${id}`);
      setExtractedQuestions(prev => prev.filter(q => q.id !== id));
      setExistingQuestions(prev => prev.filter(q => q.id !== id));
    } catch (err) {
      alert("Delete failed");
    }
  };

  const handleBulkVerify = async () => {
    const unverified = existingQuestions.filter(q => !q.verified);
    if (unverified.length === 0) return;
    if (!window.confirm(`Verify all ${unverified.length} questions?`)) return;

    try {
      await Promise.all(unverified.map(q => API.put(`/questions/${q.id}/verify`)));
      fetchExistingQuestions();
    } catch (err) {
      alert("Bulk verification encountered errors");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10 font-sans text-slate-800">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-slate-900">Content Management</h1>
            <p className="text-slate-500 font-medium">Upload PDFs and manage extracted questions.</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Admin Live Session</span>
          </div>
        </div>

        {/* Section 1: Upload Form */}
        <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 p-8 border border-slate-100 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-1 h-full bg-blue-600"></div>
          <h2 className="text-xl font-bold mb-8 flex items-center gap-3">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
            Upload & Extract Questions
          </h2>

          <form onSubmit={handleUpload} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-3">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 mb-2">PDF Document (Max 15MB)</label>
              <div className={`border-2 border-dashed rounded-3xl p-8 text-center transition-all ${file ? 'bg-blue-50 border-blue-400' : 'bg-slate-50 border-slate-200 hover:border-blue-300'}`}>
                <input 
                  type="file" 
                  accept=".pdf" 
                  onChange={(e) => setFile(e.target.files[0])}
                  className="hidden" 
                  id="pdf-input"
                />
                <label htmlFor="pdf-input" className="cursor-pointer">
                  {file ? (
                    <div className="flex flex-col items-center">
                      <p className="font-bold text-blue-600">{file.name}</p>
                      <p className="text-xs text-slate-400 mt-1">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center">
                      <p className="text-slate-500 font-bold">Drag PDF here or click to browse</p>
                      <p className="text-[10px] text-slate-400 mt-1 uppercase">Supports .pdf only</p>
                    </div>
                  )}
                </label>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Subject</label>
              <select 
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-3 outline-none focus:border-blue-500 font-bold"
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
              >
                <option value="">Select Subject</option>
                {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Class</label>
              <select 
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-3 outline-none focus:border-blue-500 font-bold"
                value={formData.className}
                onChange={(e) => setFormData({...formData, className: e.target.value})}
              >
                <option value="">Select Class</option>
                {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Board</label>
              <select 
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-3 outline-none focus:border-blue-500 font-bold"
                value={formData.board}
                onChange={(e) => setFormData({...formData, board: e.target.value})}
              >
                <option value="">Select Board</option>
                {BOARDS.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Chapter #</label>
              <input 
                type="number" 
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-3 outline-none focus:border-blue-500 font-bold"
                placeholder="e.g. 5"
                value={formData.chapter}
                onChange={(e) => setFormData({...formData, chapter: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Chapter Name</label>
              <input 
                type="text" 
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-3 outline-none focus:border-blue-500 font-bold"
                placeholder="e.g. Thermodynamics"
                value={formData.chapterName}
                onChange={(e) => setFormData({...formData, chapterName: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Type</label>
              <div className="flex bg-slate-50 p-1 rounded-2xl border-2 border-slate-100">
                <button 
                  type="button"
                  onClick={() => setFormData({...formData, isExercise: false})}
                  className={`flex-1 py-2 rounded-xl text-xs font-black transition-all ${!formData.isExercise ? 'bg-white shadow text-blue-600' : 'text-slate-400'}`}
                >
                  Theory
                </button>
                <button 
                  type="button"
                  onClick={() => setFormData({...formData, isExercise: true})}
                  className={`flex-1 py-2 rounded-xl text-xs font-black transition-all ${formData.isExercise ? 'bg-white shadow text-blue-600' : 'text-slate-400'}`}
                >
                  Exercise
                </button>
              </div>
            </div>

            <div className="md:col-span-3 pt-4">
              <button 
                type="submit"
                disabled={status !== 'idle' && status !== 'done'}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-2xl py-4 font-black shadow-lg shadow-blue-100 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {status === 'uploading' ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Uploading PDF...
                  </>
                ) : status === 'extracting' ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Gemini 1.5 Extracting...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                    Extract Questions
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Section 2: Extracted Review */}
        {extractedQuestions.length > 0 && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold flex items-center gap-3">
                <span className="bg-orange-100 text-orange-600 w-8 h-8 rounded-full flex items-center justify-center text-sm">AI</span>
                Review Extracted Questions ({extractedQuestions.length})
              </h2>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest italic">Check for translation errors</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {extractedQuestions.map(q => (
                <div key={q.id} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-4 hover:shadow-md transition-all">
                  <div className="flex justify-between items-start">
                    <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${q.type === 'MCQ' ? 'bg-blue-50 text-blue-600' : q.type === 'SHORT' ? 'bg-purple-50 text-purple-600' : 'bg-orange-50 text-orange-600'}`}>
                      {q.type}
                    </span>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleVerify(q.id)}
                        disabled={q.verified}
                        className={`p-2 rounded-xl transition-all ${q.verified ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-400 hover:bg-green-50 hover:text-green-600'}`}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path></svg>
                      </button>
                      <button 
                        onClick={() => handleDelete(q.id)}
                        className="p-2 bg-slate-100 text-slate-400 rounded-xl hover:bg-red-50 hover:text-red-600 transition-all"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <p className="font-bold text-slate-900 leading-snug">{q.text}</p>
                    {q.textUrdu && (
                      <p className="text-right text-lg font-serif text-slate-600 bg-slate-50 p-4 rounded-2xl leading-relaxed" dir="rtl">
                        {q.textUrdu}
                      </p>
                    )}
                  </div>

                  {q.type === 'MCQ' && q.options && (
                    <div className="grid grid-cols-1 gap-2 pt-2">
                      {q.options.map(opt => (
                        <div key={opt.id} className={`flex justify-between items-center px-4 py-3 rounded-xl border-2 transition-all ${opt.isCorrect ? 'border-green-500 bg-green-50' : 'border-slate-50 bg-slate-50/50'}`}>
                          <div className="flex flex-col">
                            <span className="text-xs font-bold text-slate-900">{opt.label}. {opt.text}</span>
                            <span className="text-xs text-slate-500 font-serif" dir="rtl">{opt.textUrdu}</span>
                          </div>
                          {opt.isCorrect && <div className="h-2 w-2 rounded-full bg-green-500"></div>}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Section 3: Question Bank Explorer */}
        <div className="space-y-8 pt-10 border-t border-slate-200">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <h2 className="text-2xl font-black tracking-tight">Question Bank Explorer</h2>
            <button 
              onClick={handleBulkVerify}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-lg shadow-green-100 transition-all flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              Bulk Verify All
            </button>
          </div>

          {/* Filter Bar */}
          <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100 grid grid-cols-2 md:grid-cols-6 gap-3">
            <select 
              className="bg-slate-50 rounded-xl px-3 py-2 text-xs font-bold outline-none border-2 border-transparent focus:border-blue-500"
              value={filters.subject}
              onChange={(e) => setFilters({...filters, subject: e.target.value})}
            >
              <option value="">All Subjects</option>
              {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>

            <select 
              className="bg-slate-50 rounded-xl px-3 py-2 text-xs font-bold outline-none border-2 border-transparent focus:border-blue-500"
              value={filters.className}
              onChange={(e) => setFilters({...filters, className: e.target.value})}
            >
              <option value="">All Classes</option>
              {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            <select 
              className="bg-slate-50 rounded-xl px-3 py-2 text-xs font-bold outline-none border-2 border-transparent focus:border-blue-500"
              value={filters.type}
              onChange={(e) => setFilters({...filters, type: e.target.value})}
            >
              <option value="">All Types</option>
              <option value="MCQ">MCQ</option>
              <option value="SHORT">SHORT</option>
              <option value="LONG">LONG</option>
            </select>

            <select 
              className="bg-slate-50 rounded-xl px-3 py-2 text-xs font-bold outline-none border-2 border-transparent focus:border-blue-500"
              value={filters.verified}
              onChange={(e) => setFilters({...filters, verified: e.target.value})}
            >
              <option value="">All Verification</option>
              <option value="true">Verified</option>
              <option value="false">Unverified</option>
            </select>

            <input 
              type="number" 
              placeholder="Chapter"
              className="bg-slate-50 rounded-xl px-3 py-2 text-xs font-bold outline-none border-2 border-transparent focus:border-blue-500"
              value={filters.chapter}
              onChange={(e) => setFilters({...filters, chapter: e.target.value})}
            />

            <button 
              onClick={() => setFilters({ subject: '', className: '', board: '', chapter: '', type: '', verified: '' })}
              className="bg-slate-100 text-slate-500 rounded-xl px-3 py-2 text-xs font-bold hover:bg-slate-200 transition-all"
            >
              Clear Filters
            </button>
          </div>

          {/* Question List */}
          {loadingQuestions ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-slate-400 font-bold text-sm">Loading Question Bank...</p>
            </div>
          ) : existingQuestions.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-[2.5rem] border border-dashed border-slate-200">
              <p className="text-slate-400 font-bold italic">No questions found matching these filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {existingQuestions.map(q => (
                <div key={q.id} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-4 relative group transition-all hover:border-blue-200">
                  <div className="flex justify-between items-start">
                    <div className="flex gap-2">
                      <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded-md text-[8px] font-black uppercase tracking-tighter">{q.subject}</span>
                      <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-md text-[8px] font-black uppercase tracking-tighter">CH {q.chapter}</span>
                    </div>
                    {q.verified ? (
                      <span className="bg-green-100 text-green-600 p-1.5 rounded-full">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                      </span>
                    ) : (
                      <button 
                        onClick={() => handleVerify(q.id)}
                        className="bg-slate-100 text-slate-400 hover:bg-green-600 hover:text-white p-1.5 rounded-full transition-all"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                      </button>
                    )}
                  </div>
                  <p className="font-bold text-slate-900 text-sm leading-tight">{q.text}</p>
                  <div className="opacity-0 group-hover:opacity-100 absolute bottom-4 right-4 transition-opacity">
                    <button 
                      onClick={() => handleDelete(q.id)}
                      className="bg-red-50 text-red-500 p-2 rounded-xl"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default UploadPage;
