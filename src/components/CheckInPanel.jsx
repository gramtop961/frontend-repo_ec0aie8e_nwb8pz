import React, { useEffect, useRef, useState } from 'react';
import { Mic, Square, Send } from 'lucide-react';

const CheckInPanel = () => {
  const [text, setText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition || null;

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.interimResults = true;
      recognition.continuous = true;

      recognition.onresult = (event) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          if (res.isFinal) {
            setTranscript((prev) => (prev + ' ' + res[0].transcript).trim());
          } else {
            interim += res[0].transcript;
          }
        }
        if (interim) setTranscript((prev) => (prev + ' ' + interim).trim());
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const startRecording = () => {
    if (!recognitionRef.current) return;
    setTranscript('');
    setIsRecording(true);
    recognitionRef.current.start();
  };

  const stopRecording = () => {
    if (!recognitionRef.current) return;
    recognitionRef.current.stop();
    setIsRecording(false);
    setText((prev) => [prev, transcript].filter(Boolean).join('\n').trim());
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a full app, this would send to a secure backend for analysis and trend tracking.
    // Here we just clear the input and show a gentle confirmation.
    if (text.trim().length === 0) return;
    alert('Your check‑in has been noted. Great job taking a mindful moment.');
    setText('');
    setTranscript('');
  };

  const chars = text.length;
  const max = 1000;

  return (
    <section id="checkin" className="py-12 md:py-16">
      <div className="mx-auto max-w-3xl px-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-gray-900/60 backdrop-blur p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl md:text-2xl font-semibold">Daily Check‑in</h2>
            <div className="text-xs text-gray-500 dark:text-gray-400">Private by default</div>
          </div>

          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div className="space-y-3">
              <label className="block text-sm text-gray-600 dark:text-gray-300">
                Share what you’re feeling in your own words
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={6}
                placeholder="Type freely—this space is for you."
                className="w-full rounded-xl border border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-gray-950/50 p-4 outline-none focus:ring-2 focus:ring-purple-400"
              />
              <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                <span>{chars}/{max} characters</span>
                <span>Tip: You can also record your voice</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium">Voice</div>
                {!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) && (
                  <div className="text-xs text-amber-600">Voice capture not supported on this browser</div>
                )}
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={startRecording}
                  disabled={isRecording || !(window.SpeechRecognition || window.webkitSpeechRecognition)}
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-2 bg-purple-600 text-white disabled:opacity-50"
                >
                  <Mic size={16} /> Start
                </button>
                <button
                  type="button"
                  onClick={stopRecording}
                  disabled={!isRecording}
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-2 bg-gray-800 text-white disabled:opacity-50"
                >
                  <Square size={16} /> Stop
                </button>
                <div className={`text-xs ${isRecording ? 'text-emerald-600' : 'text-gray-500'}`}>
                  {isRecording ? 'Listening…' : 'Idle'}
                </div>
              </div>
              {transcript && (
                <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-900/60 p-3 text-sm text-gray-700 dark:text-gray-300">
                  <div className="mb-1 font-medium text-gray-600 dark:text-gray-300">Live transcript</div>
                  {transcript}
                </div>
              )}
            </div>

            <div className="pt-2 flex items-center justify-end">
              <button
                type="submit"
                disabled={text.trim().length === 0}
                className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white disabled:opacity-50"
              >
                <Send size={16} /> Log feeling
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default CheckInPanel;
