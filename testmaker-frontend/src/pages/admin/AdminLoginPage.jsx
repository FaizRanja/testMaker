import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';

const AdminLoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await API.post('/auth/admin/login', formData);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'Admin login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="h-16 w-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/20">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
            </svg>
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-black text-white tracking-tight italic">Admin Portal</h2>
        <p className="mt-2 text-center text-xs text-gray-500 font-bold uppercase tracking-[0.3em]">Authorized Personnel Only</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-gray-900 py-10 px-8 shadow-2xl rounded-[2.5rem] border border-gray-800 mx-4 sm:mx-0">
          {error && (
            <div className="mb-6 bg-red-950/30 border border-red-900/50 text-red-400 px-6 py-4 rounded-2xl text-sm font-bold animate-shake">
              {error}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 ml-1">Admin Email</label>
              <input
                type="email"
                required
                className="w-full bg-gray-800 border-2 border-gray-700 rounded-2xl px-6 py-4 text-white font-bold outline-none focus:border-blue-600 transition-all"
                placeholder="admin@testmaker.pk"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 ml-1">Secure Password</label>
              <input
                type="password"
                required
                className="w-full bg-gray-800 border-2 border-gray-700 rounded-2xl px-6 py-4 text-white font-bold outline-none focus:border-blue-600 transition-all"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-4 px-4 border border-transparent rounded-2xl shadow-xl shadow-blue-900/20 text-sm font-black text-white bg-blue-600 hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-50"
              >
                {loading ? 'Authenticating...' : 'Access Terminal'}
              </button>
            </div>
          </form>
        </div>
        
        <div className="mt-8 text-center">
          <button onClick={() => navigate('/login')} className="text-sm font-bold text-gray-600 hover:text-gray-400 transition-colors">
            Return to Public Site
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;
