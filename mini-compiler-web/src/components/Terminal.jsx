import React from 'react';
import { Terminal as TerminalIcon, XCircle, CheckCircle2 } from 'lucide-react';

const Terminal = ({ output, error, isRunning }) => {
  return (
    <div className="flex flex-col flex-1 h-full min-h-0 bg-[#0d1117] rounded-xl overflow-hidden shadow-sm border border-dark-700">
      {/* Terminal Header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-dark-700 bg-[#161b22]">
        <div className="flex items-center gap-2">
          <TerminalIcon size={16} className="text-gray-400" />
          <span className="text-sm font-medium text-gray-300">Terminal Output</span>
        </div>
        
        {/* Status indicator */}
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-dark-900 border border-dark-700">
          <div className={`w-2 h-2 rounded-full ${isRunning ? 'bg-yellow-400 animate-pulse' : 'bg-green-500'}`}></div>
          <span className="text-xs text-gray-400 font-medium">
            {isRunning ? 'Compiling...' : 'Ready'}
          </span>
        </div>
      </div>

      {/* Terminal Content Area */}
      <div className="flex-1 min-h-0 p-4 font-mono text-sm overflow-y-auto custom-scrollbar relative">
        {!output && !error && !isRunning && (
          <div className="flex flex-col items-center justify-center h-full text-dark-600 opacity-50 select-none">
            <TerminalIcon size={48} className="mb-3" />
            <p>Run your code to see the output here.</p>
          </div>
        )}

        {isRunning && (
          <div className="flex items-center gap-2 text-yellow-400 mb-2">
             <span className="animate-pulse">Compiling and executing code...</span>
          </div>
        )}

        {output && (
          <div className="flex items-start gap-2 mb-3">
             <CheckCircle2 size={16} className="text-green-500 mt-0.5 shrink-0" />
             <pre className="text-green-400 whitespace-pre-wrap font-mono">{output}</pre>
          </div>
        )}

        {error && (
          <div className="flex items-start gap-2 mt-4 p-3 bg-red-950/20 border-l-2 border-red-500 rounded-r-md">
             <XCircle size={16} className="text-red-500 mt-0.5 shrink-0" />
             <pre className="text-red-400 whitespace-pre-wrap font-mono">{error}</pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default Terminal;
