import React, { useState } from 'react';
import tutoriaData from '../src/data/tutoria_content.json';

const PracticeView: React.FC = () => {
  const [mode, setMode] = useState<'COMPANY' | 'GATE' | null>(null);
  
  // Company Flow State
  const [selectedCompany, setSelectedCompany] = useState<string | null>(null);
  const [selectedCompanyTopic, setSelectedCompanyTopic] = useState<string | null>(null);

  // GATE Flow State
  const [selectedGateTopic, setSelectedGateTopic] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState<string | null>(null);

  const [expandedId, setExpandedId] = useState<number | null>(null);

  // Derived Data
  const companies = Array.from(new Set(tutoriaData.company_questions.map(q => q.company)));
  const companyTopics = selectedCompany 
    ? Array.from(new Set(tutoriaData.company_questions.filter(q => q.company === selectedCompany).map(q => q.topic)))
    : [];
  const currentCompanyQs = (selectedCompany && selectedCompanyTopic)
    ? tutoriaData.company_questions.filter(q => q.company === selectedCompany && q.topic === selectedCompanyTopic)
    : [];

  const gateTopics = Array.from(new Set(tutoriaData.gate_questions.map(q => q.topic)));
  const gateYears = selectedGateTopic
    ? Array.from(new Set(tutoriaData.gate_questions.filter(q => q.topic === selectedGateTopic).map(q => (q as any).year)))
    : [];
  const currentGateQs = (selectedGateTopic && selectedYear)
    ? tutoriaData.gate_questions.filter(q => q.topic === selectedGateTopic && (q as any).year === selectedYear)
    : [];

  const resetCompanyState = () => {
    setSelectedCompany(null);
    setSelectedCompanyTopic(null);
    setExpandedId(null);
  };

  const resetGateState = () => {
    setSelectedGateTopic(null);
    setSelectedYear(null);
    setExpandedId(null);
  };

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900">Practice Arena</h1>
          <p className="text-slate-500 mt-2 font-medium">Master concepts and crack top company interviews.</p>
        </div>
        {mode && (
          <button 
            onClick={() => { setMode(null); resetCompanyState(); resetGateState(); }}
            className="px-4 py-2 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-colors font-bold text-sm"
          >
            ← Back to Menu
          </button>
        )}
      </div>

      {mode === null && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          <div 
            className="bg-white border-2 border-indigo-100 hover:border-indigo-400 p-10 rounded-3xl cursor-pointer transition-all hover:shadow-xl group"
            onClick={() => setMode('COMPANY')}
          >
            <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors text-indigo-600">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
            </div>
            <h2 className="text-2xl font-black text-slate-900 mb-2">Company Coding</h2>
            <p className="text-slate-500 font-medium">Topic-wise coding problems explicitly asked by FAANG and tier-1 companies.</p>
          </div>

          <div 
            className="bg-white border-2 border-orange-100 hover:border-orange-400 p-10 rounded-3xl cursor-pointer transition-all hover:shadow-xl group"
            onClick={() => setMode('GATE')}
          >
            <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-orange-600 group-hover:text-white transition-colors text-orange-600">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
            </div>
            <h2 className="text-2xl font-black text-slate-900 mb-2">Gate Preparation</h2>
            <p className="text-slate-500 font-medium">Topic-wise previous year questions (Past 3 years) from core CSE subjects.</p>
          </div>
        </div>
      )}

      {/* --- COMPANY FLOW --- */}
      {mode === 'COMPANY' && !selectedCompany && (
        <div className="animate-in fade-in">
          <h2 className="text-xl font-bold mb-6">Select a Company</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {companies.map(company => (
              <button
                key={company}
                onClick={() => setSelectedCompany(company)}
                className="bg-white border border-slate-200 p-6 rounded-2xl hover:border-blue-400 hover:shadow-md transition-all text-center font-bold text-lg text-slate-800"
              >
                {company}
              </button>
            ))}
          </div>
        </div>
      )}

      {mode === 'COMPANY' && selectedCompany && !selectedCompanyTopic && (
        <div className="animate-in fade-in">
          <div className="flex items-center gap-3 mb-6">
            <button onClick={() => setSelectedCompany(null)} className="text-slate-400 hover:text-slate-900">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <h2 className="text-xl font-bold">{selectedCompany} <span className="text-slate-400 font-medium ml-2">/ Select Topic</span></h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {companyTopics.map(topic => (
              <button
                key={topic}
                onClick={() => setSelectedCompanyTopic(topic)}
                className="bg-white border border-slate-200 p-5 rounded-2xl hover:border-indigo-400 hover:shadow-md transition-all text-left"
              >
                <div className="font-bold text-slate-800">{topic}</div>
                <div className="text-xs text-indigo-600 font-medium mt-1">30+ Questions</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {mode === 'COMPANY' && selectedCompany && selectedCompanyTopic && (
        <div className="animate-in fade-in">
           <div className="flex flex-wrap items-center gap-3 mb-8 bg-slate-50 p-4 rounded-2xl inline-flex border border-slate-100">
            <button onClick={() => setSelectedCompany(null)} className="font-bold text-slate-500 hover:text-slate-900">{selectedCompany}</button>
            <span className="text-slate-300">/</span>
            <button onClick={() => {setSelectedCompanyTopic(null); setExpandedId(null)}} className="font-bold text-slate-500 hover:text-slate-900">{selectedCompanyTopic}</button>
            <span className="text-slate-300">/</span>
            <span className="font-bold text-indigo-600">All Questions ({currentCompanyQs.length})</span>
          </div>

          <div className="space-y-4">
          {currentCompanyQs.map((q, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-all overflow-hidden">
               <div className="flex justify-between items-start mb-4">
                <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full">{q.topic}</span>
                <span className={`px-3 py-1 text-xs font-bold rounded-full ${q.difficulty === 'Hard' ? 'bg-red-50 text-red-600' : q.difficulty === 'Medium' ? 'bg-orange-50 text-orange-600' : 'bg-green-50 text-green-600'}`}>{q.difficulty}</span>
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-2 cursor-pointer flex items-center justify-between" onClick={() => setExpandedId(expandedId === idx ? null : idx)}>
                <span>{idx + 1}. {q.problem}</span>
                <svg className={`w-5 h-5 text-slate-400 transform transition-transform border border-slate-200 rounded-full p-0.5 ${expandedId === idx ? 'rotate-180 bg-slate-100' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </h3>
  
              <div className="text-slate-600 text-sm mb-4 font-medium break-words overflow-x-auto whitespace-pre-wrap">{q.input_output}</div>
              
              {expandedId === idx && (
                <div className="mt-6 space-y-4 animate-in fade-in slide-in-from-top-2">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Constraints</span>
                      <code className="text-sm text-slate-700 break-all">{q.constraints}</code>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Sample</span>
                      <code className="text-sm text-slate-700 break-all">{q.sample_io}</code>
                    </div>
                  </div>
                  <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100/50">
                    <span className="block text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2">Approach</span>
                    <p className="text-sm text-indigo-900 leading-relaxed font-medium">{q.approach}</p>
                  </div>
                  <div className="relative mt-4">
                    <span className="absolute top-0 right-0 px-3 py-1 bg-slate-800 text-slate-300 text-xs font-bold rounded-bl-lg rounded-tr-xl">Code</span>
                    <pre className="bg-slate-900 text-slate-50 p-5 rounded-xl overflow-x-auto text-sm font-mono leading-loose shadow-inner pt-8">
                      <code>{q.code}</code>
                    </pre>
                  </div>
                </div>
              )}
            </div>
          ))}
          </div>
        </div>
      )}

      {/* --- GATE FLOW --- */}
      {mode === 'GATE' && !selectedGateTopic && (
        <div className="animate-in fade-in">
          <h2 className="text-xl font-bold mb-6">Select a Subject Topic</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {gateTopics.map(topic => (
              <button
                key={topic}
                onClick={() => setSelectedGateTopic(topic)}
                className="bg-white border border-slate-200 p-5 rounded-2xl hover:border-orange-400 hover:shadow-md transition-all text-left text-slate-800"
              >
                <div className="font-bold">{topic}</div>
                <div className="text-xs text-orange-600 font-medium mt-1">Past 3 years (30+ Qs)</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {mode === 'GATE' && selectedGateTopic && !selectedYear && (
        <div className="animate-in fade-in">
          <div className="flex items-center gap-3 mb-6">
            <button onClick={() => setSelectedGateTopic(null)} className="text-slate-400 hover:text-slate-900">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <h2 className="text-xl font-bold">{selectedGateTopic} <span className="text-slate-400 font-medium ml-2">/ Select Year</span></h2>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {gateYears.sort((a,b)=> Number(b)-Number(a)).map(year => (
              <button
                key={year as string}
                onClick={() => setSelectedYear(year as string)}
                className="bg-white border border-slate-200 py-6 rounded-2xl hover:border-orange-400 hover:shadow-md transition-all text-center font-black text-2xl text-slate-800"
              >
                {year as string}
              </button>
            ))}
          </div>
        </div>
      )}

      {mode === 'GATE' && selectedGateTopic && selectedYear && (
        <div className="animate-in fade-in">
          <div className="flex flex-wrap items-center gap-3 mb-8 bg-slate-50 p-4 rounded-2xl inline-flex border border-slate-100">
            <button onClick={() => setSelectedGateTopic(null)} className="font-bold text-slate-500 hover:text-slate-900">{selectedGateTopic}</button>
            <span className="text-slate-300">/</span>
            <button onClick={() => {setSelectedYear(null); setExpandedId(null)}} className="font-bold text-slate-500 hover:text-slate-900">Year {selectedYear}</button>
            <span className="text-slate-300">/</span>
            <span className="font-bold text-orange-600">All Questions ({currentGateQs.length})</span>
          </div>

          <div className="space-y-4">
          {currentGateQs.map((q: any, idx: number) => (
            <div key={idx} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex justify-between items-start mb-4">
                <span className="px-3 py-1 bg-violet-50 text-violet-700 text-xs font-bold rounded-full">{q.topic} - {q.year}</span>
                <span className={`px-3 py-1 text-xs font-bold rounded-full ${q.difficulty === 'Hard' ? 'bg-red-50 text-red-600' : q.difficulty === 'Medium' ? 'bg-orange-50 text-orange-600' : 'bg-green-50 text-green-600'}`}>{q.difficulty}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-4">{idx + 1}. {q.question}</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                {q.options.map((opt: string, oIdx: number) => (
                  <div key={oIdx} className={`p-4 rounded-xl border-2 text-sm font-medium transition-all ${expandedId === idx && opt === q.answer ? 'border-green-500 bg-green-50 text-green-900' : expandedId === idx ? 'border-slate-100 opacity-50' : 'border-slate-100 hover:border-slate-200 cursor-pointer'}`} onClick={() => setExpandedId(idx)}>
                    {String.fromCharCode(65 + oIdx)}. {opt}
                  </div>
                ))}
              </div>
  
              {expandedId === idx && (
                <div className="p-4 bg-sky-50 rounded-xl border border-sky-100 animate-in fade-in slide-in-from-top-1">
                  <div className="font-bold text-sky-900 mb-1">Explanation:</div>
                  <div className="text-sky-800 text-sm leading-relaxed">{q.short_explanation}</div>
                </div>
              )}
            </div>
          ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PracticeView;
