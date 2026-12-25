import React, { useMemo, useState } from 'react';
import { Icon } from './Icons';
import { SpeechService } from '../services/speechService';

export function VocabularyView({ dark, appState, setAppState, allCards }) {
  const [levelFilter, setLevelFilter] = useState('ALL');
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newWord, setNewWord] = useState({ en: '', ru: '', example: '', level: appState.profile.level });

  const deck = useMemo(() => (levelFilter === 'ALL' ? allCards : allCards.filter((c) => c.level === levelFilter)), [allCards, levelFilter]);
  const safeIndex = deck.length > 0 ? cardIndex % deck.length : 0;
  const current = deck[safeIndex];
  const isMastered = current && appState.masteredCardIds.includes(current.id);

  const handleNext = () => { setFlipped(false); setCardIndex((prev) => (prev + 1) % Math.max(1, deck.length)); };
  const handlePrev = () => { setFlipped(false); setCardIndex((prev) => (prev - 1 + deck.length) % Math.max(1, deck.length)); };

  const toggleMastered = () => {
    if (!current) return;
    setAppState((prev) => {
      const exists = prev.masteredCardIds.includes(current.id);
      const nextIds = exists ? prev.masteredCardIds.filter((id) => id !== current.id) : [...prev.masteredCardIds, current.id];
      return {
        ...prev,
        masteredCardIds: nextIds,
        dailyGoals: nextIds.length >= 5 ? prev.dailyGoals.map((g) => (g.id === 'g2' ? { ...g, done: true } : g)) : prev.dailyGoals
      };
    });
    if (!isMastered) setTimeout(handleNext, 250);
  };

  const handleAddCard = (e) => {
    e.preventDefault();
    if (!newWord.en.trim() || !newWord.ru.trim()) return;
    const created = {
      id: 'custom-' + Date.now(),
      level: newWord.level,
      category: 'My Word',
      en: newWord.en.trim(),
      ipa: '',
      ru: newWord.ru.trim(),
      example: newWord.example.trim() || `I am practicing the word "${newWord.en.trim()}" today.`,
      exampleRu: 'Ваш личный пример из словаря.'
    };
    setAppState((prev) => ({ ...prev, customCards: [...(prev.customCards || []), created] }));
    setNewWord({ en: '', ru: '', example: '', level: appState.profile.level });
    setShowAddForm(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold gold-text">Словарь и флеш-карточки</h1>
          <p className={`text-sm mt-1 ${dark ? 'text-stone-400' : 'text-slate-600'}`}>
            Изучено слов: <strong>{appState.masteredCardIds.length}</strong> из <strong>{allCards.length}</strong>. Нажмите на карточку, чтобы перевернуть.
          </p>
        </div>
        <button onClick={() => setShowAddForm(!showAddForm)} className="gold-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-extrabold">
          <Icon name="Plus" className="w-4 h-4" />
          <span>Добавить слово</span>
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleAddCard} className={`p-5 rounded-[24px] grid grid-cols-1 sm:grid-cols-2 gap-3 ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200 shadow-sm'}`}>
          <input type="text" required placeholder="Английское слово" value={newWord.en} onChange={(e) => setNewWord({ ...newWord, en: e.target.value })} className={`px-3.5 py-2.5 rounded-xl text-sm border ${dark ? 'bg-[#0e0e13] border-amber-500/20' : 'bg-amber-50/40 border-amber-200'}`} />
          <input type="text" required placeholder="Перевод на русский" value={newWord.ru} onChange={(e) => setNewWord({ ...newWord, ru: e.target.value })} className={`px-3.5 py-2.5 rounded-xl text-sm border ${dark ? 'bg-[#0e0e13] border-amber-500/20' : 'bg-amber-50/40 border-amber-200'}`} />
          <input type="text" placeholder="Пример предложения (необязательно)" value={newWord.example} onChange={(e) => setNewWord({ ...newWord, example: e.target.value })} className={`sm:col-span-2 px-3.5 py-2.5 rounded-xl text-sm border ${dark ? 'bg-[#0e0e13] border-amber-500/20' : 'bg-amber-50/40 border-amber-200'}`} />
          <div className="sm:col-span-2 flex justify-end gap-2">
            <button type="button" onClick={() => setShowAddForm(false)} className="px-4 py-2 rounded-full text-xs font-bold opacity-70">Отмена</button>
            <button type="submit" className="gold-btn px-5 py-2 rounded-full text-xs font-extrabold">Сохранить</button>
          </div>
        </form>
      )}

      <div className="flex flex-wrap gap-2">
        {['ALL', 'A1-A2', 'B1-B2', 'C1-C2'].map((lvl) => (
          <button key={lvl} onClick={() => { setLevelFilter(lvl); setCardIndex(0); setFlipped(false); }} className={`px-4 py-1.5 rounded-full text-xs font-bold transition ${levelFilter === lvl ? 'gold-btn' : dark ? 'bg-white/5 text-stone-400' : 'bg-white border border-amber-200 text-slate-700'}`}>
            {lvl === 'ALL' ? 'Все уровни' : lvl}
          </button>
        ))}
      </div>

      {current && (
        <div className="perspective-1000">
          <div onClick={() => setFlipped(!flipped)} className={`relative w-full min-h-[300px] cursor-pointer transition-transform duration-500 transform-style-3d ${flipped ? 'rotate-y-180' : ''}`}>
            <div className={`absolute inset-0 backface-hidden rounded-[26px] p-8 flex flex-col items-center justify-center text-center ${dark ? 'luxury-hero-dark' : 'bg-white border border-amber-200 shadow-lg'}`}>
              <div className="flex items-center gap-2 mb-4">
                <span className="gold-btn px-3 py-1 rounded-full text-xs font-extrabold">{current.level}</span>
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${dark ? 'bg-amber-400/10 border-amber-400/30 text-amber-300' : 'bg-amber-50 border-amber-200 text-amber-800'}`}>{current.category}</span>
                {isMastered && <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500 text-white">Изучено ✓</span>}
              </div>
              <div className="text-4xl sm:text-5xl font-extrabold gold-text">{current.en}</div>
              {current.ipa && <div className="mt-2 text-sm font-mono opacity-60">{current.ipa}</div>}
              <button
                onClick={(e) => { e.stopPropagation(); SpeechService.speakText(current.en, 'en-US', appState.audioSettings.rate); }}
                className="gold-btn mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-extrabold"
              >
                <Icon name="Volume2" className="w-4 h-4" />
                <span>Прослушать произношение</span>
              </button>
              <div className="mt-6 text-xs opacity-50">Нажмите на карточку, чтобы увидеть перевод</div>
            </div>

            <div className={`absolute inset-0 backface-hidden rotate-y-180 rounded-[26px] p-8 flex flex-col items-center justify-center text-center ${dark ? 'luxury-card-dark' : 'bg-amber-50 border border-amber-300 shadow-lg'}`}>
              <div className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">Перевод на русский</div>
              <div className="text-3xl sm:text-4xl font-extrabold mb-5">{current.ru}</div>
              <div className={`max-w-lg p-4 rounded-2xl border ${dark ? 'bg-[#0e0e13] border-amber-500/20' : 'bg-white border-amber-200'}`}>
                <div className="font-bold text-sm text-amber-300">«{current.example}»</div>
                <div className={`text-xs mt-1 ${dark ? 'text-stone-400' : 'text-slate-600'}`}>{current.exampleRu}</div>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); SpeechService.speakText(current.example, 'en-US', appState.audioSettings.rate); }}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:underline"
              >
                <Icon name="Volume2" className="w-4 h-4" />
                <span>Озвучить пример</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button onClick={handlePrev} className={`px-4 py-2.5 rounded-full text-xs font-bold border ${dark ? 'border-amber-500/25 hover:bg-amber-500/10' : 'bg-white border-amber-200'}`}>← Предыдущая</button>
        <div className="flex items-center gap-2.5">
          <button onClick={handleNext} className={`px-4 py-2.5 rounded-full text-xs font-bold border ${dark ? 'border-amber-400/35 text-amber-300' : 'bg-amber-50 border-amber-200 text-amber-800'}`}>Повторить позже</button>
          <button onClick={toggleMastered} className={`px-5 py-2.5 rounded-full text-xs font-extrabold ${isMastered ? 'bg-emerald-600 text-white' : 'gold-btn'}`}>
            {isMastered ? '✓ Изучено (Снять)' : 'Знаю это слово ✓'}
          </button>
        </div>
        <button onClick={handleNext} className={`px-4 py-2.5 rounded-full text-xs font-bold border ${dark ? 'border-amber-500/25 hover:bg-amber-500/10' : 'bg-white border-amber-200'}`}>Следующая ({safeIndex + 1}/{deck.length}) →</button>
      </div>
    </div>
  );
}
