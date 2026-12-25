import React, { useState } from 'react';
import { Icon } from './Icons';
import { LANGUAGES, translateText } from '../services/translatorService';
import { SpeechService } from '../services/speechService';

export function QuickTranslatorWidget({ dark, appState, isOpen, onToggle, onOpenFull }) {
  const [fromLang, setFromLang] = useState('en');
  const [toLang, setToLang] = useState('uz');
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleQuickTranslate = async (e) => {
    if (e) e.preventDefault();
    if (!text.trim()) return;
    setLoading(true);
    const res = await translateText(text.trim(), fromLang, toLang, {
      apiConfig: appState.apiConfig,
      includeAllThree: true
    });
    setResult(res);
    setLoading(false);
  };

  const handleSwap = () => {
    const oldFrom = fromLang;
    setFromLang(toLang);
    setToLang(oldFrom);
    if (result?.translated) {
      setText(result.translated);
      setResult(null);
    }
  };

  return (
    <div className="relative">
      {/* Sleek Top-Right Pill Button */}
      <button
        onClick={onToggle}
        title="Tezkor tarjimon: English • O‘zbekcha • Русский"
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold border whitespace-nowrap transition ${
          isOpen
            ? 'gold-btn border-transparent'
            : dark
            ? 'bg-[#141419] border-amber-400/35 text-amber-200 hover:border-amber-400/70 hover:bg-amber-400/10'
            : 'bg-white border-amber-300 text-amber-900 hover:bg-amber-50'
        }`}
      >
        <Icon name="Languages" className="w-3.5 h-3.5 shrink-0" />
        <span>EN • UZ • RU</span>
      </button>

      {/* Floating Luxury Quick Translator Popover */}
      {isOpen && (
        <div
          className={`absolute right-0 top-11 w-[330px] sm:w-[370px] rounded-[22px] p-4 border shadow-2xl z-50 animate-fade-in ${
            dark ? 'auth-glass-card' : 'bg-white border-amber-200 shadow-xl'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-xs font-extrabold gold-text">
              <Icon name="Languages" className="w-4 h-4 text-amber-400" />
              <span>English • O‘zbekcha • Русский</span>
            </div>
            <button onClick={onToggle} className="p-1 rounded-full hover:bg-amber-400/15 text-stone-400 hover:text-white">
              <Icon name="X" className="w-4 h-4" />
            </button>
          </div>

          {/* Language Direction Selector */}
          <div className="flex items-center justify-between gap-1.5 mb-3">
            <select
              value={fromLang}
              onChange={(e) => {
                const v = e.target.value;
                if (v === toLang) setToLang(fromLang);
                setFromLang(v);
              }}
              className={`flex-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border focus:outline-none ${
                dark ? 'bg-[#14131a] border-amber-500/25 text-stone-100' : 'bg-amber-50 border-amber-200 text-slate-800'
              }`}
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>{l.flag} {l.name}</option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleSwap}
              className="px-2.5 py-1.5 rounded-xl text-xs font-extrabold border border-amber-400/30 text-amber-300 hover:bg-amber-400/15"
              title="Swap"
            >
              ⇄
            </button>

            <select
              value={toLang}
              onChange={(e) => {
                const v = e.target.value;
                if (v === fromLang) setFromLang(toLang);
                setToLang(v);
              }}
              className={`flex-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border focus:outline-none ${
                dark ? 'bg-[#14131a] border-amber-500/25 text-stone-100' : 'bg-amber-50 border-amber-200 text-slate-800'
              }`}
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>{l.flag} {l.name}</option>
              ))}
            </select>
          </div>

          {/* Input + Submit */}
          <form onSubmit={handleQuickTranslate} className="space-y-2.5">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="So‘z yoki gap yozing..."
                className={`flex-1 px-3.5 py-2.5 rounded-xl text-xs border focus:outline-none focus:ring-2 focus:ring-amber-400/40 ${
                  dark ? 'bg-[#14131a] border-amber-500/20 text-white placeholder-stone-500' : 'bg-amber-50/50 border-amber-200'
                }`}
              />
              <button
                type="submit"
                disabled={loading || !text.trim()}
                className="gold-btn px-3.5 py-2.5 rounded-xl text-xs font-extrabold disabled:opacity-50 shrink-0"
              >
                {loading ? '...' : 'Tarjima'}
              </button>
            </div>
          </form>

          {/* 3-Language Result Box */}
          {result?.error && <div className="mt-3 text-xs text-rose-400">{result.error}</div>}
          {result?.allThree && (
            <div className="mt-3 space-y-2">
              {LANGUAGES.map((lang) => (
                <div
                  key={lang.code}
                  className={`px-3 py-2 rounded-xl border flex items-center justify-between gap-2 ${
                    lang.code === toLang
                      ? dark ? 'bg-amber-400/15 border-amber-400/40' : 'bg-amber-50 border-amber-300'
                      : dark ? 'bg-[#131319] border-amber-500/15' : 'bg-slate-50 border-amber-100'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold text-amber-400">{lang.flag} {lang.name}</div>
                    <div className="text-xs font-bold break-words">{result.allThree[lang.code] || '—'}</div>
                  </div>
                  {result.allThree[lang.code] && (
                    <button
                      type="button"
                      onClick={() => SpeechService.speakText(result.allThree[lang.code], lang.speechLang, appState.audioSettings?.rate || 1.0)}
                      className="p-1.5 rounded-lg text-amber-400 hover:bg-amber-400/15 shrink-0"
                      title="Ovozli eshitish"
                    >
                      <Icon name="Volume2" className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Footer link to full Translator page */}
          <div className="mt-3 pt-2.5 border-t border-amber-500/15 flex items-center justify-between text-[11px]">
            <span className="opacity-60">3 tilda tezkor tarjima</span>
            <button
              type="button"
              onClick={() => {
                onToggle();
                onOpenFull();
              }}
              className="font-bold text-amber-400 hover:underline"
            >
              To‘liq tarjimon →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

