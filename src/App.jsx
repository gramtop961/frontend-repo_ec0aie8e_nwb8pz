import React, { useRef } from 'react';
import HeroSection from './components/HeroSection';
import CheckInPanel from './components/CheckInPanel';
import MoodTrends from './components/MoodTrends';
import Recommendations from './components/Recommendations';

function App() {
  const checkInRef = useRef(null);

  const scrollToCheckIn = () => {
    const el = document.getElementById('checkin');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-white">
      <HeroSection onStart={scrollToCheckIn} />

      <main>
        <CheckInPanel ref={checkInRef} />
        <MoodTrends />
        <Recommendations />
      </main>

      <footer className="border-t border-gray-200 dark:border-gray-800 py-10 mt-8">
        <div className="mx-auto max-w-6xl px-6 text-sm text-gray-600 dark:text-gray-400 space-y-3">
          <div className="font-medium text-gray-800 dark:text-gray-200">Privacy & Ethics</div>
          <p>
            This companion is designed to respect your privacy and promote wellbeing. Voice and text features are
            intended for supportive guidance and should not replace professional care. If you’re in crisis, please
            contact local emergency services or a trusted helpline.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <a
              href="#"
              className="underline-offset-2 hover:underline"
              aria-label="Read our privacy approach"
            >
              Learn about our privacy approach
            </a>
            <span className="opacity-50">•</span>
            <a
              href="#"
              className="underline-offset-2 hover:underline"
              aria-label="Read our ethical AI guidelines"
            >
              Ethical AI guidelines
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
