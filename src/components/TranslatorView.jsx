import React, { useState } from 'react';
import { Icon } from './Icons';
import { LANGUAGES, PHRASEBOOK, translateText } from '../services/translatorService';
import { SpeechService } from '../services/speechService';

export function TranslatorView({ dark, appState, setAppState }) {
  const [fromLang, setFromLang] = useState('ru');
  const [toLang, setToLang] = useState('uz');
  const [sourceText, setSourceText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [copied, setCopied] = useState(false);
  const [savedToVocab, setSavedToVocab] = useState(false);
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('tutor_translator_history') || '[]');
    } catch (_) {
      return [];
    }
  });

  const fromObj = LANGUAGES.find((l) => l.code === fromLang) || LANGUAGES[0];
  const toObj = LANGUAGES.find((l) => l.code === toLang) || LANGUAGES[2];

  const handleTranslate = async (customText, customFrom, customTo) => {
    const textToRun = (customText !== undefined ? customText : sourceText).trim();
    const f = customFrom || fromLang;
    const t = customTo || toLang;
    if (!textToRun) return;

    setLoading(true);
    setSavedToVocab(false);
    const res = await translateText(textToRun, f, t, {
      apiConfig: appState.apiConfig,
      includeAllThree: true
    });
    setResult(res);
    setLoading(false);

    if (res && res.translated && !res.error) {
      const entry = {
        id: Date.now(),
        from: f,
        to: t,
        source: textToRun,
        translated: res.translated,
        allThree: res.allThree
      };
      setHistory((prev) => {
        const next = [entry, ...prev.filter((h) => h.source !== textToRun || h.to !== t)].slice(0, 8);
        try {
          localStorage.setItem('tutor_translator_history', JSON.stringify(next));
        } catch (_) {}
        return next;
      });
    }
  };

  const handleSwap = () => {
    const oldFrom = fromLang;
    const oldTo = toLang;
    setFromLang(oldTo);
    setToLang(oldFrom);
    if (result && result.translated) {
      setSourceText(result.translated);
      setResult(null);
    }
  };

  const handleVoiceInput = () => {
    if (isListening) {
      SpeechService.stopListening();
      setIsListening(false);
      return;
    }
    const started = SpeechService.startListening({
      lang: fromObj.speechLang,
      onInterim: (txt) => setSourceText(txt),
      onFinal: (finalTxt) => {
        setSourceText(finalTxt);
        setIsListening(false);
        handleTranslate(finalTxt, fromLang, toLang);
      },
      onError: () => setIsListening(false),
      onEnd: () => setIsListening(false)
    });
    if (started) setIsListening(true);
  };

  const handleCopy = () => {
    if (!result?.translated) return;
    navigator.clipboard?.writeText(result.translated);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSaveToFlashcards = () => {
    if (!result?.allThree) return;
    const enText = result.allThree.en || (toLang === 'en' ? result.translated : sourceText);
    const ruText = result.allThree.ru || '';
    const uzText = result.allThree.uz || '';
    const card = {
      id: 'tr-' + Date.now(),
      level: appState.profile.level,
      category: 'Translator',
      en: enText,
      ipa: '',
      ru: [ruText, uzText ? `🇺🇿 ${uzText}` : ''].filter(Boolean).join(' • '),
      example: enText,
      exampleRu: ruText || uzText
    };
    setAppState((prev) => ({ ...prev, customCards: [...(prev.customCards || []), card] }));
    setSavedToVocab(true);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-amber-400/15 border border-amber-400/30 text-amber-300 mb-2">
          🇷🇺 Русский ⇄ 🇬🇧 English ⇄ 🇺🇿 O&apos;zbekcha
        </div>
        <h1 className="text-3xl font-extrabold gold-text">Переводчик / Tarjimon</h1>
        <p className={`text-sm mt-1 ${dark ? 'text-stone-400' : 'text-slate-600'}`}>
          Мгновенный перевод между русским, английским и узбекским языками с озвучкой и добавлением в словарь.
        </p>
      </div>

      <div className={`rounded-[24px] p-5 sm:p-6 ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200 shadow-sm'}`}>
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-amber-500/15">
          <div className="flex items-center gap-1.5 flex-wrap">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  if (lang.code === toLang) setToLang(fromLang);
                  setFromLang(lang.code);
                }}
                className={`px-3.5 py-2 rounded-full text-xs font-bold transition ${
                  fromLang === lang.code ? 'gold-btn' : dark ? 'bg-white/5 text-stone-300 hover:bg-amber-400/15' : 'bg-amber-50 text-slate-700'
                }`}
              >
                {lang.flag} {lang.name}
              </button>
            ))}
          </div>

          <button
            onClick={handleSwap}
            className={`px-4 py-2 rounded-full text-xs font-extrabold border transition hover:scale-105 ${
              dark ? 'bg-[#181820] border-amber-400/30 text-amber-300' : 'bg-amber-50 border-amber-300 text-amber-900'
            }`}
          >
            ⇄ Swap
          </button>

          <div className="flex items-center gap-1.5 flex-wrap">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  if (lang.code === fromLang) setFromLang(toLang);
                  setToLang(lang.code);
                }}
                className={`px-3.5 py-2 rounded-full text-xs font-bold transition ${
                  toLang === lang.code ? 'gold-btn' : dark ? 'bg-white/5 text-stone-300 hover:bg-amber-400/15' : 'bg-amber-50 text-slate-700'
                }`}
              >
                {lang.flag} {lang.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className={`rounded-2xl p-4 border flex flex-col justify-between min-h-[210px] ${dark ? 'bg-[#0e0e13] border-amber-500/15' : 'bg-amber-50/40 border-amber-200'}`}>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold opacity-75">{fromObj.flag} {fromObj.name}</span>
                {sourceText && (
                  <button onClick={() => { setSourceText(''); setResult(null); }} className="text-xs opacity-60 hover:opacity-100">
                    Очистить ✕
                  </button>
                )}
              </div>
              <textarea
                rows="4"
                value={sourceText}
                onChange={(e) => setSourceText(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) handleTranslate(); }}
                placeholder="Введите текст на русском, английском или узбекском..."
                className="w-full bg-transparent resize-none text-base font-medium focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-amber-500/10">
              <div className="flex items-center gap-2">
                <button onClick={handleVoiceInput} className={`p-2.5 rounded-full transition ${isListening ? 'bg-rose-600 text-white animate-pulse' : dark ? 'bg-white/5 text-amber-300 border border-amber-400/25' : 'bg-white text-amber-700 shadow-sm'}`}>
                  <Icon name="Mic" className="w-4 h-4" />
                </button>
                {sourceText && (
                  <button onClick={() => SpeechService.speakText(sourceText, fromObj.speechLang, appState.audioSettings.rate)} className={`p-2.5 rounded-full ${dark ? 'bg-white/5 text-amber-300 border border-amber-400/25' : 'bg-white text-amber-700 shadow-sm'}`}>
                    <Icon name="Volume2" className="w-4 h-4" />
                  </button>
                )}
              </div>

              <button onClick={() => handleTranslate()} disabled={loading || !sourceText.trim()} className="gold-btn px-5 py-2.5 rounded-full text-xs font-extrabold disabled:opacity-50">
                {loading ? 'Перевожу...' : 'Перевести / Tarjima'}
              </button>
            </div>
          </div>

          <div className={`rounded-2xl p-4 border flex flex-col justify-between min-h-[210px] ${dark ? 'bg-amber-400/5 border-amber-400/30' : 'bg-amber-50 border-amber-300'}`}>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-amber-400">{toObj.flag} {toObj.name}</span>
                {result?.source && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400/15 text-amber-300">{result.source}</span>
                )}
              </div>

              {loading ? (
                <div className="text-sm opacity-60 py-6">Выполняется перевод...</div>
              ) : result?.error ? (
                <div className="text-xs text-rose-400 py-4">{result.error}</div>
              ) : result?.translated ? (
                <div className="text-lg font-bold leading-relaxed">{result.translated}</div>
              ) : (
                <div className="text-sm opacity-45 py-6">Здесь появится перевод... / Tarjima shu yerda chiqadi...</div>
              )}
            </div>

            {result?.translated && (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-amber-500/15">
                <div className="flex items-center gap-2">
                  <button onClick={() => SpeechService.speakText(result.translated, toObj.speechLang, appState.audioSettings.rate)} className="gold-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-extrabold">
                    <Icon name="Volume2" className="w-3.5 h-3.5" />
                    <span>Озвучить</span>
                  </button>
                  <button onClick={handleCopy} className={`px-3.5 py-2 rounded-full text-xs font-bold border ${dark ? 'border-amber-400/25 bg-black/40 text-amber-200' : 'border-amber-300 bg-white'}`}>
                    {copied ? 'Скопировано ✓' : 'Копировать'}
                  </button>
                </div>

                <button onClick={handleSaveToFlashcards} disabled={savedToVocab} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold text-amber-300 bg-amber-400/15 border border-amber-400/30 hover:bg-amber-400/25 disabled:opacity-60">
                  <Icon name="Plus" className="w-3.5 h-3.5" />
                  <span>{savedToVocab ? 'В словаре ✓' : 'В словарь'}</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {result?.allThree && (
          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3">
            {LANGUAGES.map((lang) => (
              <div key={lang.code} className={`p-3.5 rounded-2xl border flex items-start justify-between gap-2 ${dark ? 'bg-[#0e0e13] border-amber-500/20' : 'bg-white border-amber-200'}`}>
                <div>
                  <div className="text-[11px] font-bold text-amber-400 mb-1">{lang.flag} {lang.name}</div>
                  <div className="text-sm font-bold">{result.allThree[lang.code] || '—'}</div>
                </div>
                {result.allThree[lang.code] && (
                  <button onClick={() => SpeechService.speakText(result.allThree[lang.code], lang.speechLang, appState.audioSettings.rate)} className="p-1.5 rounded-lg text-amber-400 hover:bg-amber-400/15 shrink-0">
                    <Icon name="Volume2" className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className={`lg:col-span-8 rounded-[24px] p-6 ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200 shadow-sm'}`}>
          <h2 className="text-lg font-extrabold mb-4">Полезный разговорник (RU • EN • UZ)</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PHRASEBOOK.map((p, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setSourceText(p[fromLang]);
                  setResult({ translated: p[toLang], allThree: { ru: p.ru, en: p.en, uz: p.uz }, source: 'Phrasebook' });
                }}
                className={`text-left p-3.5 rounded-2xl border transition hover:border-amber-400/60 ${dark ? 'bg-[#0e0e13] border-amber-500/15' : 'bg-amber-50/40 border-amber-200'}`}
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400 mb-1">{p.category}</div>
                <div className="text-xs font-bold">🇷🇺 {p.ru}</div>
                <div className="text-xs font-semibold text-amber-300 mt-0.5">🇬🇧 {p.en}</div>
                <div className="text-xs opacity-75 mt-0.5">🇺🇿 {p.uz}</div>
              </button>
            ))}
          </div>
        </div>

        <div className={`lg:col-span-4 rounded-[24px] p-6 ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200 shadow-sm'}`}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-extrabold">История переводов</h2>
            {history.length > 0 && (
              <button onClick={() => { setHistory([]); localStorage.removeItem('tutor_translator_history'); }} className="text-xs text-rose-400 hover:underline font-semibold">
                Очистить
              </button>
            )}
          </div>
          {history.length === 0 ? (
            <p className={`text-xs ${dark ? 'text-stone-400' : 'text-slate-500'}`}>Ваши последние переводы будут сохраняться здесь.</p>
          ) : (
            <div className="space-y-2.5">
              {history.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setFromLang(item.from);
                    setToLang(item.to);
                    setSourceText(item.source);
                    setResult({ translated: item.translated, allThree: item.allThree, source: 'History' });
                  }}
                  className={`w-full text-left p-3 rounded-2xl border text-xs transition hover:border-amber-400/50 ${dark ? 'bg-[#0e0e13] border-amber-500/15' : 'bg-amber-50/40 border-amber-200'}`}
                >
                  <div className="font-bold text-amber-400 uppercase text-[10px]">{item.from} → {item.to}</div>
                  <div className="font-semibold truncate mt-0.5">{item.source}</div>
                  <div className="text-amber-200 font-bold truncate mt-0.5">{item.translated}</div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
