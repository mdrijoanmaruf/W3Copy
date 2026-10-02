import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Copy, Check, X } from 'lucide-react';
import './content.css';

const CopyButton = ({ getCode }: { getCode: () => string }) => {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const handleCopy = async () => {
    try {
      const code = getCode();
      await navigator.clipboard.writeText(code);
      setStatus('copied');
      setTimeout(() => setStatus('idle'), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 2000);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className={`flex items-center justify-center p-2 rounded-md shadow-sm transition-all duration-200 border group cursor-pointer ${
        status === 'idle'
          ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border-slate-700'
          : status === 'copied'
          ? 'bg-emerald-900 border-emerald-700 text-emerald-400'
          : 'bg-red-900 border-red-700 text-red-400'
      }`}
      title="Copy code"
      aria-label="Copy code"
    >
      {status === 'idle' && <Copy size={16} className="group-hover:scale-110 transition-transform duration-200" />}
      {status === 'copied' && <Check size={16} />}
      {status === 'error' && <X size={16} />}
    </button>
  );
};

const injectButtons = () => {
  const codeBlocks = document.querySelectorAll('.w3-code');
  
  codeBlocks.forEach((block) => {
    if (block.querySelector('.w3copy-btn-wrapper')) return;

    if (window.getComputedStyle(block).position === 'static') {
      (block as HTMLElement).style.position = 'relative';
    }

    const wrapper = document.createElement('div');
    wrapper.className = 'w3copy-btn-wrapper';
    
    // We insert as the first child or append. Append is fine because of absolute positioning.
    block.appendChild(wrapper);

    const root = createRoot(wrapper);
    root.render(
      <CopyButton
        getCode={() => {
          const clone = block.cloneNode(true) as HTMLElement;
          const injectedWrapper = clone.querySelector('.w3copy-btn-wrapper');
          if (injectedWrapper) injectedWrapper.remove();
          
          return clone.innerText.trim();
        }}
      />
    );
  });
};

// Start injection when DOM is ready
const init = () => {
  let isInjecting = false;

  const performInjection = () => {
    if (isInjecting) return;
    isInjecting = true;
    injectButtons();
    isInjecting = false;
  };

  performInjection();

  const observer = new MutationObserver(() => {
    requestAnimationFrame(performInjection);
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });
  
  // State management
  const applyState = (enabled: boolean) => {
    if (enabled) {
      document.body.classList.remove('w3copy-disabled');
    } else {
      document.body.classList.add('w3copy-disabled');
    }
  };

  if (typeof chrome !== 'undefined' && chrome.storage) {
    chrome.storage.local.get(['w3copy_enabled'], (result) => {
      applyState(result.w3copy_enabled !== false);
    });

    chrome.storage.onChanged.addListener((changes, namespace) => {
      if (namespace === 'local' && changes.w3copy_enabled) {
        applyState(changes.w3copy_enabled.newValue as boolean);
      }
    });
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
