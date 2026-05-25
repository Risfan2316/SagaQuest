import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import './GameplayArena.css';

// Mock questions
const mockQuestions = [
  {
    id: 1,
    text: "Apa nama planet terdekat dari Matahari?",
    options: ["Venus", "Mars", "Merkurius", "Bumi"],
    correct: 2,
    hint: "Planet ini merupakan planet terkecil di tata surya kita dan tidak memiliki satelit alami."
  },
  {
    id: 2,
    text: "Bahasa pemrograman apa yang berjalan di browser secara native?",
    options: ["Python", "JavaScript", "Java", "C++"],
    correct: 1,
    hint: "Bahasa ini awalnya diciptakan dalam waktu 10 hari oleh Brendan Eich di Netscape."
  }
];

export default function GameplayArena({ isZen }) {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  const currentQ = mockQuestions[currentQIndex];

  const handleSelect = (index) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);

    if (index === currentQ.correct) {
      setScore(score + 100);
    } else {
      setShowHint(true);
    }
  };

  const handleNext = () => {
    if (currentQIndex + 1 < mockQuestions.length) {
      setCurrentQIndex(currentQIndex + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setShowHint(false);
    } else {
      setIsGameOver(true);
    }
  };

  if (isGameOver) {
    return (
      <div className="arena-container animate-slide-up">
        <Card className="result-card" glow>
          <h2 className="heading-lg text-gradient">Kuis Selesai!</h2>
          <p className="score-display">Skor Akhir: {score}</p>
          <Button onClick={() => window.location.reload()}>Main Lagi</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className={`arena-container animate-slide-up ${isZen ? 'zen-active' : ''}`}>
      <div className="arena-header">
        <div className="progress-text">Soal {currentQIndex + 1} / {mockQuestions.length}</div>
        <div className="score-text">Skor: {score}</div>
      </div>
      
      {!isZen && (
        <div className="progress-bar-bg">
          <div 
            className="progress-bar-fill" 
            style={{ width: `${((currentQIndex + 1) / mockQuestions.length) * 100}%` }}
          />
        </div>
      )}

      <Card className="question-card" glow={!isZen}>
        <h2 className="question-text">{currentQ.text}</h2>
        
        <div className="options-grid">
          {currentQ.options.map((opt, idx) => {
            let btnClass = 'option-btn ';
            if (isAnswered) {
              if (idx === currentQ.correct) btnClass += 'correct';
              else if (idx === selectedOption) btnClass += 'wrong';
              else btnClass += 'disabled';
            } else {
              btnClass += 'idle';
            }

            return (
              <button 
                key={idx}
                className={btnClass}
                onClick={() => handleSelect(idx)}
                disabled={isAnswered}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </Card>

      {showHint && (
        <div className="smart-hint-card animate-slide-up">
          <div className="hint-icon">💡</div>
          <div className="hint-content">
            <h4>AI Smart Explainer</h4>
            <p>{currentQ.hint}</p>
          </div>
        </div>
      )}

      {isAnswered && (
        <div className="action-footer animate-slide-up">
          <Button onClick={handleNext} variant={selectedOption === currentQ.correct ? 'primary' : 'secondary'}>
            Lanjut ke Soal Berikutnya
          </Button>
        </div>
      )}
    </div>
  );
}
