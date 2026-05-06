import React from 'react';

const PaperPrintLayout = ({ paper, user }) => {
  if (!paper) return null;

  const mcqs = paper.questions.filter(q => q.type === 'MCQ');
  const shorts = paper.questions.filter(q => q.type === 'SHORT');
  const longs = paper.questions.filter(q => q.type === 'LONG');

  return (
    <div className="bg-white text-black font-serif print:p-0 print:m-0" id="board-paper">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;700&display=swap');

        @media print {
          @page {
            size: A4;
            margin: 0.15in;
          }
          body {
            -webkit-print-color-adjust: exact;
            background-color: white !important;
          }
          #board-paper {
            display: block !important;
            visibility: visible !important;
            width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            box-shadow: none !important;
          }
        }

        #board-paper {
          font-family: 'Times New Roman', Times, serif;
          font-size: 13px;
          line-height: 1.2;
          color: black;
          width: 100%;
          max-width: 950px;
          margin: 0 auto;
          padding: 5px;
        }
        .urdu-text {
          font-family: 'Noto Nastaliq Urdu', serif;
          direction: rtl;
          font-size: 0.95rem;
          line-height: 2.0;
          font-weight: 700;
        }
        .header-box {
          border: 1.2px solid black;
          padding: 10px;
          margin-bottom: 15px;
        }
        .section-header {
          border-bottom: 1.2px solid black;
          border-top: 1.2px solid black;
          font-weight: 900;
          text-transform: uppercase;
          padding: 2px 8px;
          margin: 10px 0;
          display: flex;
          justify-content: space-between;
          font-size: 13px;
        }
        .q-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
          page-break-inside: avoid;
        }
        .q-number {
          min-width: 30px;
          font-weight: 900;
          font-size: 13px;
        }
        .q-content {
          flex-grow: 1;
          display: flex;
          flex-direction: column;
        }
        .q-marks {
          min-width: 30px;
          text-align: right;
          font-weight: 900;
          font-size: 11px;
        }
        .option-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 5px;
          margin-left: 30px;
          margin-top: 2px;
          font-weight: 700;
          font-size: 11px;
        }
        .line-blank {
          border-bottom: 1px solid black;
          display: inline-block;
        }
        .mcq-item {
          margin-bottom: 10px;
          border-bottom: 0.5px solid #eee;
          padding-bottom: 5px;
        }
      `}</style>

      {/* Header Block */}
      <div className="header-box">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white border border-black flex items-center justify-center font-black text-[7px] text-center uppercase leading-none">
              SCHOOL<br />LOGO
            </div>
            <div>
              <h1 className="text-xl font-black uppercase tracking-tight leading-tight">{user?.name || 'Academic Institution'}</h1>
              <p className="text-xs font-black">Subject: {paper.subject}</p>
            </div>
          </div>
          <div className="text-right">
            <h2 className="text-base font-black border-b border-black mb-1 pb-0.5">Annual Examination 2024</h2>
            <p className="text-xs font-black">Board: {paper.board || 'LAHORE'}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-y-1.5 text-[11px] font-black">
          <div>
            <p>Class: {paper.className}</p>
            <p>Date: <span className="line-blank w-20"></span></p>
          </div>
          <div className="text-center">
            <p>Total Marks: {paper.totalMarks}</p>
            <p>Time: 2:30 Hours</p>
          </div>
          <div className="text-right">
            <p>Student Name: <span className="line-blank w-32"></span></p>
            <p>Roll No: <span className="line-blank w-20"></span></p>
          </div>
        </div>
      </div>

      {/* SECTION - A (OBJECTIVE TYPE) */}
      {mcqs.length > 0 && (
        <div className="mb-6">
          <div className="section-header">
            <span>SECTION - A (OBJECTIVE TYPE)</span>
            <span>MARKS: {mcqs.length}</span>
          </div>
          <p className="text-[9px] italic font-black mb-3 uppercase">Note: Circle the correct answer from the given four options (A, B, C, D).</p>
          
          <div className="space-y-2">
            {mcqs.map((q, i) => (
              <div key={q.id} className="mcq-item page-break-inside-avoid">
                <div className="q-row">
                   <div className="q-number">{i + 1}.</div>
                   <div className="q-content">
                      <div className="flex justify-between items-center w-full">
                         <p className="font-black text-[12px]">{q.textEnglish || q.text}</p>
                         {q.textUrdu && <p className="urdu-text text-right flex-1">{q.textUrdu}</p>}
                      </div>
                      <div className="option-grid">
                        {q.options?.map((opt, idx) => (
                          <div key={idx} className="flex gap-1 items-baseline">
                            <span className="font-black">{String.fromCharCode(65 + idx)}.</span>
                            <span>{opt.textEnglish || opt.text} <span className="urdu-text text-[12px] leading-none">| {opt.textUrdu}</span></span>
                          </div>
                        ))}
                      </div>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION - B (SHORT QUESTIONS) */}
      {shorts.length > 0 && (
        <div className="mb-6">
          <div className="section-header">
            <span>SECTION - B (SHORT QUESTIONS)</span>
            <span>MARKS: {paper.shortAttempt * (paper.questionsData?.find(qd => qd.type === 'SHORT')?.marks || 4)}</span>
          </div>
          <p className="font-black text-[12px] mb-3">Q.2 Attempt any {paper.shortAttempt || 5} questions from the following:</p>
          
          <div className="space-y-1">
            {shorts.map((q, i) => (
              <div key={q.id} className="q-row border-b border-gray-50 pb-1">
                <div className="q-number">({i + 1}.)</div>
                <div className="q-content">
                   <div className="flex justify-between items-center w-full">
                      <p className="font-black text-[12px]">{q.textEnglish || q.text}</p>
                      <span className="q-marks">({q.marks || 1})</span>
                   </div>
                   {q.textUrdu && <div className="urdu-text text-right">{q.textUrdu}</div>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION - C (LONG QUESTIONS) */}
      {longs.length > 0 && (
        <div className="mb-6">
          <div className="section-header">
            <span>SECTION - C (LONG QUESTIONS)</span>
            <span>MARKS: {paper.longAttempt * (paper.questionsData?.find(qd => qd.type === 'LONG')?.marks || 8)}</span>
          </div>
          <p className="font-black text-[12px] mb-3 uppercase">Attempt any {paper.longAttempt || 2} questions from the following:</p>
          
          <div className="space-y-3">
            {longs.map((q, i) => (
              <div key={q.id} className="q-row border-b border-gray-50 pb-2">
                <div className="q-number">Q.{i + 5}</div>
                <div className="q-content">
                   <div className="flex justify-between items-center w-full">
                      <p className="font-black text-[12px]">{q.textEnglish || q.text}</p>
                      <span className="q-marks">({q.marks || 5})</span>
                   </div>
                   {q.textUrdu && <p className="urdu-text text-right">{q.textUrdu}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-8 border-t border-black pt-2 text-center text-[9px] font-black italic uppercase tracking-widest">
        END OF PAPER — TESTMAKER.PK
      </div>
    </div>
  );
};

export default PaperPrintLayout;
