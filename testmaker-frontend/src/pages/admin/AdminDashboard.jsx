import React, { useState, useEffect } from 'react';
import API from '../../api/axios';
import SourceManager from './SourceManager';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [users, setUsers] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'overview') {
        const res = await API.get('/admin/stats');
        setStats(res.data);
      } else if (activeTab === 'questions') {
        const res = await API.get('/questions/all?verified=false');
        setQuestions(res.data);
      } else if (activeTab === 'users') {
        const res = await API.get('/admin/users');
        setUsers(res.data);
      } else if (activeTab === 'subscriptions') {
        const res = await API.get('/subscriptions/admin/all');
        setSubscriptions(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyQuestion = async (id) => {
    await API.put(`/questions/${id}/verify`);
    setQuestions(questions.filter(q => q.id !== id));
  };

  const handleApproveSubscription = async (id) => {
    await API.put(`/subscriptions/admin/verify/${id}`, { status: 'CONFIRMED', isActive: true });
    fetchData();
  };

  const handleToggleUserStatus = async (id) => {
    await API.put(`/admin/users/${id}/toggle-status`);
    fetchData();
  };

  const renderOverview = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in duration-500">
      {[
        { label: 'Total Users', value: stats?.totalUsers, color: 'blue' },
        { label: 'Active Subs', value: stats?.activeSubs, color: 'green' },
        { label: 'Total Questions', value: stats?.totalQuestions, color: 'purple' },
        { label: 'Papers Today', value: stats?.papersToday, color: 'orange' }
      ].map((stat, i) => (
        <div key={i} className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-100 border border-gray-50">
          <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">{stat.label}</p>
          <p className={`text-4xl font-black text-${stat.color}-600 tracking-tight`}>{stat.value || 0}</p>
        </div>
      ))}
    </div>
  );

  const renderQuestions = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
        <h3 className="text-xl font-black text-gray-900 tracking-tight">Unverified Questions ({questions.length})</h3>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-black hover:bg-blue-700 transition-all">Bulk Verify</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {questions.map(q => (
          <div key={q.id} className="bg-white p-8 rounded-[2rem] shadow-xl shadow-gray-100 border border-gray-100">
            <div className="flex justify-between items-start mb-4">
              <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest">{q.type}</span>
              <div className="flex gap-2">
                <button onClick={() => handleVerifyQuestion(q.id)} className="bg-green-600 text-white px-4 py-2 rounded-xl text-xs font-black hover:bg-green-700">Verify</button>
                <button className="bg-red-50 text-red-600 px-4 py-2 rounded-xl text-xs font-black hover:bg-red-600 hover:text-white transition-all">Delete</button>
              </div>
            </div>
            <p className="text-lg font-bold text-gray-900 mb-4">{q.text}</p>
            {q.textUrdu && <p className="text-right text-gray-600 font-serif text-xl mb-4 bg-gray-50 p-4 rounded-xl">{q.textUrdu}</p>}
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{q.subject} - Class {q.className} - Chapter {q.chapter}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="bg-white rounded-3xl shadow-xl shadow-gray-100 border border-gray-100 overflow-hidden animate-in fade-in duration-500">
      <table className="w-full text-left">
        <thead className="bg-gray-50 border-b border-gray-100">
          <tr>
            <th className="px-8 py-5 text-xs font-black text-gray-400 uppercase tracking-widest">Institute</th>
            <th className="px-8 py-5 text-xs font-black text-gray-400 uppercase tracking-widest">Subscription</th>
            <th className="px-8 py-5 text-xs font-black text-gray-400 uppercase tracking-widest">Status</th>
            <th className="px-8 py-5 text-xs font-black text-gray-400 uppercase tracking-widest">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {users.map(user => (
            <tr key={user.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-8 py-6">
                <p className="font-black text-gray-900">{user.name}</p>
                <p className="text-xs font-bold text-gray-400">{user.email}</p>
              </td>
              <td className="px-8 py-6">
                {user.subscription ? (
                  <div>
                    <p className="text-sm font-bold text-blue-600">{user.subscription.planName}</p>
                    <p className="text-[10px] text-gray-400 font-black uppercase">Expires: {new Date(user.subscription.expiryDate).toLocaleDateString()}</p>
                  </div>
                ) : <span className="text-xs font-bold text-gray-400 italic">No Active Plan</span>}
              </td>
              <td className="px-8 py-6">
                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${user.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {user.isActive ? 'Active' : 'Deactivated'}
                </span>
              </td>
              <td className="px-8 py-6">
                <button 
                  onClick={() => handleToggleUserStatus(user.id)}
                  className={`text-xs font-black px-4 py-2 rounded-xl transition-all ${user.isActive ? 'text-red-600 hover:bg-red-50' : 'text-green-600 hover:bg-green-50'}`}
                >
                  {user.isActive ? 'Deactivate' : 'Activate'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderSubscriptions = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in duration-500">
      {subscriptions.filter(s => s.paymentStatus === 'PENDING').map(sub => (
        <div key={sub.id} className="bg-white rounded-3xl shadow-xl shadow-gray-100 border border-gray-100 overflow-hidden">
          <div className="p-8">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-black text-gray-900 tracking-tight">{sub.user.name}</h3>
                <p className="text-sm font-bold text-gray-400">{sub.planName} - Rs. {sub.amount}</p>
              </div>
              <button 
                onClick={() => handleApproveSubscription(sub.id)}
                className="bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-black hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all"
              >
                Approve
              </button>
            </div>
            <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Payment Proof</p>
              {sub.paymentProof ? (
                <img src={sub.paymentProof} alt="Proof" className="w-full h-48 object-cover rounded-xl cursor-pointer hover:opacity-90 transition-opacity" />
              ) : (
                <div className="w-full h-48 bg-gray-200 rounded-xl flex items-center justify-center text-xs font-bold text-gray-400 uppercase italic">No Proof Provided</div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gray-900 text-white pt-12 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-3xl font-black tracking-tight italic">Admin Control Center</h1>
              <p className="mt-2 text-gray-400 font-bold uppercase tracking-widest text-[10px]">TestMaker.pk Management System</p>
            </div>
            <div className="flex bg-gray-800 p-1.5 rounded-2xl border border-gray-700">
              {['overview', 'questions', 'users', 'subscriptions', 'sources'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
        {loading && activeTab !== 'sources' ? (
          <div className="flex justify-center py-24">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
          </div>
        ) : (
          <>
            {activeTab === 'overview' && renderOverview()}
            {activeTab === 'questions' && renderQuestions()}
            {activeTab === 'users' && renderUsers()}
            {activeTab === 'subscriptions' && renderSubscriptions()}
            {activeTab === 'sources' && <SourceManager />}
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
