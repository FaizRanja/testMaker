import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AutoGeneratePage = () => {
  const [formData, setFormData] = useState({
    title: '',
    subject: 'Physics',
    className: 'Class 9',
    board: 'Lahore',
    totalMarks: 75,
    mcqCount: 15,
    shortCount: 10,
    longCount: 3
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const sections = [
        { type: 'MCQ', count: parseInt(formData.mcqCount), marks: 1 },
        { type: 'SHORT', count: parseInt(formData.shortCount), marks: 2 },
        { type: 'LONG', count: parseInt(formData.longCount), marks: 5 }
      ];

      const res = await axios.post('http://localhost:5000/api/papers/auto', {
        ...formData,
        sections
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      alert('Paper generated successfully!');
      navigate(`/paper/${res.data.data.id}`);
    } catch (err) {
      alert('Failed to generate paper. Make sure you have enough questions in the database.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100">
        <h1 className="text-3xl font-black text-gray-900 mb-2">Auto Paper Generator</h1>
        <p className="text-gray-500 mb-8 font-medium">Select criteria and let our AI-powered engine do the rest.</p>

        <form onSubmit={handleGenerate} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Paper Title</label>
              <input
                type="text"
                required
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-medium"
                placeholder="e.g., Physics Half Book Test"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Subject</label>
              <select
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-medium"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              >
                {['Physics', 'Chemistry', 'Biology', 'Math', 'English', 'Urdu', 'Islamiat', 'Computer', 'Pak Studies', 'Tarjuma Tul Quran'].map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Class</label>
              <select
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-medium"
                value={formData.className}
                onChange={(e) => setFormData({ ...formData, className: e.target.value })}
              >
                {['Class 9', 'Class 10', 'Class 11', 'Class 12'].map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Board</label>
              <select
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-medium"
                value={formData.board}
                onChange={(e) => setFormData({ ...formData, board: e.target.value })}
              >
                {['Lahore', 'Faisalabad', 'Multan', 'Gujranwala', 'Sargodha', 'DG Khan', 'Bahawalpur', 'Federal'].map(b => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Total Marks</label>
              <input
                type="number"
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-medium"
                value={formData.totalMarks}
                onChange={(e) => setFormData({ ...formData, totalMarks: e.target.value })}
              />
            </div>
          </div>

          <div className="bg-blue-50 rounded-3xl p-8 mt-4">
            <h3 className="text-blue-900 font-black mb-6 flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M5 4a1 1 0 00-2 0v7.268a2 2 0 000 3.464V16a1 1 0 102 0v-1.268a2 2 0 000-3.464V4zM11 4a1 1 0 10-2 0v1.268a2 2 0 000 3.464V16a1 1 0 102 0V8.732a2 2 0 000-3.464V4zM16 3a1 1 0 011 1v7.268a2 2 0 010 3.464V16a1 1 0 11-2 0v-1.268a2 2 0 010-3.464V4a1 1 0 011-1z"></path></svg>
              Pattern Selection
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-xs font-black text-blue-700 mb-2">MCQs COUNT</label>
                <input
                  type="number"
                  className="w-full bg-white border-2 border-blue-100 rounded-xl px-4 py-3 focus:ring-4 focus:ring-blue-200 outline-none"
                  value={formData.mcqCount}
                  onChange={(e) => setFormData({ ...formData, mcqCount: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-xs font-black text-blue-700 mb-2">SHORT QUESTIONS</label>
                <input
                  type="number"
                  className="w-full bg-white border-2 border-blue-100 rounded-xl px-4 py-3 focus:ring-4 focus:ring-blue-200 outline-none"
                  value={formData.shortCount}
                  onChange={(e) => setFormData({ ...formData, shortCount: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-xs font-black text-blue-700 mb-2">LONG QUESTIONS</label>
                <input
                  type="number"
                  className="w-full bg-white border-2 border-blue-100 rounded-xl px-4 py-3 focus:ring-4 focus:ring-blue-200 outline-none"
                  value={formData.longCount}
                  onChange={(e) => setFormData({ ...formData, longCount: e.target.value })}
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white text-lg font-black py-5 rounded-2xl shadow-xl shadow-blue-200 hover:bg-blue-700 hover:-translate-y-1 active:translate-y-0 transition-all disabled:opacity-50 flex justify-center items-center gap-3"
          >
            {loading ? (
              <>
                <div className="animate-spin h-6 w-6 border-4 border-white border-t-transparent rounded-full"></div>
                Generating Paper...
              </>
            ) : (
              'Generate Complete Paper Now'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AutoGeneratePage;
