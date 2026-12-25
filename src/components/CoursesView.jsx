import React, { useState } from 'react';
import { Icon } from './Icons';
import { LESSONS, SKILL_CATEGORIES } from '../data/lessonsData';
import { SpeechService } from '../services/speechService';
import { AITutorEngine } from '../services/aiTutorEngine';

function LessonRunner({ dark, lesson, isCompleted, audioRate, onBack, onComplete, onAskAI }) {
  const [answers, setAnswers] = useState({});
  const [showTranscript, setShowTranscript] = useState(false);
  const [listenSpeed, setListenSpeed] = useState(1.0);
  const [writingText, setWritingText] = useState(lesson.writingStarter || '');
  const [writingResult, setWritingResult] = useState(null);
  const [pronResults, setPronResults] = useState({});
  const [recordingDrillIdx, setRecordingDrillIdx] = useState(null);
  const [completedNow, setCompletedNow] = useState(isCompleted);

  const handlePronDrill = (idx, targetSentence) => {
    setRecordingDrillIdx(idx);
    SpeechService.startListening({
      lang: 'en-US',
      onFinal: (spoken) => {
        setRecordingDrillIdx(null);
        const targetWords = targetSentence.toLowerCase().replace(/[^a-z\s]/g, '').split(/\s+/);
        const spokenWords = spoken.toLowerCase().replace(/[^a-z\s]/g, '').split(/\s+/);
        const matched = targetWords.filter((w) => spokenWords.includes(w)).length;
        const score = Math.min(100, Math.round((matched / Math.max(1, targetWords.length)) * 100));
        setPronResults((prev) => ({ ...prev, [idx]: { spoken, score } }));
      },
      onError: (err) => {
        setRecordingDrillIdx(null);
        setPronResults((prev) => ({ ...prev, [idx]: { error: err } }));
      },
      onEnd: () => setRecordingDrillIdx(null)
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5 animate-fade-in">
      <button onClick={onBack} className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 hover:underline">
        <Icon name="ArrowLeft" className="w-4 h-4" />
        <span>Назад ко всем урокам</span>
      </button>

      <div className={`rounded-[24px] p-6 sm:p-8 ${dark ? 'luxury-hero-dark' : 'hero-gradient-light border border-amber-200'}`}>
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="gold-btn px-3 py-1 rounded-full text-xs font-extrabold">{lesson.level}</span>
          <span className={`px-3 py-1 rounded-full text-xs font-bold border ${dark ? 'bg-black/40 border-amber-400/25 text-amber-200' : 'bg-white border-amber-200 text-amber-900'}`}>⏱ {lesson.duration} • +{lesson.xp} XP</span>
          {completedNow && <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500 text-white">✓ Урок пройден</span>}
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold">{lesson.title}</h1>
        <p className={`text-sm mt-2 ${dark ? 'text-stone-300' : 'text-slate-600'}`}>{lesson.summary}</p>
      </div>

      <div className={`rounded-[24px] p-6 space-y-4 ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200 shadow-sm'}`}>
        <h2 className="text-lg font-extrabold flex items-center gap-2">
          <Icon name="BookOpen" className="w-5 h-5 text-amber-400" />
          <span>Объяснение на русском</span>
        </h2>
        <p className={`text-sm leading-relaxed ${dark ? 'text-stone-300' : 'text-slate-700'}`}>{lesson.theory.explanationRu}</p>
        <div className={`p-3.5 rounded-2xl font-mono text-xs sm:text-sm font-bold border ${dark ? 'bg-amber-400/10 text-amber-200 border-amber-400/30' : 'bg-amber-50 text-amber-900 border-amber-200'}`}>
          📌 Формула: {lesson.theory.formula}
        </div>

        <div className="space-y-2.5">
          {lesson.theory.examples.map((ex, i) => (
            <div key={i} className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 ${dark ? 'bg-[#0e0e13] border-amber-500/15' : 'bg-amber-50/40 border-amber-200'}`}>
              <div>
                <div className="font-bold text-sm text-amber-300">{ex.en}</div>
                <div className={`text-xs mt-0.5 ${dark ? 'text-stone-400' : 'text-slate-600'}`}>{ex.ru}</div>
              </div>
              <button onClick={() => SpeechService.speakText(ex.en, 'en-US', audioRate)} className="gold-btn p-2.5 rounded-xl shrink-0">
                <Icon name="Volume2" className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <div className={`p-3.5 rounded-2xl text-xs leading-relaxed border ${dark ? 'bg-amber-400/10 border-amber-400/20 text-amber-100' : 'bg-amber-50 border-amber-200 text-amber-900'}`}>
          💡 <strong>Совет учителя:</strong> {lesson.theory.tipRu}
        </div>
      </div>

      {lesson.listeningText && (
        <div className={`rounded-[24px] p-6 space-y-4 ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200 shadow-sm'}`}>
          <h2 className="text-lg font-extrabold flex items-center gap-2">
            <Icon name="Headphones" className="w-5 h-5 text-amber-400" />
            <span>Аудиозапись урока</span>
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            <button onClick={() => SpeechService.speakText(lesson.listeningText, 'en-US', listenSpeed)} className="gold-btn inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-extrabold">
              <Icon name="Play" className="w-4 h-4" />
              <span>Слушать аудио</span>
            </button>
            <button onClick={() => SpeechService.stopSpeaking()} className={`px-4 py-3 rounded-full text-xs font-bold border ${dark ? 'border-amber-400/25 text-amber-200' : 'border-amber-200'}`}>Стоп</button>
            <div className="flex items-center gap-1.5 text-xs font-bold">
              <span>Скорость:</span>
              {[0.8, 1.0, 1.15].map((sp) => (
                <button key={sp} onClick={() => setListenSpeed(sp)} className={`px-2.5 py-1 rounded-lg ${listenSpeed === sp ? 'gold-btn' : dark ? 'bg-white/5 text-stone-300' : 'bg-amber-50 text-amber-900'}`}>{sp}x</button>
              ))}
            </div>
            <button onClick={() => setShowTranscript(!showTranscript)} className="ml-auto text-xs font-bold text-amber-400 hover:underline">
              {showTranscript ? 'Скрыть текст' : 'Показать текст и перевод'}
            </button>
          </div>
          {showTranscript && (
            <div className={`p-4 rounded-2xl space-y-2 text-sm border ${dark ? 'bg-[#0e0e13] border-amber-500/20' : 'bg-amber-50/60 border-amber-200'}`}>
              <p className="font-medium">{lesson.listeningText}</p>
              <p className={`text-xs pt-2 border-t border-amber-500/20 ${dark ? 'text-stone-400' : 'text-slate-600'}`}>{lesson.listeningRuTranslation}</p>
            </div>
          )}
        </div>
      )}

      {lesson.pronunciationDrills && (
        <div className={`rounded-[24px] p-6 space-y-4 ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200 shadow-sm'}`}>
          <h2 className="text-lg font-extrabold flex items-center gap-2">
            <Icon name="Mic" className="w-5 h-5 text-amber-400" />
            <span>Тренажёр произношения</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {lesson.pronunciationDrills.map((drill, idx) => {
              const res = pronResults[idx];
              return (
                <div key={idx} className={`p-4 rounded-2xl border space-y-2 ${dark ? 'bg-[#0e0e13] border-amber-500/15' : 'bg-amber-50/40 border-amber-200'}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-lg font-extrabold text-amber-300">{drill.word}</span>
                      <span className="ml-2 text-xs font-mono opacity-70">{drill.ipa}</span>
                    </div>
                    <button onClick={() => SpeechService.speakText(drill.sentence, 'en-US', 0.9)} className="gold-btn p-2 rounded-xl">
                      <Icon name="Volume2" className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="text-xs font-semibold">«{drill.sentence}»</div>
                  <div className={`text-[11px] ${dark ? 'text-stone-400' : 'text-slate-600'}`}>{drill.ruHint}</div>
                  <button
                    onClick={() => handlePronDrill(idx, drill.sentence)}
                    className={`w-full mt-2 py-2 rounded-full text-xs font-extrabold flex items-center justify-center gap-2 ${recordingDrillIdx === idx ? 'bg-rose-600 text-white animate-pulse' : 'gold-btn'}`}
                  >
                    <Icon name="Mic" className="w-3.5 h-3.5" />
                    <span>{recordingDrillIdx === idx ? 'Говорите на English...' : 'Произнести и проверить'}</span>
                  </button>
                  {res && !res.error && (
                    <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-400 text-xs">
                      Распознано: «{res.spoken}» — <strong>Точность: {res.score}%</strong>
                    </div>
                  )}
                  {res && res.error && <div className="p-2.5 rounded-xl bg-rose-500/15 text-rose-400 text-xs">{res.error}</div>}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {lesson.writingPrompt && (
        <div className={`rounded-[24px] p-6 space-y-4 ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200 shadow-sm'}`}>
          <h2 className="text-lg font-extrabold flex items-center gap-2">
            <Icon name="PenTool" className="w-5 h-5 text-amber-400" />
            <span>Письменная практика с ИИ-проверкой</span>
          </h2>
          <p className={`text-sm ${dark ? 'text-stone-300' : 'text-slate-600'}`}>{lesson.writingPrompt}</p>
          <textarea
            rows="4"
            value={writingText}
            onChange={(e) => setWritingText(e.target.value)}
            className={`w-full p-4 rounded-2xl text-sm border focus:outline-none focus:ring-2 focus:ring-amber-400/50 ${dark ? 'bg-[#0e0e13] border-amber-500/20 text-white' : 'bg-amber-50/40 border-amber-200'}`}
          />
          <button onClick={() => setWritingResult(AITutorEngine.analyzeWriting(writingText, lesson.level))} className="gold-btn px-5 py-2.5 rounded-full text-sm font-extrabold">
            Проверить текст с ИИ
          </button>
          {writingResult && (
            <div className={`p-4 rounded-2xl border space-y-2 ${dark ? 'bg-[#0e0e13] border-amber-400/30' : 'bg-amber-50 border-amber-200'}`}>
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-sm text-amber-400">Оценка ИИ: {writingResult.score} / 100</span>
                <span className="text-xs opacity-70">Слов: {writingResult.wordCount}</span>
              </div>
              <p className="text-xs font-semibold">{writingResult.praiseRu}</p>
              {writingResult.mistakes.map((m, i) => (
                <div key={i} className="text-xs p-2.5 rounded-xl bg-amber-400/10">
                  <span className="line-through text-rose-400 mr-2">{m.original}</span>→
                  <span className="font-bold text-emerald-400 ml-2">{m.corrected}</span>
                  <div className="mt-1 opacity-85">{m.explanationRu}</div>
                </div>
              ))}
              <ul className="list-disc pl-4 text-xs space-y-1 opacity-90">
                {writingResult.suggestions.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
          )}
        </div>
      )}

      {lesson.exercises && lesson.exercises.length > 0 && (
        <div className={`rounded-[24px] p-6 space-y-5 ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200 shadow-sm'}`}>
          <h2 className="text-lg font-extrabold">Интерактивная проверка знаний</h2>
          {lesson.exercises.map((ex, qIdx) => {
            const chosen = answers[qIdx];
            const isAnswered = chosen !== undefined;
            return (
              <div key={qIdx} className={`p-4 rounded-2xl border space-y-3 ${dark ? 'bg-[#0e0e13] border-amber-500/15' : 'bg-amber-50/40 border-amber-200'}`}>
                <div className="font-bold text-sm">{qIdx + 1}. {ex.question}</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ex.options.map((opt, optIdx) => {
                    let style = dark ? 'bg-[#17171f] border-amber-500/15 hover:border-amber-400/60' : 'bg-white border-amber-200 hover:border-amber-400';
                    if (isAnswered) {
                      if (optIdx === ex.correctIndex) style = 'bg-emerald-500/20 border-emerald-500 text-emerald-400';
                      else if (optIdx === chosen) style = 'bg-rose-500/20 border-rose-500 text-rose-400';
                    }
                    return (
                      <button key={optIdx} onClick={() => setAnswers((p) => ({ ...p, [qIdx]: optIdx }))} className={`text-left px-4 py-2.5 rounded-xl text-xs font-semibold border transition ${style}`}>
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {isAnswered && (
                  <div className={`text-xs p-3 rounded-xl ${chosen === ex.correctIndex ? 'bg-emerald-500/15 text-emerald-400' : 'bg-amber-400/15 text-amber-200'}`}>
                    {chosen === ex.correctIndex ? '✅ Верно! ' : '💡 Разбор: '}
                    {ex.explanationRu}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => onAskAI(lesson.aiPrompt || `Помоги мне закрепить тему "${lesson.title}" (${lesson.enTitle}) с примерами и практикой!`)}
          className={`inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-bold border transition ${dark ? 'bg-[#15151c] border-amber-400/35 text-amber-200 hover:bg-amber-400/10' : 'bg-white border-amber-300 text-amber-900'}`}
        >
          <Icon name="Mic" className="w-4 h-4 text-amber-400" />
          <span>Практиковать эту тему с Анной AI</span>
        </button>

        <button onClick={() => { onComplete(); setCompletedNow(true); }} className="gold-btn inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-extrabold">
          <Icon name="CheckCircle" className="w-4 h-4" />
          <span>{completedNow ? 'Урок засчитан! (+XP)' : `Завершить урок (+${lesson.xp} XP)`}</span>
        </button>
      </div>
    </div>
  );
}

export function CoursesView({
  dark, appState, levelFilter, setLevelFilter, skillFilter, setSkillFilter,
  activeLesson, setActiveLesson, markLessonComplete, openTutorWithPrompt
}) {
  if (activeLesson) {
    return (
      <LessonRunner
        key={activeLesson.id}
        dark={dark}
        lesson={activeLesson}
        isCompleted={appState.completedLessonIds.includes(activeLesson.id)}
        audioRate={appState.audioSettings.rate}
        onBack={() => setActiveLesson(null)}
        onComplete={() => markLessonComplete(activeLesson)}
        onAskAI={openTutorWithPrompt}
      />
    );
  }

  const filtered = LESSONS.filter((l) => {
    const matchLvl = levelFilter === 'ALL' || l.level === levelFilter;
    const matchSkill = skillFilter === 'ALL' || l.category === skillFilter;
    return matchLvl && matchSkill;
  });

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold gold-text">Курсы и уроки английского</h1>
          <p className={`text-sm mt-1 ${dark ? 'text-stone-400' : 'text-slate-600'}`}>
            Объяснения на русском, озвучка носителя и интерактивные упражнения.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {['ALL', 'A1-A2', 'B1-B2', 'C1-C2'].map((lvl) => (
            <button
              key={lvl}
              onClick={() => setLevelFilter(lvl)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition ${levelFilter === lvl ? 'gold-btn' : dark ? 'bg-[#14141a] border border-amber-500/20 text-stone-300' : 'bg-white border border-amber-200 text-slate-700'}`}
            >
              {lvl === 'ALL' ? 'Все уровни' : lvl}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button onClick={() => setSkillFilter('ALL')} className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${skillFilter === 'ALL' ? 'gold-btn' : dark ? 'bg-white/5 text-stone-400 hover:text-amber-200' : 'bg-amber-50 text-amber-900'}`}>
          Все навыки
        </button>
        {SKILL_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSkillFilter(cat.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${skillFilter === cat.id ? 'gold-btn' : dark ? 'bg-white/5 text-stone-400 hover:text-amber-200' : 'bg-amber-50 text-amber-900'}`}
          >
            {cat.title} • {cat.ruTitle}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((lesson) => {
          const done = appState.completedLessonIds.includes(lesson.id);
          const cat = SKILL_CATEGORIES.find((c) => c.id === lesson.category);
          return (
            <div key={lesson.id} className={`rounded-[24px] p-6 flex flex-col justify-between transition hover:-translate-y-1 ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200 shadow-sm'}`}>
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-amber-400/15 border border-amber-400/30 text-amber-300">
                    {cat ? cat.title : lesson.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${dark ? 'bg-white/5 text-amber-200' : 'bg-amber-50 text-amber-800'}`}>{lesson.level}</span>
                    {done && <Icon name="CheckCircle" className="w-5 h-5 text-emerald-400" />}
                  </div>
                </div>
                <h3 className="text-lg font-extrabold leading-snug">{lesson.title}</h3>
                <div className="text-xs font-semibold text-amber-400 mt-0.5">{lesson.enTitle}</div>
                <p className={`text-xs mt-2.5 leading-relaxed ${dark ? 'text-stone-400' : 'text-slate-600'}`}>{lesson.summary}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-amber-500/15 flex items-center justify-between">
                <span className={`text-xs font-semibold ${dark ? 'text-stone-400' : 'text-slate-500'}`}>⏱ {lesson.duration} • +{lesson.xp} XP</span>
                <button onClick={() => setActiveLesson(lesson)} className="gold-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold">
                  <span>{done ? 'Повторить' : 'Начать урок'}</span>
                  <Icon name="ArrowRight" className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
