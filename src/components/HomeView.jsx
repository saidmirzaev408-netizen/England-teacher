import React from 'react';
import { Icon } from './Icons';
import { ProgressRing } from './ProgressRing';
import { SKILL_CATEGORIES } from '../data/lessonsData';

const SKILL_META = {
  grammar: {
    subtitle: 'Master the rules',
    img: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=500&q=80'
  },
  speaking: {
    subtitle: 'Speak with confidence',
    img: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=500&q=80'
  },
  listening: {
    subtitle: 'Understand better',
    img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80'
  },
  vocabulary: {
    subtitle: 'Learn new words',
    img: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=500&q=80'
  },
  writing: {
    subtitle: 'Write effectively',
    img: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=500&q=80'
  },
  pronunciation: {
    subtitle: 'Sound natural',
    img: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=500&q=80'
  }
};

const LONDON_HERO_IMG =
  'https://images.unsplash.com/photo-1529655683826-aba9b3e77383?auto=format&fit=crop&w=1600&q=90';
const LONDON_THUMB_IMG =
  'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=85';
const HEADPHONES_IMG =
  'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=700&q=85';

export function HomeView({
  dark, appState, overallProgress, completedCount, totalLessonsCount,
  dailyLesson, openSkillCourses, onStartDaily, onOpenTutor,
  onOpenProgress, onWatchDemo
}) {
  const recentActivities = [
    { title: 'Completed: Present Simple', time: '2 min ago' },
    { title: 'Practiced: Vocabulary Quiz', time: '15 min ago' },
    { title: `Learned: ${dailyLesson.enTitle}`, time: '1 hour ago' }
  ];

  const hours = Math.floor(appState.practiceMinutes / 60);
  const mins = appState.practiceMinutes % 60;

  return (
    <div className="space-y-5 animate-fade-in">
      {/* ==================== ROW 1: PHOTOREALISTIC LONDON HERO + LEARNING PROGRESS ==================== */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className={`xl:col-span-8 group relative overflow-hidden rounded-[24px] p-7 sm:p-9 min-h-[300px] flex items-center ${dark ? 'luxury-hero-dark' : 'hero-gradient-light border border-amber-200 shadow-lg'}`}>
          {/* High-res London Big Ben & Red Bus Photo */}
          <img
            src={LONDON_HERO_IMG}
            alt="London Big Ben"
            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03] pointer-events-none"
          />
          {/* Cinematic Diagonal Obsidian-to-Golden Fade */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: dark
                ? 'linear-gradient(104deg, #0e0e13 0%, #111117 40%, rgba(16,16,22,0.86) 54%, rgba(16,16,22,0.22) 78%, rgba(12,12,16,0.45) 100%)'
                : 'linear-gradient(104deg, #fffdf7 0%, #fef9ec 42%, rgba(254,249,236,0.85) 56%, rgba(254,249,236,0.12) 84%)'
            }}
          />
          {/* Subtle Warm Golden Rim Light */}
          <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/10 via-transparent to-amber-300/10 pointer-events-none" />

          <div className="relative z-10 max-w-md space-y-4">
            <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border backdrop-blur-md ${dark ? 'bg-black/55 border-amber-400/30 text-amber-100' : 'bg-white/90 border-amber-300 text-amber-900'}`}>
              <span className="text-amber-400">★</span>
              <span>Your AI English Tutor</span>
            </div>

            <h1 className="text-3xl sm:text-[44px] font-extrabold tracking-tight leading-[1.08] drop-shadow-sm">
              <span className={dark ? 'text-white' : 'text-slate-900'}>Learn English with</span>
              <br />
              <span className="gold-text">Confidence</span>
            </h1>

            <p className={`text-sm leading-relaxed max-w-sm ${dark ? 'text-stone-300' : 'text-slate-700'}`}>
              Your personal AI tutor to learn English faster, easier and more effectively — with Russian explanations &amp; real voice practice.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={onStartDaily}
                className="gold-btn inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-extrabold transition transform hover:-translate-y-0.5"
              >
                <Icon name="Play" className="w-4 h-4" />
                <span>Start Learning</span>
              </button>

              <button
                onClick={onWatchDemo}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-bold border backdrop-blur-md transition ${
                  dark
                    ? 'bg-black/55 border-amber-400/35 text-amber-100 hover:bg-amber-400/15'
                    : 'bg-white/90 border-amber-300 text-amber-900 hover:bg-amber-50'
                }`}
              >
                <Icon name="Play" className="w-3.5 h-3.5 text-amber-400" />
                <span>Watch Demo</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right 4-Col Your Learning Progress Card */}
        <div className={`xl:col-span-4 rounded-[24px] p-6 flex flex-col justify-between ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200/70 shadow-sm'}`}>
          <div>
            <div className="flex items-center gap-2.5 font-bold text-base mb-5">
              <Icon name="BarChart" className="w-5 h-5 text-amber-400" />
              <span>Your Learning Progress</span>
            </div>

            <div className="flex items-center gap-5">
              <ProgressRing percent={overallProgress} size={112} stroke={10} darkMode={dark} />
              <div className="space-y-3 text-xs flex-1">
                <div className="flex items-center gap-2.5">
                  <Icon name="BookOpen" className="w-4 h-4 text-amber-400 shrink-0" />
                  <div>
                    <div className={dark ? 'text-stone-400' : 'text-slate-500'}>Lessons</div>
                    <div className="font-extrabold text-sm">{completedCount} / {totalLessonsCount}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Icon name="Clock" className="w-4 h-4 text-amber-400 shrink-0" />
                  <div>
                    <div className={dark ? 'text-stone-400' : 'text-slate-500'}>Practice</div>
                    <div className="font-extrabold text-sm">{hours}h {mins}m</div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-amber-400 text-sm leading-none w-4 text-center">★</span>
                  <div>
                    <div className={dark ? 'text-stone-400' : 'text-slate-500'}>New Words</div>
                    <div className="font-extrabold text-sm">{appState.masteredCardIds.length}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={onOpenProgress}
            className={`mt-5 w-full flex items-center justify-between gap-2 px-4 py-3 rounded-2xl border transition ${
              dark
                ? 'bg-[#1a1921] border-amber-400/25 hover:border-amber-400/55'
                : 'bg-amber-50 border-amber-200 hover:bg-amber-100/70'
            }`}
          >
            <span className="flex items-center gap-2.5 text-xs font-bold">
              <Icon name="Trophy" className="w-4 h-4 text-amber-400" />
              <span className={dark ? 'text-amber-100' : 'text-amber-900'}>Great job! Keep going!</span>
            </span>
            <Icon name="ArrowRight" className="w-4 h-4 text-amber-400 shrink-0" />
          </button>
        </div>
      </section>

      {/* ==================== ROW 2: 6 PHOTOREALISTIC SKILL CARDS ==================== */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {SKILL_CATEGORIES.map((cat) => {
          const meta = SKILL_META[cat.id] || { subtitle: cat.ruTitle, img: LONDON_THUMB_IMG };
          return (
            <button
              key={cat.id}
              onClick={() => openSkillCourses(cat.id)}
              className={`group relative overflow-hidden text-left p-4 rounded-2xl min-h-[132px] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                dark ? 'luxury-card-dark' : 'bg-white border border-amber-200/70 hover:border-amber-400 shadow-sm'
              }`}
            >
              {/* Subtle Real Photography Background Layer */}
              <img
                src={meta.img}
                alt={cat.title}
                className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-35 group-hover:scale-110 transition-all duration-500 pointer-events-none"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: dark
                    ? 'linear-gradient(135deg, rgba(16,16,21,0.92) 15%, rgba(16,16,21,0.72) 60%, rgba(16,16,21,0.55) 100%)'
                    : 'linear-gradient(135deg, rgba(255,255,255,0.94) 20%, rgba(255,252,244,0.78) 100%)'
                }}
              />

              <div className="relative z-10 w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/35 text-amber-300 flex items-center justify-center backdrop-blur-sm group-hover:bg-amber-400 group-hover:text-black transition-colors">
                <Icon name={cat.icon} className="w-5 h-5" />
              </div>

              <div className="relative z-10 flex items-end justify-between gap-2 pt-4">
                <div>
                  <div className="font-extrabold text-sm">{cat.title}</div>
                  <div className={`text-[11px] mt-0.5 ${dark ? 'text-stone-300' : 'text-slate-600'}`}>
                    {meta.subtitle}
                  </div>
                </div>
                <span className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 backdrop-blur-sm transition ${
                  dark
                    ? 'bg-black/40 border-amber-400/35 text-amber-300 group-hover:bg-amber-400 group-hover:text-black'
                    : 'bg-white/80 border-amber-300 text-amber-700 group-hover:bg-amber-500 group-hover:text-white'
                }`}>
                  <Icon name="ArrowRight" className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          );
        })}
      </section>

      {/* ==================== ROW 3: DAILY LESSON + RECENT ACTIVITY + PHOTOREALISTIC AI CHAT CARD ==================== */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* 1. Daily Lesson Card */}
        <div className={`lg:col-span-4 rounded-[24px] p-5 flex flex-col justify-between ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200/70 shadow-sm'}`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 font-extrabold text-sm">
              <Icon name="Calendar" className="w-4 h-4 text-amber-400" />
              <span>Daily Lesson</span>
            </div>
            <button onClick={() => openSkillCourses('ALL')} className="text-xs font-bold text-amber-400 hover:text-amber-300">
              See All →
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-28 h-28 rounded-2xl overflow-hidden shrink-0 border border-amber-400/30 shadow-lg">
              <img
                src={LONDON_THUMB_IMG}
                alt="London Daily Lesson"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[11px] font-bold text-amber-400">Lesson 1.1 • {dailyLesson.level}</div>
              <div className="font-extrabold text-base truncate mt-0.5">{dailyLesson.enTitle}</div>
              <p className={`text-xs mt-1 line-clamp-2 ${dark ? 'text-stone-400' : 'text-slate-600'}`}>
                {dailyLesson.summary}
              </p>
              <button
                onClick={onStartDaily}
                className="gold-btn mt-3 w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-full text-xs font-extrabold transition"
              >
                <span>Start Lesson</span>
                <Icon name="ArrowRight" className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* 2. Recent Activity Card */}
        <div className={`lg:col-span-4 rounded-[24px] p-5 flex flex-col justify-between ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200/70 shadow-sm'}`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 font-extrabold text-sm">
              <Icon name="Clock" className="w-4 h-4 text-amber-400" />
              <span>Recent Activity</span>
            </div>
            <button onClick={onOpenProgress} className="text-xs font-bold text-amber-400 hover:text-amber-300">
              See All →
            </button>
          </div>

          <div className="space-y-3">
            {recentActivities.map((act, idx) => (
              <div
                key={idx}
                className={`flex items-center justify-between gap-3 py-2 border-b last:border-b-0 ${dark ? 'border-amber-500/10' : 'border-amber-100'}`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-6 h-6 rounded-md bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <Icon name="CheckCircle" className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-semibold truncate">{act.title}</span>
                </div>
                <span className={`text-[11px] whitespace-nowrap ${dark ? 'text-stone-400' : 'text-slate-500'}`}>{act.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Photorealistic Chat with AI Tutor Card (Real Studio Headphones Photo) */}
        <div className={`lg:col-span-4 group relative overflow-hidden rounded-[24px] p-5 flex items-center justify-between ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200/70 shadow-sm'}`}>
          <img
            src={HEADPHONES_IMG}
            alt="AI Voice Headphones"
            className="absolute right-0 top-0 h-full w-3/5 object-cover object-center opacity-55 group-hover:scale-105 transition-transform duration-700 pointer-events-none"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: dark
                ? 'linear-gradient(95deg, #121217 38%, rgba(18,18,23,0.88) 58%, rgba(18,18,23,0.18) 100%)'
                : 'linear-gradient(95deg, #ffffff 42%, rgba(255,255,255,0.85) 62%, rgba(255,255,255,0.15) 100%)'
            }}
          />

          <div className="relative z-10 space-y-2.5 max-w-[66%]">
            <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border backdrop-blur-sm ${dark ? 'bg-black/50 border-amber-400/30 text-amber-200' : 'bg-amber-50 border-amber-200 text-amber-800'}`}>
              <span className="text-amber-400">★</span>
              <span>New Feature</span>
            </div>
            <div className="text-lg font-extrabold leading-tight">Chat with AI Tutor</div>
            <p className={`text-xs leading-relaxed ${dark ? 'text-stone-300' : 'text-slate-600'}`}>
              Practice speaking with our AI assistant in real-time.
            </p>
            <button
              onClick={onOpenTutor}
              className="gold-btn mt-1 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold transition"
            >
              <span>Start Chat</span>
              <Icon name="ArrowRight" className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
