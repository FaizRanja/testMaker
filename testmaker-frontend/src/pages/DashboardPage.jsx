import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';

const DashboardPage = () => {
  const [user, setUser] = useState(null);
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [meRes, papersRes] = await Promise.all([
          API.get('/auth/me'),
          API.get('/papers/my-papers')
        ]);
        setUser(meRes.data);
        setPapers(papersRes.data);
      } catch (err) {
        console.error('Error fetching data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
    </div>
  );

  const sub = user?.subscription;
  const isSubActive = sub?.isActive && new Date(sub?.expiryDate) > new Date();

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <div className="bg-blue-600 text-white pb-24 pt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-black tracking-tight">Dashboard</h1>
          <p className="mt-2 text-blue-100 font-bold uppercase tracking-widest text-xs">Manage your school and exam papers</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* User & Subscription Info */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
              <div className="flex flex-col md:flex-row justify-between gap-8">
                <div>
                  <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Institution Info</h3>
                  <p className="text-2xl font-black text-gray-900">{user?.name}</p>
                  <p className="text-gray-500 font-bold">{user?.email}</p>
                </div>
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 flex-grow max-w-md">
                  <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Subscription Status</h3>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest bg-green-100 text-green-700`}>
                      {isSubActive ? 'Active' : 'Testing Mode (All Free)'}
                    </span>
                    <span className="text-xs font-bold text-gray-500">
                      Expires: {sub ? new Date(sub.expiryDate).toLocaleDateString() : 'N/A'}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-bold text-gray-700">Plan: <span className="text-blue-600">{sub?.planName || 'Free'}</span></p>
                    <p className="text-xs font-bold text-gray-400">Allowed: {sub?.allowedClasses?.join(', ') || 'None'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Papers */}
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-black text-gray-900 tracking-tight">Recent Papers</h3>
                <Link to="/questions" className="text-sm font-bold text-blue-600 hover:underline">View Bank</Link>
              </div>

              {papers.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                  <p className="text-gray-400 font-bold">No papers generated yet.</p>
                  <Link to="/generate" className="mt-4 inline-block text-blue-600 font-black">Generate your first paper &rarr;</Link>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-gray-100">
                        <th className="pb-4 text-xs font-black text-gray-400 uppercase tracking-widest">Title</th>
                        <th className="pb-4 text-xs font-black text-gray-400 uppercase tracking-widest">Details</th>
                        <th className="pb-4 text-xs font-black text-gray-400 uppercase tracking-widest">Marks</th>
                        <th className="pb-4 text-xs font-black text-gray-400 uppercase tracking-widest">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {papers.map((paper) => (
                        <tr key={paper.id} className="group">
                          <td className="py-5">
                            <p className="font-black text-gray-900 group-hover:text-blue-600 transition-colors">{paper.title}</p>
                            <p className="text-xs font-bold text-gray-400">{new Date(paper.createdAt).toLocaleDateString()}</p>
                          </td>
                          <td className="py-5">
                            <p className="text-sm font-bold text-gray-700">{paper.className} - {paper.subject}</p>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{paper.board}</p>
                          </td>
                          <td className="py-5">
                            <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-xs font-black tracking-widest">{paper.totalMarks}M</span>
                          </td>
                          <td className="py-5">
                            <Link to={`/paper/${paper.id}`} className="text-blue-600 font-black text-sm hover:bg-blue-50 px-4 py-2 rounded-xl transition-all">View & Print</Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Side Actions */}
          <div className="space-y-6">
            <Link to="/generate" className="block bg-blue-600 text-white p-8 rounded-3xl shadow-xl shadow-blue-100 hover:-translate-y-1 transition-all group">
              <div className="h-12 w-12 bg-white/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m0 0h-6"></path></svg>
              </div>
              <h3 className="text-xl font-black tracking-tight">Generate Paper</h3>
              <p className="text-blue-100 text-sm mt-2 font-bold leading-snug">Create a new exam paper automatically or manually in minutes.</p>
            </Link>

            <Link to="/questions" className="block bg-white text-gray-900 p-8 rounded-3xl shadow-xl border border-gray-100 hover:-translate-y-1 transition-all group">
              <div className="h-12 w-12 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform text-blue-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
              </div>
              <h3 className="text-xl font-black tracking-tight">View Questions</h3>
              <p className="text-gray-400 text-sm mt-2 font-bold leading-snug">Browse through our vast library of verified exam questions.</p>
            </Link>

            <button className="w-full text-left bg-gradient-to-br from-indigo-600 to-purple-700 text-white p-8 rounded-3xl shadow-xl shadow-indigo-100 hover:-translate-y-1 transition-all group">
              <div className="h-12 w-12 bg-white/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              </div>
              <h3 className="text-xl font-black tracking-tight">Online Test</h3>
              <p className="text-indigo-100 text-sm mt-2 font-bold leading-snug">Start an interactive MCQ test for students and get instant scores.</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
