import React from 'react';
import Spline from '@splinetool/react-spline';

const HeroSection = ({ onStart }) => {
  return (
    <section className="relative w-full min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* 3D Aura Animation */}
      <div className="absolute inset-0">
        <Spline
          scene="https://prod.spline.design/4cHQr84zOGAHOehh/scene.splinecode"
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      {/* Soft gradient veil for readability (doesn't block interaction) */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/70 via-white/40 to-white/80 dark:from-gray-950/70 dark:via-gray-950/30 dark:to-gray-950/80" />

      {/* Content */}
      <div className="relative z-10 px-6 max-w-5xl text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-blue-600 to-orange-500">
          Your AI Companion for Mental Wellness
        </h1>
        <p className="mt-4 md:mt-6 text-base md:text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
          Reflect, breathe, and grow with a supportive companion that listens and learns over time—
          helping you build self‑awareness and emotional balance.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={onStart}
            className="inline-flex items-center justify-center rounded-xl px-5 py-3 text-white bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg shadow-purple-600/20 hover:from-purple-500 hover:to-blue-500 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
          >
            Start a Check‑in
          </button>
          <a
            href="#recommendations"
            className="inline-flex items-center justify-center rounded-xl px-5 py-3 bg-white/70 dark:bg-gray-900/70 backdrop-blur border border-gray-200 dark:border-gray-800 text-gray-800 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-900"
          >
            Explore Practices
          </a>
        </div>
        <p className="mt-6 text-xs text-gray-500 dark:text-gray-400 max-w-md mx-auto">
          Designed with privacy and ethics in mind. Your voice and text entries are processed responsibly.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
