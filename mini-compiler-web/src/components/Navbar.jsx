import React from 'react';
import { Play, Trash2, Save, Moon, Sun, Settings } from 'lucide-react';

const Navbar = ({ onRun, clearEditor, isRunning, theme, toggleTheme }) => {
  return (
    <nav className="flex items-center justify-between px-6 py-3 bg-dark-800 border-b border-dark-700 shadow-sm backdrop-blur-md bg-opacity-80 sticky top-0 z-10 w-full">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-500/30">
          MC
        </div>
        <h1 className="text-xl font-semibold text-gray-100 tracking-tight">Mini Compiler</h1>
      </div>

      <div className="flex items-center gap-4">
        {/* Language Selector Dropdown (Mock) */}
        <div className="hidden sm:flex items-center space-x-2 bg-dark-900 px-3 py-1.5 rounded-md border border-dark-600">
          <span className="text-sm text-gray-400">Lang:</span>
          <select className="bg-transparent text-sm text-gray-200 outline-none border-none cursor-pointer">
            <option value="cpp" className="bg-[#1f2937] text-gray-100">C++</option>
            <option value="c" className="bg-[#1f2937] text-gray-100">C</option>
            <option value="java" className="bg-[#1f2937] text-gray-100">Java</option>
            <option value="python" className="bg-[#1f2937] text-gray-100">Python</option>
          </select>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2">
          <button 
            onClick={clearEditor}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-300 hover:text-white hover:bg-dark-700 rounded-md transition-colors"
            title="Clear Editor & Output"
          >
            <Trash2 size={16} />
            <span className="hidden sm:inline">Clear</span>
          </button>
          
          <button 
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-300 hover:text-white hover:bg-dark-700 rounded-md transition-colors"
            title="Save File"
          >
            <Save size={16} />
            <span className="hidden sm:inline">Save</span>
          </button>

          <button 
            onClick={onRun}
            disabled={isRunning}
            className={`flex items-center gap-1.5 px-4 py-1.5 ml-2 text-sm font-medium text-white rounded-md transition-all shadow-md
              ${isRunning 
                ? 'bg-indigo-600/50 cursor-not-allowed' 
                : 'bg-indigo-600 hover:bg-indigo-500 hover:shadow-indigo-500/25 active:scale-95'}`}
            title="Run Code (Ctrl + Enter)"
          >
            {isRunning ? (
              <svg className="animate-spin -ml-1 mr-1 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <Play size={16} fill="currentColor" />
            )}
            <span>Run</span>
          </button>
        </div>

        {/* Separator */}
        <div className="w-px h-6 bg-dark-700 mx-2 hidden sm:block"></div>

        {/* Theme Toggle (Mock) & Settings */}
        <div className="flex items-center space-x-1">
          <button 
            onClick={toggleTheme}
            className="p-2 text-gray-400 hover:text-white hover:bg-dark-700 rounded-full transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button className="p-2 text-gray-400 hover:text-white hover:bg-dark-700 rounded-full transition-colors">
            <Settings size={18} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
