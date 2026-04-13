import React, { useRef, useEffect } from 'react';
import { FileCode2 } from 'lucide-react';

const Editor = ({ code, setCode, onKeyDown }) => {
  const lineCount = code.split('\n').length;
  const lines = Array.from({ length: Math.max(lineCount, 1) }, (_, i) => i + 1);
  const textareaRef = useRef(null);
  const lineNumbersRef = useRef(null);

  const handleScroll = () => {
    if (lineNumbersRef.current && textareaRef.current) {
      lineNumbersRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  // Add tab support and placeholder logic
  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      const newCode = code.substring(0, start) + '  ' + code.substring(end);
      setCode(newCode);
      
      // Put cursor right after the newly inserted tab
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 2;
        }
      }, 0);
    }
    
    // Pass event up for Ctrl+Enter logic
    if (onKeyDown) {
      onKeyDown(e);
    }
  };

  return (
    <div className="flex flex-col flex-1 h-full min-h-0 bg-[#1e1e1e] rounded-xl overflow-hidden shadow-sm border border-dark-700">
      {/* File Tabs Header */}
      <div className="flex px-2 bg-dark-900 border-b border-dark-700 overflow-x-auto custom-scrollbar">
        <div className="flex items-center gap-2 px-4 py-2.5 bg-[#1e1e1e] border-t-2 border-t-indigo-500 text-sm text-gray-200 cursor-pointer min-w-max">
          <FileCode2 size={16} className="text-indigo-400" />
          <span>main.cpp</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-500 hover:text-gray-300 hover:bg-dark-800 border-t-2 border-transparent cursor-pointer min-w-max transition-colors">
          <FileCode2 size={16} className="text-yellow-500" />
          <span>utils.js</span>
        </div>
      </div>

      {/* Editor Content Area */}
      <div className="flex flex-1 overflow-hidden relative group">
        {/* Line Numbers Gutter */}
        <div 
          ref={lineNumbersRef}
          className="w-12 h-full bg-[#1e1e1e] text-right font-mono text-sm text-gray-500 select-none overflow-hidden isolate"
          style={{
            paddingTop: '16px',
            paddingBottom: '16px',
            paddingRight: '12px',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}
        >
          {lines.map((line) => (
            <div key={line} className="leading-6 h-6">{line}</div>
          ))}
        </div>

        {/* Text Area */}
        <textarea
          ref={textareaRef}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onScroll={handleScroll}
          onKeyDown={handleKeyDown}
          placeholder="Write your code here..."
          spellCheck="false"
          style={{
            paddingTop: '16px',
            paddingBottom: '16px',
            paddingLeft: '8px',
            paddingRight: '16px',
            margin: 0,
            border: 'none',
            boxSizing: 'border-box'
          }}
          className="flex-1 w-full h-full bg-transparent text-gray-200 font-mono text-sm leading-6 resize-none outline-none whitespace-pre overflow-auto custom-scrollbar"
        />
      </div>
    </div>
  );
};

export default Editor;
