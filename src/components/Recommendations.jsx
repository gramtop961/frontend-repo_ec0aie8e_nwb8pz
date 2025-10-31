import React, { useState } from 'react';
import { Heart, BookOpen, Wind, Music } from 'lucide-react';

const Card = ({ icon: Icon, title, children }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-gray-900/60 backdrop-blur p-6 flex flex-col">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 text-white flex items-center justify-center">
            <Icon size={18} />
          </div>
          <h3 className="text-lg font-semibold">{title}</h3>
        </div>
        <button
          onClick={() => setOpen((v) => !v)}
          className="text-sm px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800"
        >
          {open ? 'Hide' : 'Start'}
        </button>
      </div>
      <div className="mt-3 text-sm text-gray-600 dark:text-gray-300">
        {children}
      </div>
      {open && (
        <div className="mt-4 text-sm">
          <ol className="list-decimal list-inside space-y-1 text-gray-700 dark:text-gray-200">
            <li>Find a quiet spot and set a gentle intention.</li>
            <li>Follow the steps below at your own pace.</li>
            <li>Notice how you feel—no judgment, just awareness.</li>
          </ol>
        </div>
      )}
    </div>
  );
};

const Recommendations = () => {
  return (
    <section id="recommendations" className="py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-xl md:text-2xl font-semibold">Personalized Practices</h2>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 max-w-2xl">
          Gentle, science‑informed exercises to help you ground, process, and regulate your emotions.
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card icon={Wind} title="Breathing Reset">
            Try 4‑7‑8 breathing. Inhale through your nose for 4, hold for 7, exhale slowly for 8. Repeat 4 cycles.
          </Card>
          <Card icon={BookOpen} title="Reflective Journaling">
            Use prompts like: “What emotion feels strongest right now?” or “What do I need today?” Write for 5 minutes.
          </Card>
          <Card icon={Heart} title="Loving‑Kindness">
            Repeat quietly: “May I be safe. May I be peaceful. May I be kind to myself.” Extend to others when ready.
          </Card>
          <Card icon={Music} title="Mindful Sound Walk">
            Put on calming music or step outside. For 3 minutes, focus only on sounds, letting thoughts pass like clouds.
          </Card>
          <Card icon={Wind} title="Box Breathing">
            Breathe in 4, hold 4, out 4, hold 4. Visualize a calming square. Great for quick grounding.
          </Card>
          <Card icon={BookOpen} title="Gratitude Scan">
            List 3 small things you appreciate today. Notice body sensations as you think of each one.
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Recommendations;
