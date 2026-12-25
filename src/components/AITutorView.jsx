import React, { useEffect, useRef } from 'react';
import { Icon, renderRichText } from './Icons';
import { AITeacherAvatar } from './AITeacherAvatar';
import { SpeechService } from '../services/speechService';

export function AITutorView({
  dark, appState, setAppState, chatMessages, setChatMessages, chatInput, setChatInput,
  handleSendChat, aiMode, setAiMode, micLang, setMicLang, isListening, interimSpeech,
  speechError, isSpeaking, isThinking, toggleVoiceMic, speakAIMessage, stopSpeaking
}) {
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isThinking]);

  const quickPrompts = [
    'My day is going great!',
    'I am a little tired today',
    'Today I worked and studied English',
    'I love drinking coffee and relaxing',
    'Let us talk about travel and London',
    'What are your plans for the weekend?'
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 animate-fade-in">
      {/* LEFT PANEL: VOICE TEACHER */}
      <div className={`lg:col-span-4 rounded-[24px] p-6 flex flex-col justify-between ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200 shadow-sm'}`}>
        <div className="text-center">
          <div className="flex items-center justify-between mb-4">
            <span className={`px-3 py-1 rounded-full text-[11px] font-bold border ${dark ? 'bg-amber-400/15 border-amber-400/30 text-amber-300' : 'bg-amber-50 border-amber-200 text-amber-800'}`}>
              ★ AI Voice Teacher
            </span>
            <span className="text-xs font-bold text-emerald-400">Level: {appState.profile.level}</span>
          </div>

          <div className="py-3">
            <AITeacherAvatar size="lg" isSpeaking={isSpeaking} isListening={isListening} isThinking={isThinking} darkMode={dark} />
          </div>

          <h2 className="text-xl font-extrabold mt-2 gold-text">Анна AI</h2>
          <p className={`text-xs mt-1 ${dark ? 'text-stone-400' : 'text-slate-500'}`}>
            {isListening
              ? '🎙️ Слушаю вас внимательно... Говорите!'
              : isSpeaking
                ? '🔊 Анна объясняет и произносит фразы...'
                : isThinking
                  ? '✨ Подбираю лучшее объяснение...'
                  : 'Нажмите на микрофон, чтобы говорить на русском или английском'}
          </p>

          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              onClick={toggleVoiceMic}
              className={`inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-extrabold transition transform hover:scale-[1.02] ${isListening ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30' : 'gold-btn'
                }`}
            >
              <Icon name={isListening ? 'MicOff' : 'Mic'} className="w-5 h-5" />
              <span>{isListening ? 'Остановить запись' : 'Говорить в микрофон'}</span>
            </button>
            {isSpeaking && (
              <button onClick={stopSpeaking} title="Остановить озвучку" className="p-3 rounded-full bg-amber-500/15 border border-amber-400/30 text-rose-400 hover:bg-rose-500 hover:text-white transition">
                <Icon name="StopCircle" className="w-5 h-5" />
              </button>
            )}
          </div>

          {interimSpeech && (
            <div className="mt-3 p-3 rounded-xl bg-amber-400/10 border border-amber-400/25 text-xs font-medium text-amber-200">«{interimSpeech}»</div>
          )}
          {speechError && (
            <div className="mt-3 p-3 rounded-xl bg-rose-500/10 text-xs text-rose-400">{speechError}</div>
          )}

          <div className={`mt-6 p-4 rounded-2xl border text-left space-y-3 ${dark ? 'bg-[#0e0e13] border-amber-500/15' : 'bg-amber-50/50 border-amber-200'}`}>
            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider opacity-70">Язык микрофона (STT)</label>
              <div className="grid grid-cols-2 gap-2 mt-1.5">
                <button
                  onClick={() => setMicLang('ru-RU')}
                  className={`py-2 rounded-xl text-xs font-bold transition ${micLang === 'ru-RU' ? 'gold-btn' : dark ? 'bg-white/5 text-stone-300' : 'bg-white text-slate-700'}`}
                >
                  🇷🇺 Русский
                </button>
                <button
                  onClick={() => setMicLang('en-US')}
                  className={`py-2 rounded-xl text-xs font-bold transition ${micLang === 'en-US' ? 'gold-btn' : dark ? 'bg-white/5 text-stone-300' : 'bg-white text-slate-700'}`}
                >
                  🇬🇧 English
                </button>
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider opacity-70">Режим общения ИИ</label>
              <div className="grid grid-cols-2 gap-2 mt-1.5">
                <button
                  onClick={() => setAiMode('bilingual')}
                  className={`py-2 rounded-xl text-xs font-bold transition ${aiMode === 'bilingual' ? 'gold-btn' : dark ? 'bg-white/5 text-stone-300' : 'bg-white text-slate-700'}`}
                >
                  RU + EN
                </button>
                <button
                  onClick={() => setAiMode('english')}
                  className={`py-2 rounded-xl text-xs font-bold transition ${aiMode === 'english' ? 'gold-btn' : dark ? 'bg-white/5 text-stone-300' : 'bg-white text-slate-700'}`}
                >
                  Диалог EN
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-xs font-semibold">Авто-озвучка ответов</span>
              <button
                onClick={() =>
                  setAppState((prev) => ({
                    ...prev,
                    audioSettings: { ...prev.audioSettings, autoSpeak: !prev.audioSettings.autoSpeak }
                  }))
                }
                className={`w-11 h-6 rounded-full transition p-0.5 ${appState.audioSettings.autoSpeak ? 'bg-amber-400' : 'bg-stone-600'}`}
              >
                <div className={`w-5 h-5 rounded-full bg-black transition-transform ${appState.audioSettings.autoSpeak ? 'translate-x-5' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL: REAL-TIME AI CHAT */}
      <div className={`lg:col-span-8 rounded-[24px] flex flex-col h-[690px] overflow-hidden ${dark ? 'luxury-card-dark' : 'bg-white border border-amber-200 shadow-sm'}`}>
        <div className={`px-6 py-4 border-b flex items-center justify-between ${dark ? 'border-amber-500/15 bg-[#101015]' : 'border-amber-100 bg-amber-50/40'}`}>
          <div>
            <div className="font-extrabold text-base flex items-center gap-2">
              <span>Интерактивный ИИ-чат</span>
              <span className="text-[10px] px-2.5 py-0.5 rounded-full font-bold bg-amber-400/15 text-amber-300 border border-amber-400/30">
                {appState.apiConfig.provider === 'builtin' ? 'Smart AI Tutor' : appState.apiConfig.provider.toUpperCase()}
              </span>
            </div>
            <div className={`text-xs ${dark ? 'text-stone-400' : 'text-slate-500'}`}>Живой диалог на английском + перевод на русский и полезные фразы</div>
          </div>
          <button
            onClick={() => setChatMessages(chatMessages.slice(0, 1))}
            className={`text-xs font-bold px-3.5 py-1.5 rounded-full border transition ${dark ? 'border-amber-500/25 text-amber-200 hover:bg-amber-500/10' : 'border-amber-200 hover:bg-white'}`}
          >
            Очистить чат
          </button>
        </div>

        <div className={`px-5 py-2.5 border-b flex items-center gap-2 overflow-x-auto ${dark ? 'border-amber-500/10' : 'border-amber-100'}`}>
          {quickPrompts.map((p, idx) => (
            <button
              key={idx}
              onClick={() => handleSendChat(p)}
              className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-semibold border transition ${dark ? 'bg-[#17171f] border-amber-400/20 text-amber-200 hover:border-amber-400/60' : 'bg-amber-50 border-amber-200 text-amber-900 hover:bg-amber-100'
                }`}
            >
              {p}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {chatMessages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.sender === 'user' ? (
                <div className="max-w-[80%] rounded-2xl rounded-br-sm px-4 py-3 gold-btn shadow-md">
                  <div className="text-sm font-semibold leading-relaxed">{msg.text}</div>
                  <div className="text-[10px] opacity-70 text-right mt-1">{msg.time}</div>
                </div>
              ) : (
                <div className={`max-w-[88%] rounded-2xl rounded-bl-sm p-4 border space-y-3 ${dark ? 'bg-[#15151c] border-amber-500/20' : 'bg-amber-50/40 border-amber-200'}`}>
                  {msg.enText && (
                    <div className={`p-3.5 rounded-2xl border ${dark ? 'bg-amber-400/10 border-amber-400/35' : 'bg-white border-amber-200'}`}>
                      <div className="flex items-start justify-between gap-2.5">
                        <div>
                          <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400 mb-1">🇬🇧 Anna AI (English)</div>
                          <div className="text-[15px] font-bold leading-snug">{msg.enText}</div>
                          {msg.enTranslationRu && (
                            <div className={`text-xs mt-2 pt-2 border-t border-amber-400/20 ${dark ? 'text-amber-100/85' : 'text-slate-700'}`}>
                              <strong className="text-amber-400">🇷🇺 Перевод:</strong> {msg.enTranslationRu}
                            </div>
                          )}
                        </div>
                        <button
                          onClick={() => SpeechService.speakText(msg.enText, 'en-US', appState.audioSettings.rate)}
                          title="Прослушать на английском"
                          className="gold-btn p-2.5 rounded-xl shrink-0"
                        >
                          <Icon name="Volume2" className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {msg.correction && (
                    <div className={`p-3.5 rounded-2xl border ${dark ? 'bg-black/40 border-amber-400/35' : 'bg-amber-50 border-amber-300'}`}>
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400 mb-2">✨ Мягкое исправление</div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold mb-2">
                        <span className="px-2.5 py-1 rounded-lg bg-rose-500/15 text-rose-400 line-through">{msg.correction.original}</span>
                        <span>→</span>
                        <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-400">{msg.correction.corrected}</span>
                      </div>
                      <div className={`text-xs leading-relaxed ${dark ? 'text-stone-300' : 'text-slate-700'}`}>{msg.correction.explanationRu}</div>
                    </div>
                  )}

                  {msg.ruText && <div className="text-xs leading-relaxed whitespace-pre-line opacity-90">{renderRichText(msg.ruText)}</div>}
                  {msg.followUpRu && <div className="text-xs font-medium text-amber-300">💬 {msg.followUpRu}</div>}
                  {msg.apiErrorNote && <div className="text-[11px] text-rose-400">{msg.apiErrorNote}</div>}

                  <div className="flex items-center justify-between pt-1">
                    <button onClick={() => speakAIMessage(msg)} className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-400 hover:underline">
                      <Icon name="Volume2" className="w-3.5 h-3.5" />
                      <span>Озвучить EN + RU</span>
                    </button>
                    <span className="text-[10px] opacity-50">{msg.time}</span>
                  </div>
                </div>
              )}
            </div>
          ))}
          {isThinking && (
            <div className="flex justify-start">
              <div className={`px-4 py-3 rounded-2xl text-xs font-semibold ${dark ? 'bg-[#17171f] text-amber-300' : 'bg-amber-50 text-amber-800'}`}>
                Анна AI анализирует сообщение и готовит ответ...
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendChat(chatInput);
          }}
          className={`p-4 border-t flex items-center gap-2.5 ${dark ? 'border-amber-500/15 bg-[#101015]' : 'border-amber-100 bg-white'}`}
        >
          <button
            type="button"
            onClick={toggleVoiceMic}
            className={`p-3 rounded-full transition ${isListening ? 'bg-rose-600 text-white animate-pulse' : dark ? 'bg-[#181820] border border-amber-400/25 text-amber-300 hover:bg-amber-400/15' : 'bg-amber-50 text-amber-700'}`}
          >
            <Icon name="Mic" className="w-5 h-5" />
          </button>
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="Напишите вопрос на русском или фразу на английском..."
            className={`flex-1 px-4 py-3 rounded-full text-sm border focus:outline-none focus:ring-2 focus:ring-amber-400/50 ${dark ? 'bg-[#181820] border-amber-500/20 text-white placeholder-stone-500' : 'bg-amber-50/40 border-amber-200 text-slate-800'
              }`}
          />
          <button
            type="submit"
            disabled={isThinking || !chatInput.trim()}
            className="gold-btn px-5 py-3 rounded-full font-extrabold text-sm disabled:opacity-50 transition inline-flex items-center gap-2"
          >
            <span>Отправить</span>
            <Icon name="Send" className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
