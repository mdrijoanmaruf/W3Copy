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
      className={`flex items-center justify-center p-2 rounded-md transition-all duration-200 group cursor-pointer ${
        status === 'idle'
          ? 'bg-transparent text-slate-400 hover:text-black'
          : status === 'copied'
          ? 'bg-transparent text-emerald-500'
          : 'bg-transparent text-red-500'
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
    // Skip our own off-screen clones
    if ((block as HTMLElement).dataset.w3copyClone) return;
    if (block.querySelector('.w3copy-btn-wrapper')) return;

    if (window.getComputedStyle(block).position === 'static') {
      (block as HTMLElement).style.position = 'relative';
    }

    const wrapper = document.createElement('div');
    wrapper.className = 'w3copy-btn-wrapper';
    block.appendChild(wrapper);

    const root = createRoot(wrapper);
    root.render(
      <CopyButton
        getCode={() => {
          // Clone the block and remove our injected button from it
          const clone = block.cloneNode(true) as HTMLElement;
          const injectedWrapper = clone.querySelector('.w3copy-btn-wrapper');
          if (injectedWrapper) injectedWrapper.remove();

          // Mark the clone so our MutationObserver ignores it
          clone.dataset.w3copyClone = 'true';

          // Attach off-screen so the browser applies CSS (white-space: pre-wrap)
          // IMPORTANT: use opacity:0 not visibility:hidden — innerText skips visibility:hidden elements
          clone.style.position = 'absolute';
          clone.style.left = '-9999px';
          clone.style.top = '-9999px';
          clone.style.opacity = '0';
          clone.style.pointerEvents = 'none';
          document.body.appendChild(clone);

          // innerText now correctly reads newlines and indentation
          let text = clone.innerText;

          // Clean up
          document.body.removeChild(clone);

          // Replace non-breaking spaces (\u00A0) with normal spaces
          text = text.replace(/\u00A0/g, ' ');

          return text.trim();
        }}
      />
    );
  });

  injectEditorButtons();
};

// Try-it compiler pages (CodeMirror editor): read live code from rendered lines
const getEditorCode = (cm: Element): string => {
  const lines = cm.querySelectorAll('.CodeMirror-code .CodeMirror-line');
  if (lines.length) {
    return Array.from(lines)
      .map((l) => (l.textContent || '').replace(/\u200B/g, '').replace(/\u00A0/g, ' '))
      .join('\n')
      .replace(/\s+$/, '');
  }
  const ta = document.getElementById('textareaCode') as HTMLTextAreaElement | null;
  return (ta?.value || '').trim();
};

const injectEditorButtons = () => {
  document.querySelectorAll('#textareawrapper .CodeMirror').forEach((cm) => {
    if (cm.querySelector('.w3copy-btn-wrapper')) return;

    const wrapper = document.createElement('div');
    wrapper.className = 'w3copy-btn-wrapper w3copy-editor-btn';
    cm.appendChild(wrapper);

    createRoot(wrapper).render(<CopyButton getCode={() => getEditorCode(cm)} />);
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





