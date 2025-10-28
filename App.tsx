
import React, { useState, useEffect } from 'react';
import SplashScreen from './components/SplashScreen';
import MainPage from './components/MainPage';

export type View = 'splash' | 'main';

const App: React.FC = () => {
  const [view, setView] = useState<View>('splash');

  useEffect(() => {
    const timer = setTimeout(() => {
      setView('main');
    }, 2500); // Duration of the splash screen animation

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-gradient-to-br from-[#0b0710] to-[#26002b] min-h-screen text-white font-['Poppins']">
      {view === 'splash' && <SplashScreen />}
      {view === 'main' && <MainPage />}
    </div>
  );
};

export default App;
