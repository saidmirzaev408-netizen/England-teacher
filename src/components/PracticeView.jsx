import React, { useState } from 'react';
import { Icon } from './Icons';
import { LEARNING_PLANS } from '../data/lessonsData';
import { AITutorEngine } from '../services/aiTutorEngine';

export function PracticeView({ dark, appState, openTutorWithPrompt }) {
  const [sentence, setSentence] = useState('I am agree that English depend of daily practice.');
  const [checkResult, setCheckResult] = useState(null);
  const plan = LEARNING_PLANS[appState.profile.level] || LEARNING_PLANS['B1-B2'];

  const roleplays = [
    { title: 'Кофейня в Лондоне', level: 'A1-A2', emoji: '☕', prompt: 'Давай разыграем диалог в кофейне на уровне A1-A2! Ты бариста, начни первым.' },
    { title: 'Собеседование в IT / Бизнес', level: 'B1-B2', emoji: '💼', prompt: 'Проведи со мной тренировочное собеседование на английском (B1-B2). Задавай по одному вопросу.' },
    { title: 'Регистрация в отеле и аэропорт', level: 'A1-A2', emoji: '✈️', prompt: 'Давай потренируем диалог в аэропорту и отеле на английском с подсказками на русском.' },
    { title: 'Дебаты о будущем ИИ', level: 'C1-C2', emoji: '🚀', prompt: 'Let us have an advanced C1 discussion about the future of AI, with Russian feedback on my vocabulary!' }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-extrabold gold-text">Умная практика и план обучения</h1>
        <p className={`text-sm mt-1 ${dark ? 'text-stone-400' : 'text-slate-600'}`}>
          Персональный маршрут для уровня <strong>{appState.profile.level}</strong>, тренажёр ошибок и ролевые диалоги.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className={`lg:col-span-6 rounded-[24px] p-6 ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200 shadow-sm'}`}>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-extrabold">Персональный план ({appState.profile.level})</h2>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300">4 недели</span>
          </div>
          <div className="space-y-3.5">
            {plan.map((item) => (
              <div
                key={item.week}
                className={`p-4 rounded-2xl border flex items-start gap-3.5 ${
                  item.status === 'current'
                    ? dark ? 'bg-amber-400/10 border-amber-400/45' : 'bg-amber-50 border-amber-300'
                    : dark ? 'bg-[#0e0e13] border-amber-500/15' : 'bg-amber-50/30 border-amber-100'
                }`}
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-extrabold text-xs shrink-0 ${
                  item.status === 'done' ? 'bg-emerald-500 text-white' : item.status === 'current' ? 'gold-btn' : dark ? 'bg-white/10 text-stone-300' : 'bg-amber-100 text-amber-900'
                }`}>
                  W{item.week}
                </div>
                <div className="flex-1">
                  <div className="font-bold text-sm flex items-center gap-2">
                    <span>{item.title}</span>
                    {item.status === 'current' && <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-400 text-black font-extrabold">Текущая</span>}
                  </div>
                  <div className={`text-xs mt-1 ${dark ? 'text-stone-400' : 'text-slate-600'}`}>{item.focus}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={`lg:col-span-6 rounded-[24px] p-6 space-y-4 ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200 shadow-sm'}`}>
          <h2 className="text-lg font-extrabold">Мгновенная проверка грамматики</h2>
          <p className={`text-xs ${dark ? 'text-stone-400' : 'text-slate-600'}`}>
            Введите предложение на английском — ИИ найдёт типичные ошибки русскоязычных студентов и объяснит правило на русском.
          </p>
          <textarea
            rows="3"
            value={sentence}
            onChange={(e) => setSentence(e.target.value)}
            className={`w-full p-3.5 rounded-2xl text-sm border focus:outline-none focus:ring-2 focus:ring-amber-400/50 ${dark ? 'bg-[#0e0e13] border-amber-500/20 text-white' : 'bg-amber-50/40 border-amber-200'}`}
          />
          <button
            onClick={() => setCheckResult(AITutorEngine.analyzeWriting(sentence, appState.profile.level))}
            className="gold-btn px-5 py-2.5 rounded-full text-sm font-extrabold"
          >
            Проверить предложение
          </button>

          {checkResult && (
            <div className={`p-4 rounded-2xl border space-y-2.5 ${dark ? 'bg-[#0e0e13] border-amber-400/30' : 'bg-amber-50 border-amber-200'}`}>
              <div className="font-bold text-xs text-amber-300">{checkResult.praiseRu}</div>
              {checkResult.mistakes.map((m, idx) => (
                <div key={idx} className={`p-3 rounded-xl text-xs border ${dark ? 'bg-[#16161e] border-amber-500/15' : 'bg-white border-amber-200'}`}>
                  <span className="line-through text-rose-400 font-bold">{m.original}</span>
                  <span className="mx-2">→</span>
                  <span className="text-emerald-400 font-bold">{m.corrected}</span>
                  <div className="mt-1 opacity-80">{m.explanationRu}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-extrabold mb-4">Голосовые ролевые диалоги с Анной AI</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {roleplays.map((rp, i) => (
            <button
              key={i}
              onClick={() => openTutorWithPrompt(rp.prompt)}
              className={`text-left p-5 rounded-[24px] transition hover:-translate-y-1 ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200 shadow-sm'}`}
            >
              <div className="text-3xl mb-3">{rp.emoji}</div>
              <div className="text-[11px] font-bold text-amber-400 mb-1">{rp.level}</div>
              <div className="font-extrabold text-sm">{rp.title}</div>
              <div className="mt-3 text-xs font-bold text-amber-300 inline-flex items-center gap-1">
                <span>Начать диалог</span>
                <Icon name="ArrowRight" className="w-3.5 h-3.5" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
