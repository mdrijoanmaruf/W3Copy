import { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { Power } from 'lucide-react';
import './content.css';

const Popup = () => {
  const [isEnabled, setIsEnabled] = useState(true);

  useEffect(() => {
    if (typeof chrome !== 'undefined' && chrome.storage) {
      chrome.storage.local.get(['w3copy_enabled'], (result) => {
        if (result.w3copy_enabled !== undefined) {
          setIsEnabled(result.w3copy_enabled as boolean);
        }
      });
    }
  }, []);

  const toggleExtension = () => {
    const newState = !isEnabled;
    setIsEnabled(newState);
    if (typeof chrome !== 'undefined' && chrome.storage) {
      chrome.storage.local.set({ w3copy_enabled: newState });
    }
  };

  return (
    <div className="flex flex-col items-center justify-between p-6 bg-slate-900" style={{ width: '280px', minHeight: '340px' }}>
      
      {/* Header */}
      <div className="flex flex-col items-center gap-4 mt-2">
        <div className="flex items-center justify-center p-2 bg-slate-800 rounded-2xl shadow-lg shadow-black/40 border border-slate-700/50">
          <img src="/logo.png" alt="W3Copy Logo" className="w-12 h-12 object-contain" />
        </div>
        <div className="text-center">
          <h1 className="text-2xl font-bold tracking-tight text-white mb-1">W3Copy</h1>
          <p className="text-sm text-slate-400 px-2 leading-relaxed">
            One-click copying for W3Schools.
          </p>
        </div>
      </div>

      {/* Settings Toggle */}
      <div className="w-full mt-8 bg-slate-800/80 p-4 rounded-2xl border border-slate-700 flex items-center justify-between shadow-inner">
        <div className="flex items-center gap-3">
          <div className={`p-1.5 rounded-full ${isEnabled ? 'bg-emerald-500/10' : 'bg-slate-700'}`}>
            <Power size={18} className={isEnabled ? 'text-emerald-400' : 'text-slate-400'} />
          </div>
          <span className="font-medium text-slate-200 text-sm">Enable</span>
        </div>
        
        {/* Custom Switch */}
        <button 
          onClick={toggleExtension}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-900 ${
            isEnabled ? 'bg-indigo-500' : 'bg-slate-600'
          }`}
        >
          <span className="sr-only">Toggle Extension</span>
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition duration-300 shadow-md ${
              isEnabled ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      {/* Footer */}
      <div className="w-full mt-auto pt-6 border-t border-slate-800/80 text-center">
        <p className="text-xs text-slate-500">
          Developed by <br/>
          <a 
            href="https://rijoan.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-indigo-400 hover:text-indigo-300 transition-colors underline decoration-indigo-500/30 underline-offset-2 font-medium mt-1 inline-block"
          >
            Md Rijoan Maruf
          </a>
        </p>
      </div>
    </div>
  );
};

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(<Popup />);
}
