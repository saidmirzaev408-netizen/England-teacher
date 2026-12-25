import React, { useEffect, useState } from 'react';
import { Icon } from './Icons';
import { LEVELS } from '../data/lessonsData';
import { SpeechService } from '../services/speechService';

export function ProfileView({ dark, appState, setAppState, onReset }) {
  const [savedToast, setSavedToast] = useState(false);
  const [ruVoices, setRuVoices] = useState([]);
  const [enVoices, setEnVoices] = useState([]);

  useEffect(() => {
    const load = () => {
      setRuVoices(SpeechService.getAvailableVoices('ru'));
      setEnVoices(SpeechService.getAvailableVoices('en'));
    };
    load();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = load;
    }
  }, []);

  const updateProfile = (patch) => setAppState((prev) => ({ ...prev, profile: { ...prev.profile, ...patch } }));
  const updateApi = (patch) => setAppState((prev) => ({ ...prev, apiConfig: { ...prev.apiConfig, ...patch } }));

  return (
    <div className="max-w-4xl mx-auto space-y-5 animate-fade-in">
      <div>
        <h1 className="text-3xl font-extrabold gold-text">Профиль студента и настройки ИИ</h1>
        <p className={`text-sm mt-1 ${dark ? 'text-stone-400' : 'text-slate-600'}`}>
          Настройте уровень, голос Анны AI и при желании подключите свой ключ OpenAI или Google Gemini API.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSavedToast(true);
          setTimeout(() => setSavedToast(false), 2500);
        }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-5"
      >
        <div className={`p-6 rounded-[24px] space-y-4 ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200 shadow-sm'}`}>
          <h2 className="text-lg font-extrabold flex items-center gap-2">
            <Icon name="User" className="w-5 h-5 text-amber-400" />
            <span>Данные студента</span>
          </h2>

          <div>
            <label className="text-xs font-bold opacity-75">Ваше имя</label>
            <input type="text" value={appState.profile.name} onChange={(e) => updateProfile({ name: e.target.value })} className={`mt-1 w-full px-3.5 py-2.5 rounded-xl text-sm border ${dark ? 'bg-[#0e0e13] border-amber-500/20' : 'bg-amber-50/40 border-amber-200'}`} />
          </div>

          <div>
            <label className="text-xs font-bold opacity-75">Уровень английского</label>
            <div className="grid grid-cols-3 gap-2 mt-1">
              {LEVELS.map((l) => (
                <button
                  type="button"
                  key={l.id}
                  onClick={() => updateProfile({ level: l.id })}
                  className={`py-2.5 rounded-xl text-xs font-bold border transition ${appState.profile.level === l.id ? 'gold-btn border-transparent' : dark ? 'bg-[#0e0e13] border-amber-500/20 text-stone-300' : 'bg-amber-50/40 border-amber-200'}`}
                >
                  {l.id}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-bold opacity-75">Цель изучения</label>
            <input type="text" value={appState.profile.goal} onChange={(e) => updateProfile({ goal: e.target.value })} className={`mt-1 w-full px-3.5 py-2.5 rounded-xl text-sm border ${dark ? 'bg-[#0e0e13] border-amber-500/20' : 'bg-amber-50/40 border-amber-200'}`} />
          </div>

          <div>
            <label className="text-xs font-bold opacity-75">Ежедневная цель: {appState.profile.dailyGoalMinutes} мин</label>
            <input type="range" min="10" max="60" step="5" value={appState.profile.dailyGoalMinutes} onChange={(e) => updateProfile({ dailyGoalMinutes: Number(e.target.value) })} className="w-full mt-2 accent-amber-400" />
          </div>
        </div>

        <div className={`p-6 rounded-[24px] space-y-4 ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200 shadow-sm'}`}>
          <h2 className="text-lg font-extrabold flex items-center gap-2">
            <Icon name="Sparkles" className="w-5 h-5 text-amber-400" />
            <span>Подключение AI API и Голос</span>
          </h2>

          <div>
            <label className="text-xs font-bold opacity-75">Провайдер ИИ</label>
            <select
              value={appState.apiConfig.provider}
              onChange={(e) => {
                const nextProvider = e.target.value;
                updateApi({ provider: nextProvider, model: nextProvider === 'gemini' ? 'gemini-2.0-flash' : 'gpt-4o-mini' });
              }}
              className={`mt-1 w-full px-3.5 py-2.5 rounded-xl text-sm border ${dark ? 'bg-[#0e0e13] border-amber-500/20' : 'bg-amber-50/40 border-amber-200'}`}
            >
              <option value="builtin">Встроенный Smart AI Tutor (Бесплатно, без ключа)</option>
              <option value="openai">OpenAI API (GPT-4o-mini + HD Голос Nova)</option>
              <option value="gemini">Google Gemini API (Gemini 2.0 Flash)</option>
            </select>
          </div>

          {appState.apiConfig.provider !== 'builtin' && (
            <>
              <div>
                <label className="text-xs font-bold opacity-75">API Key</label>
                <input type="password" placeholder="sk-... или AIza..." value={appState.apiConfig.apiKey} onChange={(e) => updateApi({ apiKey: e.target.value })} className={`mt-1 w-full px-3.5 py-2.5 rounded-xl text-sm border ${dark ? 'bg-[#0e0e13] border-amber-500/20' : 'bg-amber-50/40 border-amber-200'}`} />
              </div>
              <div>
                <label className="text-xs font-bold opacity-75">Модель</label>
                <input type="text" value={appState.apiConfig.model} onChange={(e) => updateApi({ model: e.target.value })} className={`mt-1 w-full px-3.5 py-2.5 rounded-xl text-sm border ${dark ? 'bg-[#0e0e13] border-amber-500/20' : 'bg-amber-50/40 border-amber-200'}`} />
              </div>
            </>
          )}

          <div>
            <label className="text-xs font-bold opacity-75">Скорость речи TTS: {appState.audioSettings.rate}x</label>
            <input
              type="range"
              min="0.75"
              max="1.25"
              step="0.05"
              value={appState.audioSettings.rate}
              onChange={(e) => setAppState((prev) => ({ ...prev, audioSettings: { ...prev.audioSettings, rate: Number(e.target.value) } }))}
              className="w-full mt-2 accent-amber-400"
            />
          </div>

          <div className={`p-3.5 rounded-2xl border space-y-3 ${dark ? 'bg-[#0e0e13] border-amber-500/20' : 'bg-amber-50/50 border-amber-200'}`}>
            <div className="text-xs font-extrabold text-amber-400">🎙️ Голос Анны AI (Русский и English)</div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-[11px] font-bold opacity-75">🇷🇺 Русский голос</label>
                <button
                  type="button"
                  onClick={() => SpeechService.speakText('Привет! Я Анна, твой персональный учитель английского. Давай заниматься вместе!', 'ru-RU', appState.audioSettings.rate)}
                  className="text-[11px] font-bold text-amber-400 hover:underline"
                >
                  🔊 Тест RU
                </button>
              </div>
              <select
                value={appState.audioSettings.ruVoice || ''}
                onChange={(e) => setAppState((prev) => ({ ...prev, audioSettings: { ...prev.audioSettings, ruVoice: e.target.value } }))}
                className={`w-full px-3 py-2 rounded-xl text-xs border ${dark ? 'bg-[#16161e] border-amber-500/20' : 'bg-white border-amber-200'}`}
              >
                <option value="">✨ Авто (лучший женский нейроголос)</option>
                {ruVoices.map((v) => <option key={v.name} value={v.name}>{v.name}</option>)}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-[11px] font-bold opacity-75">🇬🇧 Английский голос</label>
                <button
                  type="button"
                  onClick={() => SpeechService.speakText('Hello! I am Anna, your AI English tutor. Let us practice speaking with confidence!', 'en-US', appState.audioSettings.rate)}
                  className="text-[11px] font-bold text-amber-400 hover:underline"
                >
                  🔊 Тест EN
                </button>
              </div>
              <select
                value={appState.audioSettings.enVoice || ''}
                onChange={(e) => setAppState((prev) => ({ ...prev, audioSettings: { ...prev.audioSettings, enVoice: e.target.value } }))}
                className={`w-full px-3 py-2 rounded-xl text-xs border ${dark ? 'bg-[#16161e] border-amber-500/20' : 'bg-white border-amber-200'}`}
              >
                <option value="">✨ Авто (лучший женский нейроголос)</option>
                {enVoices.map((v) => <option key={v.name} value={v.name}>{v.name}</option>)}
              </select>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <button type="button" onClick={onReset} className="text-xs font-bold text-rose-400 hover:underline">Сбросить прогресс</button>
            <button type="submit" className="gold-btn px-5 py-2.5 rounded-full text-sm font-extrabold">Сохранить</button>
          </div>
          {savedToast && <div className="text-xs font-bold text-emerald-400">✓ Настройки сохранены!</div>}
        </div>
      </form>
    </div>
  );
}
