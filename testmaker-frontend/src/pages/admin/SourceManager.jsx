import React, { useState, useEffect } from 'react';
import API from '../../api/axios';
import { CLASSES, SUBJECTS, BOARDS } from '../../constants/eduData';

const SourceManager = () => {
  const [sources, setSources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    className: '',
    subject: '',
    board: '',
    chapter: '',
    chapterName: ''
  });
  const [file, setFile] = useState(null);

  useEffect(() => {
    fetchSources();
  }, []);

  const fetchSources = async () => {
    try {
      const res = await API.get('/admin/sources');
      setSources(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return alert('Select PDF first');
    
    setUploading(true);
    try {
      const fileData = new FormData();
      fileData.append('pdf', file);
      const uploadRes = await API.post('/upload/pdf', fileData);
      
      const sourceData = {
        ...formData,
        filename: uploadRes.data.filename,
        fileSize: uploadRes.data.size
      };
      await API.post('/admin/sources', sourceData);
      
      alert('Source uploaded successfully!');
      fetchSources();
      setFormData({ title: '', className: '', subject: '', board: '', chapter: '', chapterName: '' });
      setFile(null);
    } catch (err) {
      alert('Upload failed: ' + (err.response?.data?.message || 'Server error'));
    } finally {
      setUploading(false);
    }
  };

  const triggerExtraction = async (source) => {
    if (!window.confirm(`Extract questions from ${source.title}? This will use AI to read the PDF.`)) return;
    
    try {
      alert('AI Extraction started. This may take 30-60 seconds...');
      await API.post('/questions/extract', {
        filename: source.filename,
        subject: source.subject,
        className: source.className,
        board: source.board,
        chapter: source.chapter,
        chapterName: source.chapterName,
        sourceId: source.id
      });
      alert('Extraction complete! Questions are now in the unverified bank.');
      fetchSources();
    } catch (err) {
      alert('AI Extraction failed: ' + (err.response?.data?.message || 'AI processing error'));
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Professional Upload Form */}
      <div className="bg-white rounded-[2.5rem] p-10 shadow-2xl shadow-gray-200/50 border border-gray-100">
        <div className="flex items-center gap-4 mb-10">
          <div className="h-12 w-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-200">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
          </div>
          <div>
            <h3 className="text-2xl font-black text-gray-900 tracking-tight">Textbook Ingestion</h3>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Upload chapters for AI processing</p>
          </div>
        </div>

        <form onSubmit={handleUpload} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-2">
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3 ml-1">Chapter Title</label>
              <input 
                type="text" required
                className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 py-4 font-bold focus:border-blue-600 transition-all outline-none"
                placeholder="e.g. 9th Biology - Ch 01 - Intro"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
              />
            </div>
            
            <div className="lg:col-span-2">
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3 ml-1">PDF Document</label>
              <div className="relative">
                <input 
                  type="file" accept=".pdf" required
                  className="hidden"
                  id="pdf-upload"
                  onChange={(e) => setFile(e.target.files[0])}
                />
                <label 
                  htmlFor="pdf-upload"
                  className={`w-full flex items-center gap-4 bg-gray-50 border-2 border-dashed rounded-2xl px-6 py-4 cursor-pointer transition-all ${file ? 'border-green-400 bg-green-50' : 'border-gray-200 hover:border-blue-400'}`}
                >
                  <svg className={`w-5 h-5 ${file ? 'text-green-600' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                  <span className={`text-sm font-bold ${file ? 'text-green-700' : 'text-gray-400'}`}>
                    {file ? file.name : 'Click to select PDF file'}
                  </span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3 ml-1">Class</label>
              <select 
                required
                className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 py-4 font-bold focus:border-blue-600 transition-all outline-none"
                value={formData.className}
                onChange={(e) => setFormData({...formData, className: e.target.value})}
              >
                <option value="">Select Class</option>
                {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3 ml-1">Subject</label>
              <select 
                required
                className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 py-4 font-bold focus:border-blue-600 transition-all outline-none"
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
              >
                <option value="">Select Subject</option>
                {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3 ml-1">Board / Syllabus</label>
              <select 
                required
                className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 py-4 font-bold focus:border-blue-600 transition-all outline-none"
                value={formData.board}
                onChange={(e) => setFormData({...formData, board: e.target.value})}
              >
                <option value="">Select Board</option>
                {BOARDS.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3 ml-1">Chapter #</label>
              <input 
                type="number" required
                className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 py-4 font-bold focus:border-blue-600 transition-all outline-none"
                placeholder="e.g. 1"
                value={formData.chapter}
                onChange={(e) => setFormData({...formData, chapter: e.target.value})}
              />
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button 
              type="submit" 
              disabled={uploading}
              className="px-12 py-5 bg-blue-600 text-white rounded-2xl font-black shadow-2xl shadow-blue-200 hover:bg-blue-700 hover:-translate-y-1 transition-all active:scale-95 disabled:opacity-50 flex items-center gap-3"
            >
              {uploading ? (
                <>
                  <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                  Uploading Document...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                  Save & Process Source
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Sources List */}
      <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
        <h3 className="text-xl font-black text-gray-900 mb-8">Manage Sources</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left border-b border-gray-50">
                <th className="pb-4 text-xs font-black text-gray-400 uppercase tracking-widest">Source</th>
                <th className="pb-4 text-xs font-black text-gray-400 uppercase tracking-widest">Subject/Class</th>
                <th className="pb-4 text-xs font-black text-gray-400 uppercase tracking-widest">Questions</th>
                <th className="pb-4 text-xs font-black text-gray-400 uppercase tracking-widest text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {sources.map(s => (
                <tr key={s.id} className="border-b border-gray-50 last:border-0">
                  <td className="py-6">
                    <p className="font-black text-gray-900">{s.title}</p>
                    <p className="text-xs text-blue-600 font-bold">{s.filename}</p>
                  </td>
                  <td className="py-6">
                    <p className="text-sm font-bold text-gray-700">{s.subject} - {s.className}</p>
                    <p className="text-xs font-black text-gray-400">{s.board}</p>
                  </td>
                  <td className="py-6">
                    <span className="bg-gray-100 px-3 py-1 rounded-lg text-xs font-black">{s._count.questions} Extracted</span>
                  </td>
                  <td className="py-6 text-right">
                    <button 
                      onClick={() => triggerExtraction(s)}
                      className="bg-indigo-600 text-white px-6 py-2 rounded-xl text-xs font-black shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
                    >
                      AI Extract
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SourceManager;
