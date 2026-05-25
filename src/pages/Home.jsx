import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import './Home.css';

export default function Home({ onJoin, setZenMode, isZen }) {
  const [pin, setPin] = useState('');

  const handleJoin = (e) => {
    e.preventDefault();
    if (pin.length >= 4) {
      onJoin(pin);
    }
  };

  return (
    <div className="home-container animate-slide-up">
      <div className="brand-header">
        <h1 className="brand-title text-gradient">QuizNova</h1>
        <p className="brand-subtitle">Level up your learning, comfortably.</p>
      </div>

      <Card glow={true} className="join-card">
        <form onSubmit={handleJoin} className="join-form">
          <input 
            type="text" 
            placeholder="Enter Join PIN" 
            className="pin-input"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            maxLength={6}
          />
          <Button 
            fullWidth 
            disabled={pin.length < 4}
            onClick={handleJoin}
          >
            Join Game
          </Button>
        </form>
      </Card>
      
      <div className="home-features">
        <Card className="feature-card">
          <h3>✨ Smart Learning</h3>
          <p>AI generated hints help you understand your mistakes instantly.</p>
        </Card>
        <Card className="feature-card">
          <h3>🧘 Zen Mode</h3>
          <p>Remove distractions and focus deeply on the questions.</p>
        </Card>
      </div>
    </div>
  );
}
