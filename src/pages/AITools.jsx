import React, { useState, useEffect } from 'react';
import { FiMessageSquare, FiSettings, FiAlignLeft, FiHelpCircle, FiLayers, FiDownload, FiCheck, FiLoader } from 'react-icons/fi';
import { generateAIContent } from '../services/aiService';
import { toast } from 'react-toastify';

const AITools = () => {
  const [apiKey, setApiKey] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [tempKey, setTempKey] = useState('');
  
  const [mode, setMode] = useState('summary');
  const [promptContent, setPromptContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState('');

  useEffect(() => {
    const envKey = import.meta.env.VITE_GEMINI_API_KEY;
    const savedKey = envKey || localStorage.getItem('gemini_api_key');
    if (savedKey) {
      setApiKey(savedKey);
      setTempKey(savedKey);
    }
  }, []);

  const saveApiKey = () => {
    localStorage.setItem('gemini_api_key', tempKey);
    setApiKey(tempKey);
    setShowSettings(false);
    toast.success('API Key saved securely to localStorage!');
  };

  const handleGenerate = async () => {
    if (!promptContent.trim()) {
      toast.error('Please enter a topic or notes first.');
      return;
    }
    setIsGenerating(true);
    setResult('');
    try {
      const generatedContent = await generateAIContent(apiKey, mode, promptContent);
      setResult(generatedContent);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const formatResult = (text) => {
    if (!text) return null;
    return text.split('\n').map((line, i) => {
      if (line.startsWith('### ')) return <h3 key={i} className="text-xl font-bold text-lavender mt-6 mb-4">{line.replace('### ', '')}</h3>;
      if (line.startsWith('**') && line.endsWith('**')) return <strong key={i} className="block mt-4 mb-2 text-peacockGreen">{line.replace(/\*\*/g, '')}</strong>;
      if (line.startsWith('Front:')) {
        return (
          <div key={i} className="bg-gray-50 border border-gray-100 p-4 rounded-t-2xl mt-4 flex flex-col gap-2">
            <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Front</div>
            <div className="text-gray-800 font-medium">{line.replace('Front:', '').trim()}</div>
          </div>
        );
      }
      if (line.startsWith('Back:')) {
        return (
          <div key={i} className="bg-lavender/10 border-x border-b border-lavender/30 border-t-0 p-4 rounded-b-2xl mb-6 flex flex-col gap-2 border-b-2 border-b-lavender">
            <div className="text-[10px] font-bold uppercase tracking-widest text-lavender">Back</div>
            <div className="text-gray-800 font-medium">{line.replace('Back:', '').trim()}</div>
          </div>
        );
      }
      if (line.trim() === '') return <br key={i} />;
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <p key={i} className="leading-relaxed mb-3 text-gray-700">
          {parts.map((p, idx) => 
            p.startsWith('**') && p.endsWith('**') ? <strong key={idx} className="font-bold text-gray-900">{p.replace(/\*\*/g, '')}</strong> : p
          )}
        </p>
      );
    });
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in h-[calc(100vh-120px)]">
      <div className="flex justify-between items-center shrink-0">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">The Oracle</h2>
          <p className="text-gray-500">Consult the silicon oracle for forbidden knowledge.</p>
        </div>
        <button 
          className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2.5 rounded-2xl font-medium hover:bg-gray-50 transition-colors shadow-sm" 
          onClick={() => setShowSettings(!showSettings)}
        >
          <FiSettings className="text-gray-500" /> <span>API Settings</span>
        </button>
      </div>

      {showSettings && (
        <div className="glass-card p-6 border-lavender bg-lavender/5 shrink-0 animate-fade-in relative z-20">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lavender font-bold text-lg">Gemini API Configuration</h3>
            <details className="text-sm text-gray-500 cursor-pointer group relative">
              <summary className="hover:text-lavender font-semibold list-none">How to use this feature?</summary>
              <div className="absolute right-0 top-full mt-2 w-64 p-4 bg-white shadow-soft-lg rounded-xl border border-lavender/20 text-xs text-gray-600 hidden group-open:block z-30">
                Provide your Gemini API key to securely communicate with the AI directly from your browser. Your key is kept local and is never sent to our servers.
              </div>
            </details>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <input 
              type="password" 
              className="input-field max-w-md bg-white text-gray-800"
              placeholder="sk-..." 
              value={tempKey}
              onChange={(e) => setTempKey(e.target.value)}
            />
            <button className="btn-primary" onClick={saveApiKey}>Save Key</button>
          </div>
          
          {!apiKey && (
            <div className="mt-4 bg-softYellow/30 text-yellow-800 px-4 py-3 rounded-xl flex items-center gap-3 text-sm">
              <FiMessageSquare className="text-lg shrink-0" /> 
              <span>If no key is provided, the assistant will throw an error. Please configure your .env file or input it here.</span>
            </div>
          )}
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
        {/* Left Column - Input Box */}
        <div className="glass-card flex-1 flex flex-col p-6 gap-6">
          <div className="flex bg-gray-50 p-1.5 rounded-2xl">
            <button 
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-2 rounded-xl text-sm font-semibold transition-all ${mode === 'summary' ? 'bg-white text-lavender shadow-sm' : 'text-gray-500 hover:text-gray-800'}`}
              onClick={() => setMode('summary')}
            >
              <FiAlignLeft /> Summarize
            </button>
            <button 
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-2 rounded-xl text-sm font-semibold transition-all ${mode === 'questions' ? 'bg-white text-lavender shadow-sm' : 'text-gray-500 hover:text-gray-800'}`}
              onClick={() => setMode('questions')}
            >
              <FiHelpCircle /> Questions
            </button>
            <button 
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-2 rounded-xl text-sm font-semibold transition-all ${mode === 'flashcards' ? 'bg-white text-lavender shadow-sm' : 'text-gray-500 hover:text-gray-800'}`}
              onClick={() => setMode('flashcards')}
            >
              <FiLayers /> Flashcards
            </button>
          </div>

          <div className="flex flex-col flex-1 gap-2">
            <label className="font-semibold text-gray-700 text-sm">Topic or Notes to Analyze</label>
            <textarea 
              className="flex-1 bg-gray-50 border border-gray-100 rounded-2xl p-5 text-gray-800 font-sans text-base resize-none focus:outline-none focus:ring-2 focus:ring-pastelBlue transition-all" 
              placeholder="E.g. Explain how a Binary Search Tree works, or paste your lecture notes here..."
              value={promptContent}
              onChange={(e) => setPromptContent(e.target.value)}
            />
          </div>

          <button 
            className="btn-primary py-4 text-lg w-full mt-2" 
            onClick={handleGenerate}
            disabled={isGenerating}
          >
            {isGenerating ? <><FiLoader className="animate-spin" /> Generating...</> : <><FiMessageSquare /> Generate {mode}</>}
          </button>
        </div>

        {/* Right Column - Results Box */}
        <div className="glass-card flex-[1.2] flex flex-col p-6">
          {!result && !isGenerating ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center gap-4 text-gray-400 p-8">
              <div className="text-6xl drop-shadow-md brightness-110 sepia-[.2] hue-rotate-[240deg]">🤖</div>
              <h3 className="text-xl font-bold text-gray-600 mt-2">Ready to assist!</h3>
              <p className="max-w-xs">Type what you want to learn on the left and I'll generate the study material.</p>
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center pb-4 mb-4 border-b border-gray-100 shrink-0">
                <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                  <FiCheck className="text-peacockGreen" /> Result
                </h3>
              </div>
              
              <div className="flex-1 overflow-y-auto bg-gray-50/50 rounded-2xl p-6 border border-gray-100">
                {isGenerating ? (
                  <div className="h-full flex flex-col items-center justify-center gap-4 text-lavender font-medium">
                    <div className="w-12 h-12 rounded-full bg-lavender/20 animate-ping"></div>
                    <p>AI is thinking...</p>
                  </div>
                ) : (
                  <div className="animate-fade-in">
                    {formatResult(result)}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AITools;
