import React from 'react';

const mockData = [
  { day: 'Mon', score: 3 },
  { day: 'Tue', score: 5 },
  { day: 'Wed', score: 4 },
  { day: 'Thu', score: 6 },
  { day: 'Fri', score: 7 },
  { day: 'Sat', score: 5 },
  { day: 'Sun', score: 6 },
];

const MoodTrends = () => {
  const maxScore = 10;

  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <h2 className="text-xl md:text-2xl font-semibold">Mood Trends</h2>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              A simple snapshot of recent check‑ins to encourage reflection.
            </p>
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">
            Scale: 0–10 (higher = brighter mood)
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-gray-900/60 backdrop-blur p-6">
          <div className="grid grid-cols-7 gap-4">
            {mockData.map((d) => (
              <div key={d.day} className="flex flex-col items-center gap-2">
                <div className="h-40 w-8 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden flex items-end">
                  <div
                    className="w-full bg-gradient-to-b from-purple-500 to-blue-500"
                    style={{ height: `${(d.score / maxScore) * 100}%` }}
                    aria-label={`Mood score ${d.score} of ${maxScore} for ${d.day}`}
                  />
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">{d.day}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MoodTrends;
