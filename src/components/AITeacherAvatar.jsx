import React, { useState } from 'react';

const ANNA_PORTRAIT_URL =
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=420&q=90';

export function AITeacherAvatar({
  isSpeaking = false,
  isListening = false,
  isThinking = false,
  size = 'lg',
  darkMode = true
}) {
  const [imgError, setImgError] = useState(false);

  const dims = size === 'sm' ? 'w-11 h-11' : size === 'md' ? 'w-28 h-28' : 'w-36 h-36';
  const ringGrad = isListening
    ? 'from-rose-400 via-rose-500 to-amber-400'
    : 'from-amber-200 via-amber-400 to-amber-700';

  return (
    <div className="relative inline-flex flex-col items-center justify-center shrink-0">
      {(isSpeaking || isListening) && (
        <>
          <span className={`absolute ${dims} rounded-full bg-gradient-to-tr ${ringGrad} opacity-45 animate-pulse-ring`} />
          <span className={`absolute ${dims} rounded-full bg-gradient-to-tr ${ringGrad} opacity-25 animate-pulse-ring`} style={{ animationDelay: '0.6s' }} />
        </>
      )}

      <div className={`relative ${dims} rounded-full p-[3px] bg-gradient-to-tr ${ringGrad} shadow-[0_12px_32px_rgba(229,183,98,0.32)] ${size !== 'sm' ? 'animate-float' : ''}`}>
        <div className="w-full h-full rounded-full overflow-hidden bg-[#121218] flex items-center justify-center relative">
          {!imgError ? (
            <img
              src={ANNA_PORTRAIT_URL}
              alt="Anna AI English Teacher"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-300 to-amber-700 text-black font-extrabold text-xl">
              AI
            </div>
          )}
          {/* Subtle warm studio rim gloss */}
          <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-amber-200/30 pointer-events-none" />
        </div>

        {/* Live Status Dot */}
        <span
          className={`absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full border-2 ${
            darkMode ? 'border-[#101015]' : 'border-white'
          } ${isListening ? 'bg-rose-500 animate-ping' : 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]'}`}
        />
      </div>

      {size !== 'sm' && (isSpeaking || isListening || isThinking) && (
        <div className="mt-3 flex items-center justify-center gap-1.5 h-7">
          {[1, 2, 3, 4, 5].map((n) => (
            <span key={n} className={`wave-bar ${isListening ? 'bg-rose-500' : 'bg-gradient-to-t from-amber-600 to-amber-200'}`} />
          ))}
        </div>
      )}
    </div>
  );
}
