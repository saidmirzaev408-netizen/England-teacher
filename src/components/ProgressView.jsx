import React from 'react';
import { Icon } from './Icons';
import { ProgressRing } from './ProgressRing';
import { LESSONS, SKILL_CATEGORIES } from '../data/lessonsData';

export function ProgressView({ dark, appState, setAppState, overallProgress, completedCount, totalLessonsCount, allCardsCount }) {
  const days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  const maxMin = Math.max(40, ...appState.weeklyMinutes);

  const toggleGoal = (id) => {
    setAppState((prev) => ({
      ...prev,
      dailyGoals: prev.dailyGoals.map((g) => (g.id === id ? { ...g, done: !g.done } : g))
    }));
  };

  const skillStats = SKILL_CATEGORIES.map((cat, idx) => {
    const lessonsInCat = LESSONS.filter((l) => l.category === cat.id);
    const doneInCat = lessonsInCat.filter((l) => appState.completedLessonIds.includes(l.id)).length;
    const pct = lessonsInCat.length > 0 ? Math.max(25 + idx * 7, Math.round((doneInCat / lessonsInCat.length) * 100)) : 40;
    return { ...cat, pct: Math.min(100, pct) };
  });

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="text-3xl font-extrabold gold-text">Статистика и прогресс</h1>
        <p className={`text-sm mt-1 ${dark ? 'text-stone-400' : 'text-slate-600'}`}>
          Отслеживайте ежедневные цели, время практики и рост по 6 навыкам английского.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Пройдено уроков', value: `${completedCount} / ${totalLessonsCount}`, icon: 'BookOpen' },
          { label: 'Серия дней (Streak)', value: `${appState.streakDays} дней 🔥`, icon: 'Flame' },
          { label: 'Изучено слов', value: `${appState.masteredCardIds.length} / ${allCardsCount}`, icon: 'Layers' },
          { label: 'Время практики', value: `${appState.practiceMinutes} мин`, icon: 'Trophy' }
        ].map((kpi, i) => (
          <div key={i} className={`p-5 rounded-[24px] ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200 shadow-sm'}`}>
            <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/30 text-amber-300 flex items-center justify-center mb-3">
              <Icon name={kpi.icon} className="w-5 h-5" />
            </div>
            <div className="text-2xl font-extrabold">{kpi.value}</div>
            <div className={`text-xs mt-0.5 ${dark ? 'text-stone-400' : 'text-slate-500'}`}>{kpi.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className={`lg:col-span-7 p-6 rounded-[24px] ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200 shadow-sm'}`}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-extrabold">Активность за неделю</h2>
              <p className={`text-xs ${dark ? 'text-stone-400' : 'text-slate-500'}`}>Минуты практики английского по дням</p>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300">
              Цель: {appState.profile.dailyGoalMinutes} мин/день
            </span>
          </div>
          <div className="h-52 flex items-end justify-between gap-3 pt-4">
            {appState.weeklyMinutes.map((mins, idx) => {
              const hPct = Math.max(10, Math.round((mins / maxMin) * 100));
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-[11px] font-bold text-amber-300">{mins}м</span>
                  <div className={`w-full max-w-[44px] h-36 rounded-2xl flex items-end overflow-hidden ${dark ? 'bg-white/5' : 'bg-amber-50'}`}>
                    <div className="w-full rounded-2xl bg-gradient-to-t from-amber-600 via-amber-400 to-amber-200 transition-all duration-700" style={{ height: `${hPct}%` }} />
                  </div>
                  <span className="text-xs font-semibold opacity-70">{days[idx]}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className={`lg:col-span-5 p-6 rounded-[24px] ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200 shadow-sm'}`}>
          <h2 className="text-lg font-extrabold mb-4">Цели на сегодня</h2>
          <div className="flex items-center gap-5 mb-5">
            <ProgressRing percent={overallProgress} size={96} stroke={9} darkMode={dark} />
            <div>
              <div className="font-bold text-sm">Общий прогресс курса</div>
              <div className={`text-xs mt-1 ${dark ? 'text-stone-400' : 'text-slate-500'}`}>
                Отличный темп на уровне {appState.profile.level}!
              </div>
            </div>
          </div>
          <div className="space-y-2.5">
            {appState.dailyGoals.map((goal) => (
              <button
                key={goal.id}
                onClick={() => toggleGoal(goal.id)}
                className={`w-full text-left p-3 rounded-2xl border flex items-center gap-3 text-xs font-semibold transition ${
                  goal.done ? (dark ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300' : 'bg-emerald-50 border-emerald-200 text-emerald-800') : dark ? 'bg-[#0e0e13] border-amber-500/15' : 'bg-amber-50/40 border-amber-200'
                }`}
              >
                <Icon name="CheckCircle" className={`w-4 h-4 shrink-0 ${goal.done ? 'text-emerald-400' : 'opacity-35'}`} />
                <span className={goal.done ? 'line-through opacity-80' : ''}>{goal.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={`p-6 rounded-[24px] ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200 shadow-sm'}`}>
        <h2 className="text-lg font-extrabold mb-5">Прогресс по 6 навыкам английского</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillStats.map((sk) => (
            <div key={sk.id} className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>{sk.title} ({sk.ruTitle})</span>
                <span className="text-amber-400">{sk.pct}%</span>
              </div>
              <div className={`h-2.5 rounded-full overflow-hidden ${dark ? 'bg-white/10' : 'bg-amber-100'}`}>
                <div className="h-full rounded-full bg-gradient-to-r from-amber-600 via-amber-400 to-amber-200" style={{ width: `${sk.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
