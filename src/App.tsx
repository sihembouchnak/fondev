import React from 'react';
import TypeScriptFundamentals from './pages/TypeScriptFundamentals';

const App: React.FC = () => {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: 20 }}>
      <header style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <img src="/logo.svg" alt="logo" width={48} height={48} />
        <div>
          <h1 style={{ margin: 0 }}>TypeScript Fundamentals Checkpoint</h1>
          <small>Sihem Bouchnak — Student</small>
        </div>
      </header>

      <main style={{ marginTop: 24 }}>
        <TypeScriptFundamentals />
      </main>
    </div>
  );
};

export default App;
      
