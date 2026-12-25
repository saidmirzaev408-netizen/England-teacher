import React from 'react';

export function ProgressRing({ percent = 75, size = 112, stroke = 10, darkMode = true }) {
  const radius = (size - stroke) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (Math.min(100, Math.max(0, percent)) / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <defs>
          <linearGradient id="goldRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbe3a8" />
            <stop offset="55%" stopColor="#e5b762" />
            <stop offset="100%" stopColor="#c48e32" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={darkMode ? 'rgba(229, 183, 98, 0.14)' : 'rgba(212, 162, 76, 0.18)'}
          strokeWidth={stroke}
        />
        <circle
          className="progress-ring-circle"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="url(#goldRingGrad)"
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`text-2xl font-extrabold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          {Math.round(percent)}%
        </span>
      </div>
    </div>
  );
}
