
import React, { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import type { AgeGroup, RevealData } from '../types';
import { PREDICTIONS, MAX_REVEALS, LOCAL_STORAGE_KEY } from '../constants';
import { rephrasePrediction } from '../services/geminiService';
import { CrystalBallIcon, SpeakerOnIcon, SpeakerOffIcon } from './Icons';

const AboutModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4" onClick={onClose}>
        <div className="bg-[#1a0c24] border border-yellow-500/30 rounded-lg p-6 max-w-sm w-full text-center shadow-2xl shadow-yellow-500/10" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-xl font-['Playfair_Display'] text-yellow-300 mb-4">About</h2>
            <p className="text-gray-300 mb-2">This app is for entertainment purposes only.</p>
            <p className="text-gray-400 text-sm">We do not share your data. Name and date of birth are used only to determine your age group for a personalized experience.</p>
            <button onClick={onClose} className="mt-6 bg-yellow-600/50 hover:bg-yellow-500/60 text-white font-bold py-2 px-4 rounded-full transition-all duration-300">
                Close
            </button>
        </div>
    </div>
);

const PredictionParticleEffect: React.FC = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    {Array.from({ length: 30 }).map((_, i) => {
      const size = Math.random() * 4 + 1;
      const duration = Math.random() * 5 + 3;
      const delay = Math.random() * 2;
      return (
        <div
          key={`sparkle-${i}`}
          className="particle sparkle absolute bottom-0"
          style={{
            left: `${Math.random() * 100}%`,
            width: `${size}px`,
            height: `${size}px`,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`,
          }}
        />
      );
    })}
    {Array.from({ length: 10 }).map((_, i) => {
      const size = Math.random() * 100 + 50;
      const duration = Math.random() * 8 + 5;
      const delay = Math.random() * 3;
      return (
        <div
          key={`smoke-${i}`}
          className="particle smoke absolute bottom-0"
          style={{
            left: `${Math.random() * 100}%`,
            width: `${size}px`,
            height: `${size}px`,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`,
          }}
        />
      );
    })}
  </div>
);


const MainPage: React.FC = () => {
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [prediction, setPrediction] = useState('');
  const [isMuted, setIsMuted] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  
  const [revealData, setRevealData] = useLocalStorage<RevealData>(LOCAL_STORAGE_KEY, { count: 0, timestamp: Date.now() });

  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  useEffect(() => {
    audioRef.current = new Audio("https://cdn.pixabay.com/audio/2022/02/01/audio_eb36651343.mp3");
  }, []);

  const revealsLeft = useMemo(() => MAX_REVEALS - revealData.count, [revealData]);
  const hasReachedLimit = useMemo(() => revealsLeft <= 0, [revealsLeft]);

  const playChime = useCallback(() => {
    if (audioRef.current && !isMuted) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(e => console.error("Audio playback failed:", e));
    }
  }, [isMuted]);

  const getAgeGroup = (birthDate: string): AgeGroup | null => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
        age--;
    }

    if (age < 13) return null;
    if (age <= 18) return '13-18';
    if (age <= 25) return '19-25';
    if (age <= 35) return '26-35';
    if (age <= 50) return '36-50';
    return '51+';
  };

  const handleReveal = async () => {
    if (!name || !dob) {
      setError("Please enter your name and date of birth.");
      return;
    }
    const ageGroup = getAgeGroup(dob);
    if (!ageGroup) {
      setError("You must be at least 13 years old to use this service.");
      return;
    }
    setError('');
    setIsLoading(true);
    setPrediction('');

    try {
      const predictionsForGroup = PREDICTIONS[ageGroup];
      const randomPrediction = predictionsForGroup[Math.floor(Math.random() * predictionsForGroup.length)];
      
      const rephrased = await rephrasePrediction(randomPrediction);
      setPrediction(rephrased);
      playChime();
      
      setRevealData(prev => ({ ...prev, count: prev.count + 1 }));

    } catch (e) {
        console.error("Failed to get prediction:", e);
        setError("A mysterious force is blocking the vision. Please try again later.");
    } finally {
        setIsLoading(false);
    }
  };

  const resetPrediction = () => {
    setPrediction('');
    setError('');
  }

  const inputStyles = "w-full bg-[#1a0c24] border border-yellow-500/30 rounded-full py-3 px-5 text-center text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 transition-all duration-300";

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute top-4 right-4 z-20 flex items-center gap-4">
            <button onClick={() => setShowAbout(true)} className="text-yellow-200/50 hover:text-yellow-200 transition-colors">About</button>
            <button onClick={() => setIsMuted(!isMuted)} className="p-2 rounded-full bg-black/20 text-yellow-200/70 hover:text-yellow-100 hover:bg-black/40 transition-all">
                {isMuted ? <SpeakerOffIcon className="w-6 h-6" /> : <SpeakerOnIcon className="w-6 h-6" />}
            </button>
        </div>
        
        {showAbout && <AboutModal onClose={() => setShowAbout(false)} />}
        
        <div className="w-full max-w-md mx-auto z-10 text-center">
            <CrystalBallIcon className="w-32 h-32 mx-auto mb-4" />
            
            {!prediction && (
                 <>
                    <h1 className="text-4xl font-['Playfair_Display'] mb-2 text-yellow-200">The Mysterious Future</h1>
                    <p className="text-gray-400 mb-8">What secrets does fate hold for you?</p>
                 </>
            )}

            {prediction && (
                <div className="relative p-8 min-h-[250px] flex items-center justify-center">
                    <PredictionParticleEffect />
                    <p dir="rtl" className="text-2xl md:text-3xl font-['Amiri'] text-yellow-100 leading-relaxed animate-fade-in-up text-shadow-lg shadow-yellow-500/50">
                       {prediction}
                    </p>
                </div>
            )}
            
            {hasReachedLimit && !prediction && (
                <div className="relative p-8 min-h-[250px] flex items-center justify-center">
                   <PredictionParticleEffect />
                   <p className="text-xl font-['Playfair_Display'] text-yellow-200 animate-fade-in-up">
                        "Three messages have been revealed… yet the greatest secret remains veiled."
                   </p>
                </div>
            )}

            {!prediction && !hasReachedLimit && (
                 <div className="space-y-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                    <input type="text" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} className={inputStyles} />
                    <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} className={`${inputStyles} text-center`} />
                 </div>
            )}

            {error && <p className="text-red-400 mt-4">{error}</p>}
            
            <div className="mt-8">
                {isLoading ? (
                    <div className="text-yellow-300">Consulting the cosmos...</div>
                ) : prediction ? (
                    <button onClick={resetPrediction} className="bg-yellow-600/50 hover:bg-yellow-500/60 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 animate-fade-in-up">
                        Return
                    </button>
                ) : (
                    <button 
                        onClick={handleReveal} 
                        disabled={hasReachedLimit || isLoading}
                        className={`font-['Playfair_Display'] text-xl py-4 px-10 rounded-full transition-all duration-300 text-black bg-gradient-to-br from-yellow-400 to-amber-500 disabled:opacity-40 disabled:cursor-not-allowed ${!hasReachedLimit && 'hover:from-yellow-300 hover:to-amber-400 animate-pulse-light'}`}
                        style={{ boxShadow: '0 0 20px rgba(255, 215, 0, 0.4)' }}
                    >
                       {hasReachedLimit ? 'The path is closed' : 'Reveal My Future'}
                    </button>
                )}
            </div>
             {!hasReachedLimit && !prediction && (
                 <p className="mt-4 text-sm text-yellow-200/40">Reveals left: {revealsLeft}</p>
             )}
        </div>
    </div>
  );
};

export default MainPage;
