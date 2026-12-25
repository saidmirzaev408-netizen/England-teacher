import React, { useMemo, useState } from 'react';
import { Icon } from './Icons';
import { UNITS, CEFR_LEVELS, IRREGULAR_VERBS, TENSE_COMPARISON, TENSE_QUIZ } from '../data/unitsData';
import { SpeechService } from '../services/speechService';

export function UnitsView({ dark, appState, setAppState, openTutorWithPrompt }) {
  const [section, setSection] = useState('units'); // 'units' | 'tenses'
  const [selectedLevel, setSelectedLevel] = useState('ALL'); // 'ALL' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'
  const [activeUnit, setActiveUnit] = useState(null);
  const [unitMode, setUnitMode] = useState('table'); // 'table' | 'drill'
  const [tenseTab, setTenseTab] = useState('present'); // 'present' | 'past' | 'compare' | 'quiz'

  // Memorization drill state
  const [drillIdx, setDrillIdx] = useState(0);
  const [drillSelected, setDrillSelected] = useState(null);
  const [drillScore, setDrillScore] = useState(0);

  // Tense quiz state
  const [quizAnswers, setQuizAnswers] = useState({});

  const memorizedIds = appState.memorizedUnitWordIds || [];
  const rate = appState.audioSettings?.rate || 1.0;

  const toggleMemorized = (wordId) => {
    setAppState((prev) => {
      const current = prev.memorizedUnitWordIds || [];
      const exists = current.includes(wordId);
      return {
        ...prev,
        memorizedUnitWordIds: exists ? current.filter((id) => id !== wordId) : [...current, wordId]
      };
    });
  };

  const totalUnitWords = useMemo(() => UNITS.reduce((acc, u) => acc + u.words.length, 0), []);
  const visibleUnits = useMemo(
    () => (selectedLevel === 'ALL' ? UNITS : UNITS.filter((u) => u.level === selectedLevel)),
    [selectedLevel]
  );
  const sameLevelUnits = useMemo(
    () => (activeUnit ? UNITS.filter((u) => u.level === activeUnit.level) : []),
    [activeUnit]
  );

  const drillChoices = useMemo(() => {
    if (!activeUnit) return [];
    const word = activeUnit.words[drillIdx % activeUnit.words.length];
    const others = activeUnit.words
      .filter((w) => w.id !== word.id)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
    return [word, ...others].sort((a, b) => a.en.localeCompare(b.en));
  }, [activeUnit, drillIdx]);

  const handleDrillPick = (picked) => {
    if (drillSelected) return;
    const correctWord = activeUnit.words[drillIdx % activeUnit.words.length];
    setDrillSelected(picked.id);
    if (picked.id === correctWord.id) {
      setDrillScore((s) => s + 1);
      if (!memorizedIds.includes(correctWord.id)) {
        toggleMemorized(correctWord.id);
      }
      SpeechService.speakText(correctWord.en, 'en-US', rate);
    }
  };

  const nextDrill = () => {
    setDrillSelected(null);
    setDrillIdx((i) => i + 1);
  };

  const quizCorrectCount = Object.entries(quizAnswers).filter(
    ([idx, ans]) => TENSE_QUIZ[Number(idx)]?.correct === ans
  ).length;

  const ordinalUz = (n) => `${n}-Unit`;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header & Main Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-amber-400/15 border border-amber-400/30 text-amber-300 mb-2">
            ★ All CEFR Levels: A1 • A2 • B1 • B2 • C1 • C2 ({UNITS.length} Units)
          </div>
          <h1 className="text-3xl font-extrabold gold-text">A1–C2 Юниты (Таблица) &amp; Present / Past Simple</h1>
          <p className={`text-sm mt-1 ${dark ? 'text-stone-400' : 'text-slate-600'}`}>
            Barcha darajalar bo‘yicha {UNITS.length} ta Unit (<strong>{memorizedIds.length} / {totalUnitWords}</strong> so‘z yodlandi) + <strong>Present Simple</strong> va <strong>Past Simple</strong>.
          </p>
        </div>

        <div className={`inline-flex p-1.5 rounded-full border ${dark ? 'bg-[#121218] border-amber-500/20' : 'bg-white border-amber-200'}`}>
          <button
            onClick={() => { setSection('units'); setActiveUnit(null); }}
            className={`px-4 py-2 rounded-full text-xs font-extrabold transition whitespace-nowrap ${section === 'units' ? 'gold-btn' : dark ? 'text-stone-300 hover:text-amber-200' : 'text-slate-700'
              }`}
          >
            📋 A1–C2 Units ({UNITS.length})
          </button>
          <button
            onClick={() => { setSection('tenses'); setActiveUnit(null); }}
            className={`px-4 py-2 rounded-full text-xs font-extrabold transition whitespace-nowrap ${section === 'tenses' ? 'gold-btn' : dark ? 'text-stone-300 hover:text-amber-200' : 'text-slate-700'
              }`}
          >
            ⚡ Present &amp; Past Simple
          </button>
        </div>
      </div>

      {/* ==================== SECTION 1: SEQUENTIAL UNITS TABLE (A1, A2, B1, B2, C1, C2) ==================== */}
      {section === 'units' && !activeUnit && (
        <div className="space-y-4">
          {/* CEFR Level Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {CEFR_LEVELS.map((lvl) => {
              const count = lvl === 'ALL' ? UNITS.length : UNITS.filter((u) => u.level === lvl).length;
              const isActive = selectedLevel === lvl;
              return (
                <button
                  key={lvl}
                  onClick={() => setSelectedLevel(lvl)}
                  className={`px-4 py-2 rounded-full text-xs font-extrabold transition ${isActive
                      ? 'gold-btn'
                      : dark
                        ? 'bg-[#14141a] border border-amber-500/20 text-stone-300 hover:border-amber-400/50 hover:text-amber-200'
                        : 'bg-white border border-amber-200 text-slate-700 hover:bg-amber-50'
                    }`}
                >
                  {lvl === 'ALL' ? `Barchasi (${count})` : `${lvl} (${count} unit)`}
                </button>
              );
            })}
          </div>

          <div className={`rounded-[24px] overflow-hidden ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200 shadow-sm'}`}>
            <div className={`px-6 py-4 border-b flex flex-wrap items-center justify-between gap-2 ${dark ? 'border-amber-500/15 bg-[#101016]' : 'border-amber-100 bg-amber-50/50'}`}>
              <div className="font-extrabold text-sm flex items-center gap-2">
                <Icon name="BookOpen" className="w-4 h-4 text-amber-400" />
                <span>
                  {selectedLevel === 'ALL'
                    ? `Barcha darajalar (A1–C2) — ${visibleUnits.length} ta Unit`
                    : `${selectedLevel} daraja — 1-Unit → ${visibleUnits.length}-Unit`}
                </span>
              </div>
              <span className="text-xs font-bold text-amber-400">
                Umumiy progres: {Math.round((memorizedIds.length / Math.max(1, totalUnitWords)) * 100)}%
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className={`text-[11px] uppercase tracking-wider border-b ${dark ? 'bg-black/40 border-amber-500/15 text-amber-300/85' : 'bg-amber-50/70 border-amber-200 text-amber-900'}`}>
                    <th className="py-3.5 px-5 font-extrabold">№ / Unit</th>
                    <th className="py-3.5 px-5 font-extrabold">Mavzu (EN / RU / UZ)</th>
                    <th className="py-3.5 px-4 font-extrabold">Yo‘nalish</th>
                    <th className="py-3.5 px-4 font-extrabold">Daraja</th>
                    <th className="py-3.5 px-4 font-extrabold">Yodlash progresi</th>
                    <th className="py-3.5 px-5 font-extrabold text-right">Amallar</th>
                  </tr>
                </thead>
                <tbody className={`divide-y text-sm ${dark ? 'divide-amber-500/10' : 'divide-amber-100'}`}>
                  {visibleUnits.map((unit) => {
                    const doneCount = unit.words.filter((w) => memorizedIds.includes(w.id)).length;
                    const pct = Math.round((doneCount / unit.words.length) * 100);
                    const isDone = doneCount === unit.words.length;
                    return (
                      <tr
                        key={unit.id}
                        className={`transition ${dark ? 'hover:bg-amber-400/[0.06]' : 'hover:bg-amber-50/60'}`}
                      >
                        <td className="py-4 px-5 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <span className={`w-9 h-9 rounded-xl font-extrabold text-xs flex items-center justify-center shrink-0 ${isDone ? 'bg-emerald-500 text-white' : 'gold-btn'}`}>
                              {unit.number}
                            </span>
                            <div>
                              <div className="font-extrabold text-sm">{ordinalUz(unit.number)}</div>
                              <div className={`text-[11px] ${dark ? 'text-stone-400' : 'text-slate-500'}`}>{unit.words.length} ta so‘z</div>
                            </div>
                          </div>
                        </td>

                        <td className="py-4 px-5 min-w-[240px]">
                          <div className="font-extrabold text-sm">{unit.title}</div>
                          <div className="text-xs text-amber-300/90 mt-0.5">🇷🇺 {unit.ruTitle}</div>
                          <div className={`text-[11px] ${dark ? 'text-stone-400' : 'text-slate-500'}`}>🇺🇿 {unit.uzTitle}</div>
                        </td>

                        <td className="py-4 px-4 whitespace-nowrap">
                          <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-amber-400/15 border border-amber-400/30 text-amber-300">
                            {unit.tenseTag}
                          </span>
                        </td>

                        <td className="py-4 px-4 whitespace-nowrap">
                          <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${dark ? 'bg-white/5 text-stone-200' : 'bg-amber-50 text-amber-900'}`}>
                            {unit.level}
                          </span>
                        </td>

                        <td className="py-4 px-4 min-w-[165px]">
                          <div className="flex items-center justify-between text-[11px] font-bold mb-1">
                            <span className={isDone ? 'text-emerald-400' : 'text-amber-300'}>{doneCount} / {unit.words.length}</span>
                            <span className="opacity-70">{pct}%</span>
                          </div>
                          <div className={`h-2 rounded-full overflow-hidden ${dark ? 'bg-white/10' : 'bg-amber-100'}`}>
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${isDone ? 'bg-emerald-400' : 'bg-gradient-to-r from-amber-600 via-amber-400 to-amber-200'}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </td>

                        <td className="py-4 px-5 whitespace-nowrap text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              onClick={() => { setActiveUnit(unit); setUnitMode('table'); }}
                              className="gold-btn px-4 py-2 rounded-full text-xs font-extrabold inline-flex items-center gap-1.5"
                            >
                              <span>Ochish</span>
                              <Icon name="ArrowRight" className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => { setActiveUnit(unit); setUnitMode('drill'); setDrillIdx(0); setDrillScore(0); setDrillSelected(null); }}
                              className={`px-3.5 py-2 rounded-full text-xs font-bold border transition ${dark ? 'border-amber-400/30 text-amber-300 hover:bg-amber-400/15' : 'border-amber-300 text-amber-900 hover:bg-amber-50'
                                }`}
                            >
                              Test
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ==================== ACTIVE UNIT STUDY ROOM (WORD TABLE + DRILL) ==================== */}
      {section === 'units' && activeUnit && (
        <div className="space-y-5 animate-fade-in">
          {/* Quick Sequential Unit Bar (1-Unit, 2-Unit, 3-Unit...) */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => setActiveUnit(null)}
              className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 hover:underline"
            >
              <Icon name="ArrowLeft" className="w-4 h-4" />
              <span>Barcha Unitlar jadvaliga qaytish</span>
            </button>

            <div className="flex flex-wrap items-center gap-1.5">
              {sameLevelUnits.map((u) => (
                <button
                  key={u.id}
                  onClick={() => { setActiveUnit(u); setDrillIdx(0); setDrillSelected(null); }}
                  className={`px-3 py-1.5 rounded-full text-xs font-extrabold transition ${activeUnit.id === u.id ? 'gold-btn' : dark ? 'bg-white/5 text-stone-300 hover:bg-amber-400/15' : 'bg-amber-50 text-amber-900'
                    }`}
                >
                  {u.level} • {u.number}-Unit
                </button>
              ))}
            </div>
          </div>

          {/* Unit Banner */}
          <div className={`rounded-[24px] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${dark ? 'luxury-hero-dark' : 'hero-gradient-light border border-amber-200'}`}>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="gold-btn px-3 py-1 rounded-full text-xs font-extrabold">{ordinalUz(activeUnit.number)}</span>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-400/15 border border-amber-400/30 text-amber-300">{activeUnit.tenseTag}</span>
                <span className="text-xs font-bold opacity-75">{activeUnit.level}</span>
              </div>
              <h2 className="text-2xl font-extrabold">{activeUnit.title}</h2>
              <p className={`text-xs mt-1 ${dark ? 'text-stone-300' : 'text-slate-600'}`}>
                🇷🇺 {activeUnit.ruTitle} • 🇺🇿 {activeUnit.uzTitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setUnitMode('table')}
                className={`px-4 py-2 rounded-full text-xs font-extrabold ${unitMode === 'table' ? 'gold-btn' : dark ? 'bg-white/5 text-stone-300' : 'bg-white border border-amber-200'}`}
              >
                📋 So‘zlar jadvali
              </button>
              <button
                onClick={() => { setUnitMode('drill'); setDrillIdx(0); setDrillScore(0); setDrillSelected(null); }}
                className={`px-4 py-2 rounded-full text-xs font-extrabold ${unitMode === 'drill' ? 'gold-btn' : dark ? 'bg-white/5 text-stone-300' : 'bg-white border border-amber-200'}`}
              >
                🎯 Yodlash testi
              </button>
              <button
                onClick={() => openTutorWithPrompt(`Потренируй со мной слова из Unit ${activeUnit.number} (${activeUnit.title}): ${activeUnit.words.slice(0, 5).map((w) => w.en).join(', ')}`)}
                className={`px-4 py-2 rounded-full text-xs font-bold border ${dark ? 'border-amber-400/35 text-amber-300 hover:bg-amber-400/15' : 'border-amber-300 text-amber-900'}`}
              >
                🎙 Anna AI bilan mashq
              </button>
            </div>
          </div>

          {unitMode === 'table' ? (
            /* CLEAN NUMBERED WORD TABLE (1, 2, 3...) */
            <div className={`rounded-[24px] overflow-hidden ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200 shadow-sm'}`}>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className={`text-[11px] uppercase tracking-wider border-b ${dark ? 'bg-black/40 border-amber-500/15 text-amber-300/85' : 'bg-amber-50/70 border-amber-200 text-amber-900'}`}>
                      <th className="py-3.5 px-4 font-extrabold w-12">№</th>
                      <th className="py-3.5 px-4 font-extrabold">🇬🇧 English &amp; IPA</th>
                      <th className="py-3.5 px-4 font-extrabold">🇷🇺 Русский</th>
                      <th className="py-3.5 px-4 font-extrabold">🇺🇿 O‘zbekcha</th>
                      <th className="py-3.5 px-4 font-extrabold">Misol (Example)</th>
                      <th className="py-3.5 px-4 font-extrabold text-center">Ovoz</th>
                      <th className="py-3.5 px-4 font-extrabold text-right">Holat</th>
                    </tr>
                  </thead>
                  <tbody className={`divide-y text-xs sm:text-sm ${dark ? 'divide-amber-500/10' : 'divide-amber-100'}`}>
                    {activeUnit.words.map((w, idx) => {
                      const mastered = memorizedIds.includes(w.id);
                      return (
                        <tr
                          key={w.id}
                          className={`transition ${mastered
                              ? dark ? 'bg-emerald-500/[0.07]' : 'bg-emerald-50/60'
                              : dark ? 'hover:bg-amber-400/[0.05]' : 'hover:bg-amber-50/50'
                            }`}
                        >
                          <td className="py-3.5 px-4 font-extrabold text-amber-400">{idx + 1}</td>
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <div className="font-extrabold text-amber-300">{w.en}</div>
                            <div className="text-[11px] font-mono opacity-60">{w.ipa}</div>
                          </td>
                          <td className="py-3.5 px-4 font-semibold">{w.ru}</td>
                          <td className="py-3.5 px-4 font-semibold text-amber-100/90">{w.uz}</td>
                          <td className="py-3.5 px-4 max-w-xs">
                            <button
                              onClick={() => SpeechService.speakText(w.example, 'en-US', rate)}
                              className={`text-left text-xs hover:text-amber-300 transition ${dark ? 'text-stone-300' : 'text-slate-600'}`}
                              title="Bosib misolni eshiting"
                            >
                              «{w.example}»
                            </button>
                          </td>
                          <td className="py-3.5 px-4 text-center">
                            <button
                              onClick={() => SpeechService.speakText(w.en, 'en-US', rate)}
                              className="gold-btn p-2 rounded-xl inline-flex items-center justify-center"
                              title="So‘zni eshitish"
                            >
                              <Icon name="Volume2" className="w-4 h-4" />
                            </button>
                          </td>
                          <td className="py-3.5 px-4 text-right whitespace-nowrap">
                            <button
                              onClick={() => toggleMemorized(w.id)}
                              className={`px-3 py-1.5 rounded-full text-[11px] font-extrabold border transition ${mastered
                                  ? 'bg-emerald-500 border-emerald-400 text-white'
                                  : dark ? 'bg-white/5 border-amber-400/30 text-amber-200 hover:bg-amber-400/15' : 'bg-amber-50 border-amber-300 text-amber-900'
                                }`}
                            >
                              {mastered ? '✓ Yodlandi' : 'Yodladim'}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            /* Memorization Quiz Drill */
            <div className={`max-w-2xl mx-auto rounded-[26px] p-6 sm:p-8 text-center space-y-5 ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200 shadow-lg'}`}>
              {(() => {
                const currentWord = activeUnit.words[drillIdx % activeUnit.words.length];
                return (
                  <>
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-amber-400">Savol {(drillIdx % activeUnit.words.length) + 1} / {activeUnit.words.length}</span>
                      <span className="text-emerald-400">To‘g‘ri javoblar: {drillScore}</span>
                    </div>
                    <div className="py-4 space-y-2">
                      <div className="text-xs uppercase tracking-wider opacity-60">Inglizcha tarjimasini toping:</div>
                      <div className="text-2xl sm:text-3xl font-extrabold gold-text">🇷🇺 {currentWord.ru}</div>
                      <div className="text-lg font-bold text-amber-100/85">🇺🇿 {currentWord.uz}</div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {drillChoices.map((ch) => {
                        const isPicked = drillSelected === ch.id;
                        const isCorrect = ch.id === currentWord.id;
                        let style = dark
                          ? 'bg-[#14141a] border-amber-500/20 hover:border-amber-400/60'
                          : 'bg-amber-50/40 border-amber-200 hover:border-amber-400';
                        if (drillSelected) {
                          if (isCorrect) style = 'bg-emerald-500/20 border-emerald-400 text-emerald-300';
                          else if (isPicked) style = 'bg-rose-500/20 border-rose-500 text-rose-300';
                        }
                        return (
                          <button
                            key={ch.id}
                            onClick={() => handleDrillPick(ch)}
                            className={`p-4 rounded-2xl border text-sm font-extrabold transition ${style}`}
                          >
                            {ch.en}
                          </button>
                        );
                      })}
                    </div>

                    {drillSelected && (
                      <div className="pt-3 space-y-3">
                        <div className="text-xs text-stone-300">Misol: <strong>«{currentWord.example}»</strong></div>
                        <button onClick={nextDrill} className="gold-btn px-6 py-2.5 rounded-full text-xs font-extrabold">
                          Keyingi so‘z →
                        </button>
                      </div>
                    )}
                  </>
                );
              })()}
            </div>
          )}
        </div>
      )}

      {/* ==================== SECTION 2: PRESENT SIMPLE & PAST SIMPLE MASTERCLASS ==================== */}
      {section === 'tenses' && (
        <div className="space-y-5 animate-fade-in">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'present', label: '1. Present Simple' },
              { id: 'past', label: '2. Past Simple' },
              { id: 'compare', label: '3. Taqqoslash (Jadval)' },
              { id: 'quiz', label: `4. Interaktiv Test (${TENSE_QUIZ.length} savol)` }
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTenseTab(t.id)}
                className={`px-4 py-2 rounded-full text-xs font-extrabold transition ${tenseTab === t.id ? 'gold-btn' : dark ? 'bg-[#14141a] border border-amber-500/20 text-stone-300 hover:border-amber-400/50' : 'bg-white border border-amber-200 text-slate-700'
                  }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* TAB 1: PRESENT SIMPLE */}
          {tenseTab === 'present' && (
            <div className={`rounded-[24px] p-6 sm:p-7 space-y-4 ${dark ? 'luxury-hero-dark' : 'hero-gradient-light border border-amber-200'}`}>
              <span className="gold-btn px-3 py-1 rounded-full text-xs font-extrabold">Hozirgi oddiy zamon • Настоящее простое</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold">Present Simple</h2>
              <p className={`text-sm leading-relaxed ${dark ? 'text-stone-300' : 'text-slate-700'}`}>
                <strong>🇷🇺 По-русски:</strong> Используется для регулярных действий, привычек и постоянных фактов. После <strong>he, she, it</strong> к глаголу всегда добавляется <strong>-s / -es</strong>!<br />
                <strong>🇺🇿 O‘zbekcha:</strong> Har kuni takrorlanadigan odatlar va doimiy faktlar uchun ishlatiladi. <strong>He / She / It</strong> bilan fe’l oxiriga <strong>-s / -es</strong> qo‘shiladi!
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                {[
                  { badge: '+ Darak (Утверждение)', formula: 'I/You/We/They + V1\nHe/She/It + V1 + s/es', ex: 'She works every day.', tr: 'Она работает каждый день / U har kuni ishlaydi' },
                  { badge: '− Inkor (Отрицание)', formula: "I/You/We/They + don't + V1\nHe/She/It + doesn't + V1", ex: "He doesn't drink coffee.", tr: 'Он не пьёт кофе / U qahva ichmaydi' },
                  { badge: '? Savol (Вопрос)', formula: 'Do + I/you/we/they + V1?\nDoes + he/she/it + V1?', ex: 'Do you speak English?', tr: 'Ты говоришь по-английски? / Inglizcha gapirasizmi?' }
                ].map((card, i) => (
                  <div key={i} className={`p-4 rounded-2xl border space-y-2.5 ${dark ? 'bg-[#0e0e13]/90 border-amber-400/25' : 'bg-white border-amber-200'}`}>
                    <div className="text-xs font-extrabold text-amber-400">{card.badge}</div>
                    <pre className="text-xs font-mono whitespace-pre-wrap text-amber-100 bg-black/40 p-2.5 rounded-xl">{card.formula}</pre>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <div>
                        <div className="text-sm font-bold text-white">{card.ex}</div>
                        <div className="text-[11px] text-stone-400 mt-0.5">{card.tr}</div>
                      </div>
                      <button onClick={() => SpeechService.speakText(card.ex, 'en-US', rate)} className="gold-btn p-2 rounded-xl shrink-0">
                        <Icon name="Volume2" className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="text-xs font-extrabold text-amber-400">Kalit so‘zlar (Маркеры):</span>
                {['always (har doim)', 'usually (odatda)', 'often (tez-tez)', 'every day (har kuni)', 'sometimes (ba’zan)', 'never (hech qachon)'].map((s) => (
                  <span key={s} className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-400/15 border border-amber-400/30 text-amber-200">{s}</span>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: PAST SIMPLE */}
          {tenseTab === 'past' && (
            <div className="space-y-5">
              <div className={`rounded-[24px] p-6 sm:p-7 space-y-4 ${dark ? 'luxury-hero-dark' : 'hero-gradient-light border border-amber-200'}`}>
                <span className="gold-btn px-3 py-1 rounded-full text-xs font-extrabold">O‘tgan oddiy zamon • Прошедшее простое</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold">Past Simple</h2>
                <p className={`text-sm leading-relaxed ${dark ? 'text-stone-300' : 'text-slate-700'}`}>
                  <strong>🇷🇺 По-русски:</strong> Завершённые действия в прошлом (yesterday, last week). К правильным глаголам добавляем <strong>-ed</strong>, для неправильных берём <strong>V2</strong> (go → went).<br />
                  <strong>🇺🇿 O‘zbekcha:</strong> O‘tgan zamonda tugagan harakatlar uchun. To‘g‘ri fe’llarga <strong>-ed</strong>, noto‘g‘ri fe’llarning esa <strong>2-shakli (V2)</strong> olinadi.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                  {[
                    { badge: '+ Darak (Утверждение)', formula: 'Subject + V2 (или V + ed)', ex: 'I went to London yesterday.', tr: 'Вчера я ездил в Лондон / Kecha Londonga bordim' },
                    { badge: '− Inkor (Отрицание)', formula: "Subject + didn't + V1 (1-я форма!)", ex: "I didn't go to work yesterday.", tr: 'Вчера я не ходил на работу / Kecha ishga bormadim' },
                    { badge: '? Savol (Вопрос)', formula: 'Did + Subject + V1 (1-я форма!)?', ex: 'Did you see Big Ben?', tr: 'Ты видел Биг-Бен? / Big Benni ko‘rdingmi?' }
                  ].map((card, i) => (
                    <div key={i} className={`p-4 rounded-2xl border space-y-2.5 ${dark ? 'bg-[#0e0e13]/90 border-amber-400/25' : 'bg-white border-amber-200'}`}>
                      <div className="text-xs font-extrabold text-amber-400">{card.badge}</div>
                      <pre className="text-xs font-mono whitespace-pre-wrap text-amber-100 bg-black/40 p-2.5 rounded-xl">{card.formula}</pre>
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <div>
                          <div className="text-sm font-bold text-white">{card.ex}</div>
                          <div className="text-[11px] text-stone-400 mt-0.5">{card.tr}</div>
                        </div>
                        <button onClick={() => SpeechService.speakText(card.ex, 'en-US', rate)} className="gold-btn p-2 rounded-xl shrink-0">
                          <Icon name="Volume2" className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Irregular Verbs Table */}
              <div className={`rounded-[24px] overflow-hidden ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200 shadow-sm'}`}>
                <div className="px-6 py-4 border-b border-amber-500/15 font-extrabold text-base gold-text">
                  Noto‘g‘ri fe’llar jadvali (Irregular Verbs V1 → V2)
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className={`text-[11px] uppercase border-b ${dark ? 'bg-black/40 border-amber-500/15 text-amber-300' : 'bg-amber-50 border-amber-200'}`}>
                        <th className="py-3 px-4">№</th>
                        <th className="py-3 px-4">V1 (Present)</th>
                        <th className="py-3 px-4">V2 (Past)</th>
                        <th className="py-3 px-4">🇷🇺 Русский</th>
                        <th className="py-3 px-4">🇺🇿 O‘zbekcha</th>
                        <th className="py-3 px-4 text-right">Ovoz</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-amber-500/10">
                      {IRREGULAR_VERBS.map((v, i) => (
                        <tr key={v.v1} className={dark ? 'hover:bg-amber-400/[0.05]' : 'hover:bg-amber-50/50'}>
                          <td className="py-3 px-4 font-bold text-amber-400">{i + 1}</td>
                          <td className="py-3 px-4 font-bold">{v.v1}</td>
                          <td className="py-3 px-4 font-extrabold text-amber-300">{v.v2}</td>
                          <td className="py-3 px-4">{v.ru}</td>
                          <td className="py-3 px-4 opacity-85">{v.uz}</td>
                          <td className="py-3 px-4 text-right">
                            <button onClick={() => SpeechService.speakText(`${v.v1}, ${v.v2}. ${v.ex}`, 'en-US', rate)} className="gold-btn p-1.5 rounded-lg inline-flex">
                              <Icon name="Volume2" className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: COMPARISON TABLE */}
          {tenseTab === 'compare' && (
            <div className={`rounded-[24px] overflow-hidden ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200 shadow-sm'}`}>
              <div className="px-6 py-4 border-b border-amber-500/15 font-extrabold text-lg gold-text">
                Present Simple vs Past Simple — Taqqoslash jadvali
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className={`text-[11px] uppercase border-b ${dark ? 'bg-black/40 border-amber-500/15 text-amber-300' : 'bg-amber-50 border-amber-200'}`}>
                      <th className="py-3.5 px-5">Tur</th>
                      <th className="py-3.5 px-5">Present Simple (Hozirgi)</th>
                      <th className="py-3.5 px-5">Past Simple (O‘tgan)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-amber-500/10">
                    {TENSE_COMPARISON.map((row, idx) => (
                      <tr key={idx} className={dark ? 'hover:bg-amber-400/[0.04]' : 'hover:bg-amber-50/40'}>
                        <td className="py-4 px-5 font-extrabold text-amber-400 whitespace-nowrap">{row.type}</td>
                        <td className="py-4 px-5">
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <div className="font-bold">{row.present}</div>
                              <div className="text-[11px] opacity-70">{row.presentRu}</div>
                            </div>
                            <button onClick={() => SpeechService.speakText(row.present, 'en-US', rate)} className="p-2 rounded-lg text-amber-300 hover:bg-amber-400/15 shrink-0">
                              <Icon name="Volume2" className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                        <td className="py-4 px-5">
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <div className="font-bold text-amber-300">{row.past}</div>
                              <div className="text-[11px] opacity-70">{row.pastRu}</div>
                            </div>
                            <button onClick={() => SpeechService.speakText(row.past, 'en-US', rate)} className="p-2 rounded-lg text-amber-300 hover:bg-amber-400/15 shrink-0">
                              <Icon name="Volume2" className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: INTERACTIVE PRACTICE QUIZ */}
          {tenseTab === 'quiz' && (
            <div className={`rounded-[24px] p-6 space-y-5 ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200 shadow-sm'}`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-extrabold gold-text">Present Simple vs Past Simple — Test</h2>
                  <p className="text-xs text-stone-400 mt-0.5">To‘g‘ri javobni tanlang — har bir savolda ruscha va o‘zbekcha izoh bor.</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-emerald-500/15 border border-emerald-500/35 text-emerald-400">
                    Natija: {quizCorrectCount} / {TENSE_QUIZ.length}
                  </span>
                  {Object.keys(quizAnswers).length > 0 && (
                    <button onClick={() => setQuizAnswers({})} className="text-xs font-bold text-amber-400 hover:underline">
                      Qaytadan
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                {TENSE_QUIZ.map((item, qIdx) => {
                  const chosen = quizAnswers[qIdx];
                  const answered = chosen !== undefined;
                  return (
                    <div key={qIdx} className={`p-4 rounded-2xl border space-y-3 ${dark ? 'bg-[#0e0e13] border-amber-500/15' : 'bg-amber-50/40 border-amber-200'}`}>
                      <div className="flex items-center justify-between gap-2">
                        <div className="font-bold text-sm">{qIdx + 1}. {item.q}</div>
                        <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-amber-400/15 text-amber-300 shrink-0">{item.tense}</span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {item.options.map((opt, oIdx) => {
                          let cls = dark ? 'bg-[#17171f] border-amber-500/15 hover:border-amber-400/60' : 'bg-white border-amber-200';
                          if (answered) {
                            if (oIdx === item.correct) cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-300';
                            else if (oIdx === chosen) cls = 'bg-rose-500/20 border-rose-500 text-rose-300';
                          }
                          return (
                            <button
                              key={oIdx}
                              onClick={() => setQuizAnswers((p) => ({ ...p, [qIdx]: oIdx }))}
                              className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition ${cls}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {answered && (
                        <div className={`p-3 rounded-xl text-xs space-y-1 ${chosen === item.correct ? 'bg-emerald-500/15 text-emerald-300' : 'bg-amber-400/15 text-amber-200'}`}>
                          <div>{chosen === item.correct ? '✅ To‘g‘ri! ' : '💡 Izoh: '}<strong>🇷🇺</strong> {item.expRu}</div>
                          <div><strong>🇺🇿</strong> {item.expUz}</div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
