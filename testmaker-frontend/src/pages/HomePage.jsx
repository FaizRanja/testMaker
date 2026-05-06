import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-sm sticky top-0 z-10 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" className="text-2xl font-bold text-blue-600 tracking-tight">
                TestMaker
              </Link>
            </div>
            <div className="flex space-x-8">
              <Link to="/upload" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                Upload PDF
              </Link>
              <Link to="/questions" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                Question Bank
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
            Pakistani Exam <span className="text-blue-600">Paper Generator</span>
          </h1>
          <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed">
            Extract questions from PDF past papers using AI, manage your question bank, and instantly generate formatted exam papers for your students.
          </p>
          <div className="flex justify-center gap-4 flex-col sm:flex-row">
            <Link 
              to="/upload" 
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg shadow-md transition-all transform hover:-translate-y-0.5"
            >
              Upload PDF
            </Link>
            <Link 
              to="/questions" 
              className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold py-3 px-8 rounded-lg shadow-sm transition-all"
            >
              View Questions
            </Link>
          </div>
        </div>

        {/* Feature Cards Section */}
        <div className="bg-white py-20 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Feature Card 1 */}
              <div className="p-8 border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow bg-blue-50/50">
                <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center text-white mb-6 shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">AI Extraction</h3>
                <p className="text-gray-600 leading-relaxed">
                  Automatically extract MCQs, short, and long questions from any PDF document with high accuracy using Google Gemini AI.
                </p>
              </div>

              {/* Feature Card 2 */}
              <div className="p-8 border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow bg-purple-50/50">
                <div className="w-14 h-14 bg-purple-600 rounded-xl flex items-center justify-center text-white mb-6 shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Question Bank</h3>
                <p className="text-gray-600 leading-relaxed">
                  Organize your questions by subject, class, board, and difficulty. Search, filter, and manage your complete academic repository.
                </p>
              </div>

              {/* Feature Card 3 */}
              <div className="p-8 border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow bg-green-50/50">
                <div className="w-14 h-14 bg-green-600 rounded-xl flex items-center justify-center text-white mb-6 shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Paper Generator</h3>
                <p className="text-gray-600 leading-relaxed">
                  Compile beautifully formatted exam papers in seconds. Select questions manually or let the system generate balanced tests.
                </p>
              </div>

            </div>
          </div>
        </div>
      </main>

      {/* Simple Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 py-8 mt-12 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} TestMaker. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default HomePage;
