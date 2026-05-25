import React, { useState, useEffect } from 'react';
import Home from './pages/Home';
import GameplayArena from './pages/GameplayArena';
import ZenToggle from './components/ZenToggle';
import './App.css';

function App() {
  const [view, setView] = useState('home'); // 'home', 'gameplay'
  const [isZen, setIsZen] = useState(false);
  
  // Apply Zen mode theme attributes
  useEffect(() => {
    document.documentElement.setAttribute('data-zen', isZen);
  }, [isZen]);

  const handleJoin = (pin) => {
    // In a real app, validate PIN with backend
    console.log("Joining with PIN:", pin);
    setView('gameplay');
  };

  return (
    <div className={`app-wrapper ${isZen ? 'zen-mode' : ''}`}>
      <header className="app-header">
        <div className="header-logo" onClick={() => setView('home')}>
          QuizNova
        </div>
        <div className="header-actions">
          <ZenToggle isZen={isZen} onToggle={() => setIsZen(!isZen)} />
        </div>
      </header>

      <main className="app-main">
        {view === 'home' && (
          <Home onJoin={handleJoin} setZenMode={setIsZen} isZen={isZen} />
        )}
        {view === 'gameplay' && (
          <GameplayArena isZen={isZen} />
        )}
      </main>
    </div>
  );
}

export default App;
