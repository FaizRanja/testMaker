import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { toast } from 'react-hot-toast';

const CLASSES = ["PG", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];
const BOARDS = ["LAHORE", "FAISALABAD", "MULTAN", "GUJRANWALA", "SARGODHA", "DGKHAN", "BAHAWALPUR", "FEDERAL"];

const GeneratePaperPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [fetchingChapters, setFetchingChapters] = useState(false);
  const [chapters, setChapters] = useState([]);
  const [availableQuestions, setAvailableQuestions] = useState([]);
  const [selectedQuestionIds, setSelectedQuestionIds] = useState([]);
  const [fetchingPool, setFetchingPool] = useState(false);

  const [formData, setFormData] = useState({
    className: '9',
    subject: 'Physics',
    board: 'LAHORE',
    selectedChapters: [],
    difficulty: 'MEDIUM',
    languageMode: 'BOTH',
    paperType: 'AUTO',
    totalMarks: 75,
    timeAllowed: 120,
    mcqCount: 15,
    shortTotal: 9,
    shortAttempt: 6,
    shortMarks: 4,
    longTotal: 5,
    longAttempt: 3,
    longMarks: 8
  });

  // Auto-adjust distribution based on total marks
  const adjustDistribution = (marks) => {
    if (marks === 50) {
      setFormData(prev => ({ ...prev, totalMarks: 50, mcqCount: 10, shortTotal: 8, shortAttempt: 5, shortMarks: 4, longTotal: 3, longAttempt: 2, longMarks: 8 }));
    } else if (marks === 75) {
      setFormData(prev => ({ ...prev, totalMarks: 75, mcqCount: 15, shortTotal: 12, shortAttempt: 9, shortMarks: 4, longTotal: 4, longAttempt: 3, longMarks: 8 }));
    } else if (marks === 100) {
      setFormData(prev => ({ ...prev, totalMarks: 100, mcqCount: 20, shortTotal: 15, shortAttempt: 10, shortMarks: 5, longTotal: 5, longAttempt: 3, longMarks: 10 }));
    } else {
      setFormData(prev => ({ ...prev, totalMarks: marks }));
    }
  };

  const subjectsByClass = {
    "1": ["Urdu", "English", "Mathematics", "Islamiat", "General Knowledge"],
    "2": ["Urdu", "English", "Mathematics", "Islamiat", "General Knowledge"],
    "3": ["Urdu", "English", "Mathematics", "Islamiat", "General Knowledge"],
    "4": ["Urdu", "English", "Mathematics", "Islamiat", "General Knowledge"],
    "5": ["Urdu", "English", "Mathematics", "Islamiat", "General Knowledge"],
    "6": ["Urdu", "English", "Mathematics", "Science", "Islamiat", "Social Studies"],
    "7": ["Urdu", "English", "Mathematics", "Science", "Islamiat", "Social Studies"],
    "8": ["Urdu", "English", "Mathematics", "Science", "Islamiat", "Social Studies"],
    "9": ["Physics", "Chemistry", "Biology", "Mathematics", "English", "Urdu", "Islamiat", "Computer Science", "Pakistan Studies", "Tarjuma Tul Quran"],
    "10": ["Physics", "Chemistry", "Biology", "Mathematics", "English", "Urdu", "Islamiat", "Computer Science", "Pakistan Studies", "Tarjuma Tul Quran"],
    "11": ["Physics", "Chemistry", "Biology", "Mathematics", "English", "Urdu", "Islamiat", "Computer Science", "Economics", "Statistics"],
    "12": ["Physics", "Chemistry", "Biology", "Mathematics", "English", "Urdu", "Islamiat", "Computer Science", "Economics", "Statistics"],
  };

  const getSubjects = () => subjectsByClass[formData.className] || ["General Knowledge"];

  const fetchChapters = async () => {
    setFetchingChapters(true);
    try {
      const res = await API.get(`/papers/chapters`, {
        params: {
          subject: formData.subject,
          className: formData.className,
          board: formData.board,
          difficulty: formData.difficulty
        }
      });
      setChapters(res.data);
    } catch (err) {
      toast.error("Failed to load chapters");
    } finally {
      setFetchingChapters(false);
    }
  };

  const fetchQuestionPool = async () => {
    setFetchingPool(true);
    try {
      const res = await API.get(`/papers/pool`, {
        params: {
          subject: formData.subject,
          className: formData.className,
          board: formData.board,
          chapters: formData.selectedChapters.join(',')
        }
      });
      setAvailableQuestions(res.data);
    } catch (err) {
      toast.error("Failed to load questions pool");
    } finally {
      setFetchingPool(false);
    }
  };

  useEffect(() => {
    if ((step === 4 || step === 8) && formData.subject && formData.className) {
      fetchChapters();
    }
    if (step === 9 && formData.paperType === 'MANUAL') {
      fetchQuestionPool();
    }
  }, [step, formData.difficulty]);

  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);

  const calculatedTotal = (parseInt(formData.mcqCount) * 1) + 
                         (parseInt(formData.shortAttempt) * parseInt(formData.shortMarks)) + 
                         (parseInt(formData.longAttempt) * parseInt(formData.longMarks));

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await API.post('/papers/generate', {
        ...formData,
        chapters: formData.selectedChapters.length === chapters.length ? 'all' : formData.selectedChapters,
        selectedQuestionIds: formData.paperType === 'MANUAL' ? selectedQuestionIds : []
      });
      toast.success("Paper generated successfully!");
      navigate(`/paper/preview/${res.data.paper.id}`, { state: { paperText: res.data.paperText } });
    } catch (err) {
      toast.error(err.response?.data?.message || "Generation failed");
    } finally {
      setLoading(false);
    }
  };

  // Helper to get total available for selected chapters
  const getAvail = (type) => {
    return formData.selectedChapters.reduce((acc, chapId) => {
      const chap = chapters.find(c => c.chapter === chapId);
      if (!chap) return acc;
      if (type === 'MCQ') return acc + chap.mcqCount;
      if (type === 'SHORT') return acc + chap.shortCount;
      if (type === 'LONG') return acc + chap.longCount;
      return acc;
    }, 0);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto animate-in fade-in duration-700">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Create New Paper</h1>
          <div className="flex justify-center gap-2 mb-4">
             {[...Array(10)].map((_, i) => (
               <div key={i} className={`h-1.5 w-8 rounded-full transition-all duration-500 ${step > i ? 'bg-indigo-600 shadow-[0_0_10px_rgba(79,70,229,0.4)]' : 'bg-slate-200'}`} />
             ))}
          </div>
          <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Step {step} of 10 • {formData.subject || 'Selecting...'}</p>
        </div>

        <div className="bg-white shadow-[0_20px_50px_rgba(0,0,0,0.05)] rounded-3xl p-8 sm:p-12 border border-slate-100 relative overflow-hidden transition-all duration-500">
          {/* STEP 1: CLASS */}
          {step === 1 && (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
              <div>
                <h2 className="text-2xl font-black text-slate-800 mb-1">Select Class</h2>
                <p className="text-slate-500 text-sm">Choose the grade level for the exam paper.</p>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                {CLASSES.map(c => (
                  <button
                    key={c}
                    onClick={() => { setFormData({...formData, className: c}); handleNext(); }}
                    className={`py-6 rounded-2xl font-bold transition-all border-2 ${formData.className === c ? 'bg-indigo-600 text-white border-indigo-600 shadow-xl shadow-indigo-100' : 'bg-white text-slate-600 border-slate-50 hover:border-indigo-200 hover:bg-slate-50'}`}
                  >
                    Class {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: SUBJECT */}
          {step === 2 && (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
              <div>
                <h2 className="text-2xl font-black text-slate-800 mb-1">Select Subject</h2>
                <p className="text-slate-500 text-sm">Choose the subject for the Class {formData.className} exam.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {getSubjects().map(s => (
                  <button
                    key={s}
                    onClick={() => { setFormData({...formData, subject: s}); handleNext(); }}
                    className={`py-5 px-8 text-left rounded-2xl font-bold transition-all border-2 flex justify-between items-center ${formData.subject === s ? 'bg-indigo-600 text-white border-indigo-600 shadow-xl shadow-indigo-100' : 'bg-white text-slate-600 border-slate-50 hover:border-indigo-200 hover:bg-slate-50'}`}
                  >
                    {s}
                    <span className="opacity-40 text-xs">→</span>
                  </button>
                ))}
              </div>
              <button onClick={handleBack} className="text-slate-400 font-bold hover:text-slate-600 text-sm transition-colors">← Go Back</button>
            </div>
          )}

          {/* STEP 3: BOARD */}
          {step === 3 && (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
              <div>
                <h2 className="text-2xl font-black text-slate-800 mb-1">Select Board</h2>
                <p className="text-slate-500 text-sm">Target the exam style for a specific educational board.</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {BOARDS.map(b => (
                  <button
                    key={b}
                    onClick={() => { setFormData({...formData, board: b}); handleNext(); }}
                    className={`py-5 rounded-2xl font-bold transition-all border-2 ${formData.board === b ? 'bg-indigo-600 text-white border-indigo-600 shadow-xl shadow-indigo-100' : 'bg-white text-slate-600 border-slate-50 hover:border-indigo-200 hover:bg-slate-50'}`}
                  >
                    {b}
                  </button>
                ))}
              </div>
              <button onClick={handleBack} className="text-slate-400 font-bold hover:text-slate-600 text-sm transition-colors">← Go Back</button>
            </div>
          )}

          {/* STEP 4: CHAPTERS */}
          {step === 4 && (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
              <div className="flex justify-between items-end">
                <div>
                  <h2 className="text-2xl font-black text-slate-800 mb-1">Select Chapters</h2>
                  <p className="text-slate-500 text-sm">Choose which chapters to include in the syllabus.</p>
                </div>
                <div className="text-right">
                  <button 
                    onClick={() => setFormData({...formData, selectedChapters: chapters.map(c => c.chapter)})}
                    className="text-[10px] text-indigo-600 font-black uppercase tracking-widest hover:underline"
                  >
                    Select All Chapters
                  </button>
                </div>
              </div>

              {fetchingChapters ? (
                <div className="py-20 text-center flex flex-col items-center">
                  <div className="animate-spin w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full mb-4"></div>
                  <p className="text-slate-400 font-bold text-sm">Syncing with Question Bank...</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                  {chapters.map(c => (
                    <label key={c.chapter} className={`group flex items-center p-5 border-2 rounded-2xl cursor-pointer transition-all ${formData.selectedChapters.includes(c.chapter) ? 'border-indigo-600 bg-indigo-50/50' : 'border-slate-50 hover:border-slate-200'}`}>
                      <input 
                        type="checkbox" 
                        className="hidden"
                        checked={formData.selectedChapters.includes(c.chapter)}
                        onChange={() => {
                          const newChaps = formData.selectedChapters.includes(c.chapter)
                            ? formData.selectedChapters.filter(id => id !== c.chapter)
                            : [...formData.selectedChapters, c.chapter];
                          setFormData({...formData, selectedChapters: newChaps});
                        }}
                      />
                      <div className="flex-1">
                        <p className={`font-bold transition-colors ${formData.selectedChapters.includes(c.chapter) ? 'text-indigo-900' : 'text-slate-700'}`}>{c.chapterName}</p>
                        <div className="flex gap-3 mt-1">
                          <span className="text-[10px] text-slate-400 font-bold uppercase">MCQ: {c.mcqCount}</span>
                          <span className="text-[10px] text-slate-400 font-bold uppercase">Short: {c.shortCount}</span>
                          <span className="text-[10px] text-slate-400 font-bold uppercase">Long: {c.longCount}</span>
                        </div>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${formData.selectedChapters.includes(c.chapter) ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-200'}`}>
                        {formData.selectedChapters.includes(c.chapter) && <span className="text-[10px]">✓</span>}
                      </div>
                    </label>
                  ))}
                </div>
              )}
              <div className="flex justify-between pt-4">
                <button onClick={handleBack} className="text-slate-400 font-bold hover:text-slate-600 text-sm transition-colors">Back</button>
                <button onClick={handleNext} disabled={formData.selectedChapters.length === 0} className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-bold shadow-xl hover:bg-slate-800 disabled:opacity-20 transition-all">Continue</button>
              </div>
            </div>
          )}

          {/* STEP 5: DIFFICULTY */}
          {step === 5 && (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
              <div>
                <h2 className="text-2xl font-black text-slate-800 mb-1">Select Difficulty</h2>
                <p className="text-slate-500 text-sm">Balance the exam complexity for your students.</p>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {[
                  { id: 'EASY', label: 'Basic (EASY)', desc: 'Knowledge based questions for foundation testing.', color: 'bg-green-500' },
                  { id: 'MEDIUM', label: 'Standard (MEDIUM)', desc: 'Standard board level distribution.', color: 'bg-amber-500' },
                  { id: 'HARD', label: 'Challenging (HARD)', desc: 'Advanced analytical questions.', color: 'bg-rose-500' }
                ].map(d => (
                  <button
                    key={d.id}
                    onClick={() => { setFormData({...formData, difficulty: d.id}); handleNext(); }}
                    className={`p-6 text-left rounded-2xl border-2 transition-all flex items-center gap-6 ${formData.difficulty === d.id ? 'border-indigo-600 bg-indigo-50/30' : 'border-slate-50 hover:border-indigo-200'}`}
                  >
                    <div className={`w-3 h-12 rounded-full ${d.color}`} />
                    <div>
                      <p className="text-lg font-black text-slate-800 uppercase tracking-tight">{d.label}</p>
                      <p className="text-xs text-slate-500">{d.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
              <button onClick={handleBack} className="text-slate-400 font-bold hover:text-slate-600 text-sm transition-colors">← Go Back</button>
            </div>
          )}

          {/* STEP 6: LANGUAGE */}
          {step === 6 && (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
              <div>
                <h2 className="text-2xl font-black text-slate-800 mb-1">Select Language</h2>
                <p className="text-slate-500 text-sm">Choose the printing language for the paper.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { id: 'URDU', label: 'اردو', sub: 'Urdu Only', icon: '🇵🇰' },
                  { id: 'ENGLISH', label: 'English', sub: 'English Only', icon: '🇬🇧' },
                  { id: 'BOTH', label: 'Bilingual', sub: 'Both Languages', icon: '🌍' }
                ].map(l => (
                  <button
                    key={l.id}
                    onClick={() => { setFormData({...formData, languageMode: l.id}); handleNext(); }}
                    className={`flex flex-col items-center justify-center p-10 rounded-2xl border-2 transition-all ${formData.languageMode === l.id ? 'border-indigo-600 bg-indigo-50/50 shadow-xl shadow-indigo-50' : 'border-slate-50 hover:border-indigo-200'}`}
                  >
                    <span className="text-4xl mb-4 grayscale-[0.5] group-hover:grayscale-0">{l.icon}</span>
                    <span className="font-black text-slate-800 text-xl">{l.label}</span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase mt-1">{l.sub}</span>
                  </button>
                ))}
              </div>
              <button onClick={handleBack} className="text-slate-400 font-bold hover:text-slate-600 text-sm transition-colors">← Go Back</button>
            </div>
          )}

          {/* STEP 7: SELECTION MODE */}
          {step === 7 && (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
              <div>
                <h2 className="text-2xl font-black text-slate-800 mb-1">Selection Mode</h2>
                <p className="text-slate-500 text-sm">Choose how you want to select the questions.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { id: 'AUTO', label: 'Instant Auto (AI)', icon: '⚡', desc: 'AI auto-selects best board-standard questions.' },
                  { id: 'MANUAL', label: 'Manual Picker', icon: '✍️', desc: 'Browse and hand-pick specific questions.' }
                ].map(m => (
                  <button
                    key={m.id}
                    onClick={() => { setFormData({...formData, paperType: m.id}); handleNext(); }}
                    className={`group flex flex-col items-center justify-center p-10 rounded-3xl border-2 text-center transition-all ${formData.paperType === m.id ? 'border-indigo-600 bg-indigo-50 shadow-2xl shadow-indigo-50' : 'border-slate-50 hover:border-indigo-200 hover:bg-slate-50'}`}
                  >
                    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform">{m.icon}</div>
                    <span className="font-black text-slate-800 text-xl tracking-tight">{m.label}</span>
                    <p className="text-xs text-slate-500 mt-2 max-w-[180px] leading-relaxed">{m.desc}</p>
                  </button>
                ))}
              </div>
              <button onClick={handleBack} className="text-slate-400 font-bold hover:text-slate-600 text-sm transition-colors">← Go Back</button>
            </div>
          )}

          {/* STEP 8: SETTINGS */}
          {step === 8 && (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
              <div>
                <h2 className="text-2xl font-black text-slate-800 mb-1">Paper Settings</h2>
                <p className="text-slate-500 text-sm">Define the marks distribution and time limits.</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Total Marks</label>
                    <div className="grid grid-cols-3 gap-3 mb-3">
                      {[50, 75, 100].map(m => (
                        <button key={m} onClick={() => adjustDistribution(m)} className={`py-3 rounded-xl font-bold border-2 transition-all ${formData.totalMarks === m ? 'bg-slate-900 text-white border-slate-900 shadow-lg' : 'bg-white border-slate-50 text-slate-600 hover:border-slate-200'}`}>{m}</button>
                      ))}
                    </div>
                    <div className="relative">
                      <input 
                        type="number" 
                        placeholder="Or Enter Custom Marks"
                        className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold focus:ring-2 focus:ring-indigo-600 outline-none transition-all"
                        value={formData.totalMarks}
                        onChange={e => adjustDistribution(parseInt(e.target.value) || 0)}
                      />
                      <span className="absolute right-4 top-4 text-slate-300 font-bold text-sm">Marks</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Duration</label>
                    <div className="grid grid-cols-3 gap-3 mb-3">
                      {[90, 120, 180].map(t => (
                        <button key={t} onClick={() => setFormData({...formData, timeAllowed: t})} className={`py-3 rounded-xl font-bold border-2 transition-all ${formData.timeAllowed === t ? 'bg-slate-900 text-white border-slate-900 shadow-lg' : 'bg-white border-slate-50 text-slate-600 hover:border-slate-200'}`}>{t}m</button>
                      ))}
                    </div>
                    <div className="relative">
                      <input 
                        type="number" 
                        placeholder="Or Enter Custom Minutes"
                        className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold focus:ring-2 focus:ring-indigo-600 outline-none transition-all"
                        value={formData.timeAllowed}
                        onChange={e => setFormData({...formData, timeAllowed: parseInt(e.target.value) || 0})}
                      />
                      <span className="absolute right-4 top-4 text-slate-300 font-bold text-sm">Mins</span>
                    </div>
                  </div>
                </div>

                {/* ADVANCED COUNTS - Only show full details if MANUAL or customized */}
                <div className={`p-6 rounded-3xl border-2 transition-all ${formData.paperType === 'AUTO' ? 'bg-slate-50 border-slate-50 opacity-60' : 'bg-indigo-50/20 border-indigo-100 shadow-inner'}`}>
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-xs font-black text-slate-500 uppercase tracking-widest">Question Mix</span>
                    {formData.paperType === 'AUTO' && <span className="text-[10px] bg-slate-200 px-2 py-0.5 rounded text-slate-600 font-bold">AUTO PRESETS</span>}
                  </div>
                  
                  <div className="space-y-6">
                    <div className="grid grid-cols-3 items-center gap-4">
                      <div>
                        <span className="text-xs font-bold text-slate-700 block">MCQs</span>
                        <span className={`text-[10px] font-black ${getAvail('MCQ') < formData.mcqCount ? 'text-rose-500' : 'text-emerald-500'}`}>Pool: {getAvail('MCQ')}</span>
                      </div>
                      <div className="col-span-2 flex items-center gap-2">
                         <input type="number" className="w-full p-2 bg-white border border-slate-100 rounded-lg text-center font-bold" value={formData.mcqCount} onChange={e => setFormData({...formData, mcqCount: parseInt(e.target.value) || 0})} />
                         <span className="text-xs text-slate-400">×1m</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 items-center gap-4">
                      <div>
                        <span className="text-xs font-bold text-slate-700 block">Short</span>
                        <span className={`text-[10px] font-black ${getAvail('SHORT') < formData.shortTotal ? 'text-rose-500' : 'text-emerald-500'}`}>Pool: {getAvail('SHORT')}</span>
                      </div>
                      <div className="col-span-2 flex items-center gap-2">
                        <input type="number" className="w-14 p-2 bg-white border border-slate-100 rounded-lg text-center" value={formData.shortTotal} onChange={e => setFormData({...formData, shortTotal: parseInt(e.target.value) || 0})} />
                        <span className="text-slate-300">/</span>
                        <input type="number" className="w-14 p-2 bg-white border border-slate-100 rounded-lg text-center font-bold" value={formData.shortAttempt} onChange={e => setFormData({...formData, shortAttempt: parseInt(e.target.value) || 0})} />
                        <span className="text-xs text-slate-400 ml-1">×{formData.shortMarks}m</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 items-center gap-4">
                      <div>
                        <span className="text-xs font-bold text-slate-700 block">Long</span>
                        <span className={`text-[10px] font-black ${getAvail('LONG') < formData.longTotal ? 'text-rose-500' : 'text-emerald-500'}`}>Pool: {getAvail('LONG')}</span>
                      </div>
                      <div className="col-span-2 flex items-center gap-2">
                        <input type="number" className="w-14 p-2 bg-white border border-slate-100 rounded-lg text-center" value={formData.longTotal} onChange={e => setFormData({...formData, longTotal: parseInt(e.target.value) || 0})} />
                        <span className="text-slate-300">/</span>
                        <input type="number" className="w-14 p-2 bg-white border border-slate-100 rounded-lg text-center font-bold" value={formData.longAttempt} onChange={e => setFormData({...formData, longAttempt: parseInt(e.target.value) || 0})} />
                        <span className="text-xs text-slate-400 ml-1">×{formData.longMarks}m</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`p-6 rounded-3xl text-center font-black transition-all ${calculatedTotal === formData.totalMarks ? 'bg-emerald-50 text-emerald-600 border border-emerald-100 shadow-xl shadow-emerald-50' : 'bg-rose-50 text-rose-600 border border-rose-100 shadow-xl shadow-rose-50'}`}>
                {calculatedTotal === formData.totalMarks 
                  ? `VERIFIED: Distribution matches your ${formData.totalMarks} Marks target! ✓` 
                  : `MISMATCH: System sum (${calculatedTotal}) ≠ Target (${formData.totalMarks})`}
              </div>

              <div className="flex justify-between items-center pt-4">
                <button onClick={handleBack} className="text-slate-400 font-bold hover:text-slate-600 text-sm transition-colors">Back</button>
                <button 
                  onClick={() => formData.paperType === 'MANUAL' ? setStep(9) : setStep(10)} 
                  className="bg-indigo-600 text-white px-12 py-5 rounded-3xl font-black shadow-2xl shadow-indigo-200 hover:scale-[1.03] transition-all"
                >
                  {formData.paperType === 'MANUAL' ? 'Choose Questions' : 'Final Review'}
                </button>
              </div>
            </div>
          )}

          {/* STEP 9: MANUAL PICKER */}
          {step === 9 && (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-black text-slate-800 mb-1">Pick Questions</h2>
                  <p className="text-slate-500 text-sm">Select exactly the questions you want in the paper.</p>
                </div>
                <div className="text-right bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Selection Progress</p>
                  <p className="text-[10px] font-bold text-indigo-900 mt-1">
                    MCQ: {selectedQuestionIds.filter(id => availableQuestions.find(q => q.id === id)?.type === 'MCQ').length}/{formData.mcqCount} | 
                    Short: {selectedQuestionIds.filter(id => availableQuestions.find(q => q.id === id)?.type === 'SHORT').length}/{formData.shortTotal} | 
                    Long: {selectedQuestionIds.filter(id => availableQuestions.find(q => q.id === id)?.type === 'LONG').length}/{formData.longTotal}
                  </p>
                </div>
              </div>

              {fetchingPool ? (
                <div className="py-24 text-center">
                  <div className="animate-spin w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full mx-auto mb-6"></div>
                  <p className="text-slate-500 font-black tracking-tight text-lg">Fetching Question Pool...</p>
                </div>
              ) : (
                <div className="space-y-12 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                  {['MCQ', 'SHORT', 'LONG'].map(type => (
                    <div key={type} className="space-y-4">
                      <div className="flex items-center gap-4">
                        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1 rounded-full border border-slate-100">{type} SELECTION</h3>
                        <div className="h-px flex-1 bg-slate-100" />
                      </div>
                      <div className="space-y-4">
                        {availableQuestions.filter(q => q.type === type).map(q => (
                          <label key={q.id} className={`block p-6 border-2 rounded-3xl cursor-pointer transition-all ${selectedQuestionIds.includes(q.id) ? 'border-indigo-600 bg-indigo-50/50 shadow-xl shadow-indigo-50' : 'border-slate-50 hover:border-slate-200'}`}>
                            <div className="flex gap-6">
                              <div className={`w-6 h-6 mt-1 shrink-0 rounded-full border-2 flex items-center justify-center transition-all ${selectedQuestionIds.includes(q.id) ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-200'}`}>
                                {selectedQuestionIds.includes(q.id) && <span className="text-[10px]">✓</span>}
                              </div>
                              <div className="flex-1">
                                <p className="font-bold text-slate-900 mb-2 leading-relaxed text-lg text-right" style={{ direction: 'rtl' }}>{q.textUrdu}</p>
                                <p className="text-sm text-slate-500 leading-relaxed italic">{q.textEnglish}</p>
                                <div className="flex gap-3 mt-4">
                                  <span className="text-[9px] font-black uppercase px-2.5 py-1 bg-slate-100 rounded-lg text-slate-500 border border-slate-200">Chapter {q.chapter}</span>
                                  <span className={`text-[9px] font-black uppercase px-2.5 py-1 rounded-lg border ${q.difficulty === 'EASY' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : q.difficulty === 'MEDIUM' ? 'bg-amber-50 text-amber-600 border-amber-100' : 'bg-rose-50 text-rose-600 border-rose-100'}`}>{q.difficulty}</span>
                                </div>
                              </div>
                            </div>
                            <input type="checkbox" className="hidden" checked={selectedQuestionIds.includes(q.id)} onChange={() => {
                              const newSelection = selectedQuestionIds.includes(q.id) ? selectedQuestionIds.filter(id => id !== q.id) : [...selectedQuestionIds, q.id];
                              setSelectedQuestionIds(newSelection);
                            }} />
                          </label>
                        ))}
                        {availableQuestions.filter(q => q.type === type).length === 0 && (
                          <div className="py-8 text-center bg-slate-50 rounded-2xl border border-slate-100">
                             <p className="text-slate-400 font-bold italic text-sm">No {type} questions found in selected chapters for this difficulty.</p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex justify-between items-center pt-8 border-t border-slate-100">
                <button onClick={handleBack} className="text-slate-400 font-bold hover:text-slate-600 text-sm transition-colors">Back</button>
                <button onClick={handleNext} className="bg-indigo-600 text-white px-12 py-5 rounded-3xl font-black shadow-2xl shadow-indigo-100 hover:scale-[1.03] transition-all">Preview Summary</button>
              </div>
            </div>
          )}

          {/* STEP 10: GENERATE */}
          {step === 10 && (
            <div className="space-y-10 animate-in zoom-in-95 duration-500">
              <div className="text-center">
                <div className="w-24 h-24 bg-emerald-50 text-emerald-600 rounded-[2rem] flex items-center justify-center mx-auto mb-6 text-4xl shadow-2xl shadow-emerald-50 border border-emerald-100">✨</div>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">Final Masterpiece Preview</h2>
                <p className="text-slate-500 font-bold mt-1">Review your exam structure before AI generation.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: 'Exam Basis', val: `${formData.subject} • Class ${formData.className}`, sub: `${formData.board} Board Pattern` },
                  { label: 'Configuration', val: `${formData.difficulty} Difficulty`, sub: `${formData.languageMode} Printing Mode` },
                  { label: 'Exam Structure', val: `${calculatedTotal} Total Marks`, sub: `${formData.mcqCount} MCQ • ${formData.shortAttempt} Short • ${formData.longAttempt} Long` },
                  { label: 'Time Limit', val: `${formData.timeAllowed} Minutes`, sub: 'Standard duration set' }
                ].map((item, idx) => (
                  <div key={idx} className="p-6 bg-[#F8FAFC] rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">{item.label}</p>
                    <p className="font-black text-slate-800 text-lg">{item.val}</p>
                    <p className="text-xs text-slate-500 font-medium mt-1">{item.sub}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-4 pt-6">
                <button 
                  onClick={handleGenerate}
                  disabled={loading}
                  className="w-full bg-indigo-600 text-white py-6 rounded-3xl font-black text-xl shadow-2xl shadow-indigo-100 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4 group"
                >
                  {loading ? (
                    <>
                      <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                      CONSTRUCTING EXAM...
                    </>
                  ) : (
                    <>
                      GENERATE EXAM PAPER 🚀
                      <span className="text-2xl group-hover:translate-x-2 transition-transform">→</span>
                    </>
                  )}
                </button>
                <button onClick={handleBack} disabled={loading} className="text-slate-400 font-bold hover:text-slate-600 underline text-xs text-center transition-colors">Wait, I need to edit something</button>
              </div>
            </div>
          )}
        </div>
      </div>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 5px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #f1f5f9; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
        
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slide-in-from-right { from { transform: translateX(20px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes zoom-in { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        
        .animate-in { animation-fill-mode: forwards; }
        .fade-in { animation-name: fade-in; }
        .slide-in-from-right-4 { animation-name: slide-in-from-right; }
        .zoom-in-95 { animation-name: zoom-in; }
      `}</style>
    </div>
  );
};

export default GeneratePaperPage;
