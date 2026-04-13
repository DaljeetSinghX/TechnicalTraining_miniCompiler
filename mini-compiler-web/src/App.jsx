import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Editor from './components/Editor';
import Terminal from './components/Terminal';

function App() {
  const [code, setCode] = useState('x = 10;\ny = 20;\nprint x + y;');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [theme, setTheme] = useState('dark'); // dark|light toggle placeholder

  const handleRun = async () => {
    if (!code.trim()) return;
    
    setIsRunning(true);
    setOutput('');
    setError('');

    try {
      const response = await fetch('http://localhost:3001/api/run', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code }),
      });

      const data = await response.json();

      if (data.error) {
        setError(data.error);
        if (data.output) {
          setOutput(data.output);
        }
      } else {
        setOutput(data.output || "[Process exited with code 0]");
      }
    } catch (err) {
      setError("Failed to connect to backend: " + err.message);
    } finally {
      setIsRunning(false);
    }
  };

  const handleClear = () => {
    setCode("");
    setOutput("");
    setError("");
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    // Note: Light theme implementation would require tailwind dark mode class toggling 
    // and specific text/bg color updates across components. We are keeping it dark-primary for now.
  };

  // Keyboard Event for Run
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        handleRun();
      }
    };
    
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [code]);

  return (
    <div className={`h-screen w-screen flex flex-col bg-dark-900 overflow-hidden ${theme === 'dark' ? 'dark' : ''}`}>
      <Navbar 
        onRun={handleRun} 
        clearEditor={handleClear} 
        isRunning={isRunning} 
        theme={theme}
        toggleTheme={toggleTheme}
      />
      
      {/* Main Layout Area */}
      <main className="flex-1 flex flex-col lg:flex-row gap-4 p-4 md:p-6 min-h-0 overflow-hidden">
        
        {/* Editor Panel */}
        <section className="flex-1 min-h-0 min-w-0 lg:w-2/3 h-full flex flex-col overflow-hidden">
          <Editor 
            code={code} 
            setCode={setCode} 
            onKeyDown={(e) => {
              if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                handleRun();
              }
            }} 
          />
        </section>

        {/* Terminal Panel */}
        <section className="h-64 lg:h-full lg:w-1/3 min-h-0 min-w-0 flex flex-col overflow-hidden">
          <Terminal output={output} error={error} isRunning={isRunning} />
        </section>

      </main>
    </div>
  );
}

export default App;
