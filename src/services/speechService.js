// Enhanced Voice Service for Anna AI:
// 1) Smart Neural Voice Ranking (Edge Online Natural & Chrome Google voices, female teacher preference)
// 2) Emoji & Markdown cleaning + natural sentence chunking (fixes Chrome 15s cutoff)
// 3) Optional OpenAI Studio HD Voice ("nova") when OpenAI API key is configured
// 4) Custom voice selection & test playback

const SpeechRecognition =
  typeof window !== 'undefined'
    ? window.SpeechRecognition || window.webkitSpeechRecognition || null
    : null;

let activeRecognition = null;
let activeAudio = null;
let preferredVoiceNames = { ru: '', en: '', uz: '' };
let openAIConfig = null;

function isSTTSupported() {
  return Boolean(SpeechRecognition);
}

function isTTSSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

function setVoicePreferences(prefs = {}) {
  preferredVoiceNames = { ...preferredVoiceNames, ...prefs };
}

function setOpenAIConfig(cfg) {
  openAIConfig = cfg;
}

function getAvailableVoices(langPrefix = '') {
  if (!isTTSSupported()) return [];
  const all = window.speechSynthesis.getVoices() || [];
  if (!langPrefix) return all;
  const p = langPrefix.toLowerCase();
  return all.filter((v) => v.lang.toLowerCase().startsWith(p));
}

function scoreVoice(voice, langPrefix) {
  const name = (voice.name || '').toLowerCase();
  const lang = (voice.lang || '').toLowerCase();
  let score = 0;

  if (!lang.startsWith(langPrefix)) return -1000;

  // Highest tier: Microsoft Edge Online Neural female voices
  if (name.includes('natural') || name.includes('online')) score += 120;
  // Second tier: Google neural voices in Chrome
  if (name.includes('google')) score += 95;

  if (langPrefix === 'ru') {
    if (name.includes('svetlana')) score += 60;
    if (name.includes('dariya') || name.includes('daria')) score += 55;
    if (name.includes('milena') || name.includes('katya') || name.includes('alena')) score += 45;
    if (name.includes('irina')) score += 20;
    // Penalize male voices for Anna AI
    if (name.includes('dmitry') || name.includes('pavel') || name.includes('yuri')) score -= 60;
  } else if (langPrefix === 'en') {
    if (name.includes('ava') || name.includes('aria') || name.includes('jenny') || name.includes('sonia') || name.includes('emma')) score += 65;
    if (name.includes('uk english female') || name.includes('samantha') || name.includes('libby') || name.includes('clara')) score += 55;
    if (name.includes('zira') || name.includes('hazel') || name.includes('female')) score += 25;
    // Penalize robotic/male voices
    if (name.includes('david') || name.includes('mark') || name.includes('george') || name.includes('male')) score -= 70;
  } else if (langPrefix === 'uz') {
    if (name.includes('madina')) score += 65;
  }

  // Slight penalty for legacy desktop SAPI voices
  if (name.includes('desktop') && !name.includes('natural')) score -= 20;

  return score;
}

function pickBestVoice(langCode) {
  if (!isTTSSupported()) return null;
  const prefix = (langCode || 'ru').slice(0, 2).toLowerCase();
  const voices = getAvailableVoices(prefix);
  if (voices.length === 0) return null;

  // Check user's explicitly chosen voice first
  const customName = preferredVoiceNames[prefix];
  if (customName) {
    const exact = voices.find((v) => v.name === customName);
    if (exact) return exact;
  }

  const ranked = [...voices].sort((a, b) => scoreVoice(b, prefix) - scoreVoice(a, prefix));
  return ranked[0] || null;
}

function cleanTextForSpeech(text) {
  return (text || '')
    // Remove emojis & pictographs so TTS never reads them aloud
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, ' ')
    .replace(/[*_`#•✓✅💡✨🎙️🔊🇬🇧🇷🇺🇺🇿]/g, ' ')
    .replace(/→/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

function splitIntoChunks(text) {
  // Split into natural sentence chunks (prevents Chrome 15-second TTS cutoff & sounds smoother)
  const raw = text.match(/[^.!?]+[.!?]*/g) || [text];
  const chunks = [];
  let buffer = '';
  for (const part of raw) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    if ((buffer + ' ' + trimmed).length > 170 && buffer) {
      chunks.push(buffer.trim());
      buffer = trimmed;
    } else {
      buffer = buffer ? `${buffer} ${trimmed}` : trimmed;
    }
  }
  if (buffer.trim()) chunks.push(buffer.trim());
  return chunks;
}

function stopSpeaking() {
  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.src = '';
    } catch (_) { }
    activeAudio = null;
  }
  if (isTTSSupported()) {
    window.speechSynthesis.cancel();
  }
}

async function speakWithOpenAI(text, rate = 1.0, onStart, onEnd) {
  if (!openAIConfig || openAIConfig.provider !== 'openai' || !openAIConfig.apiKey?.trim()) {
    return false;
  }
  try {
    const res = await fetch('https://api.openai.com/v1/audio/speech', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${openAIConfig.apiKey.trim()}`
      },
      body: JSON.stringify({
        model: 'tts-1',
        voice: 'nova', // Warm, natural female voice supporting both Russian & English fluently
        input: text,
        speed: Math.min(1.3, Math.max(0.75, rate))
      })
    });
    if (!res.ok) return false;
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    activeAudio = audio;
    audio.onplay = () => onStart && onStart();
    audio.onended = () => {
      URL.revokeObjectURL(url);
      activeAudio = null;
      onEnd && onEnd();
    };
    audio.onerror = () => {
      URL.revokeObjectURL(url);
      activeAudio = null;
      onEnd && onEnd();
    };
    await audio.play();
    return true;
  } catch (_) {
    return false;
  }
}

function speakSegmentsBrowser(segments, rate = 1.0, onStart, onEnd) {
  if (!isTTSSupported() || !segments || segments.length === 0) {
    if (onEnd) onEnd();
    return;
  }
  window.speechSynthesis.cancel();

  // Expand each segment into natural sentence chunks
  const queue = [];
  for (const seg of segments) {
    const cleaned = cleanTextForSpeech(seg.text);
    if (!cleaned) continue;
    const parts = splitIntoChunks(cleaned);
    for (const part of parts) {
      queue.push({ lang: seg.lang || 'ru-RU', text: part });
    }
  }

  if (queue.length === 0) {
    if (onEnd) onEnd();
    return;
  }

  let idx = 0;
  if (onStart) onStart();

  function speakNext() {
    if (idx >= queue.length) {
      if (onEnd) onEnd();
      return;
    }
    const item = queue[idx++];
    const u = new SpeechSynthesisUtterance(item.text);
    const voice = pickBestVoice(item.lang);
    u.lang = voice?.lang || item.lang;
    if (voice) u.voice = voice;

    const isNeural = voice && /natural|online|google/i.test(voice.name);
    // Natural warm pacing: English slightly clearer, Neural voices keep pure pitch 1.0
    const baseRate = item.lang.startsWith('en') ? rate * 0.94 : rate * 0.98;
    u.rate = Math.min(1.3, Math.max(0.7, baseRate));
    u.pitch = isNeural ? 1.0 : 1.06;
    u.volume = 1.0;

    u.onend = () => {
      // Subtle natural breath pause between sentences
      setTimeout(speakNext, 90);
    };
    u.onerror = () => speakNext();
    window.speechSynthesis.speak(u);
  }

  speakNext();
}

async function speakText(text, lang = 'ru-RU', rate = 1.0, onStart, onEnd) {
  stopSpeaking();
  const cleaned = cleanTextForSpeech(text);
  if (!cleaned) {
    if (onEnd) onEnd();
    return;
  }
  // If user connected OpenAI API, use studio HD "nova" voice automatically
  if (openAIConfig?.provider === 'openai' && openAIConfig?.apiKey?.trim()) {
    const ok = await speakWithOpenAI(cleaned, rate, onStart, onEnd);
    if (ok) return;
  }
  speakSegmentsBrowser([{ lang, text: cleaned }], rate, onStart, onEnd);
}

async function speakBilingual(segments, rate = 1.0, onStart, onEnd) {
  stopSpeaking();
  const combined = (segments || []).map((s) => cleanTextForSpeech(s.text)).filter(Boolean).join('. ');
  if (!combined) {
    if (onEnd) onEnd();
    return;
  }
  if (openAIConfig?.provider === 'openai' && openAIConfig?.apiKey?.trim()) {
    const ok = await speakWithOpenAI(combined, rate, onStart, onEnd);
    if (ok) return;
  }
  speakSegmentsBrowser(segments, rate, onStart, onEnd);
}

function startListening({ lang = 'ru-RU', onInterim, onFinal, onError, onEnd }) {
  if (!SpeechRecognition) {
    if (onError) onError('Ваш браузер не поддерживает распознавание речи. Используйте Chrome или Edge.');
    return false;
  }
  stopListening();

  const recognition = new SpeechRecognition();
  recognition.lang = lang;
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  let finalTranscript = '';

  recognition.onresult = (event) => {
    let interim = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const res = event.results[i];
      if (res.isFinal) finalTranscript += res[0].transcript;
      else interim += res[0].transcript;
    }
    if (onInterim) onInterim((finalTranscript + ' ' + interim).trim());
    if (finalTranscript && onFinal) onFinal(finalTranscript.trim());
  };

  recognition.onerror = (event) => {
    const map = {
      'not-allowed': 'Доступ к микрофону запрещён. Разрешите микрофон в настройках браузера.',
      'no-speech': 'Речь не распознана. Попробуйте говорить чуть громче.',
      network: 'Ошибка сети при распознавании речи.',
      aborted: ''
    };
    const msg = map[event.error] !== undefined ? map[event.error] : `Ошибка микрофона: ${event.error}`;
    if (msg && onError) onError(msg);
  };

  recognition.onend = () => {
    activeRecognition = null;
    if (onEnd) onEnd();
  };

  activeRecognition = recognition;
  try {
    recognition.start();
    return true;
  } catch (_) {
    if (onError) onError('Не удалось запустить микрофон. Попробуйте ещё раз.');
    return false;
  }
}

function stopListening() {
  if (activeRecognition) {
    try {
      activeRecognition.stop();
    } catch (_) { }
    activeRecognition = null;
  }
}

if (isTTSSupported()) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

export const SpeechService = {
  isSTTSupported,
  isTTSSupported,
  getAvailableVoices,
  pickBestVoice,
  setVoicePreferences,
  setOpenAIConfig,
  speakText,
  speakBilingual,
  stopSpeaking,
  startListening,
  stopListening
};
