// Web Speech API Service: Speech-to-Text (RU & EN) + Bilingual Text-to-Speech
window.SpeechService = (function () {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  let activeRecognition = null;

  function isSTTSupported() {
    return Boolean(SpeechRecognition);
  }

  function isTTSSupported() {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  function pickVoice(langPrefix) {
    if (!isTTSSupported()) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const prefix = langPrefix.toLowerCase();
    // Prefer Google / Microsoft natural voices when available
    const preferred = voices.find(
      (v) =>
        v.lang.toLowerCase().startsWith(prefix) &&
        (v.name.includes('Google') || v.name.includes('Microsoft') || v.name.includes('Natural') || v.name.includes('Svetlana') || v.name.includes('Irina') || v.name.includes('Aria'))
    );
    if (preferred) return preferred;
    return voices.find((v) => v.lang.toLowerCase().startsWith(prefix)) || null;
  }

  function stopSpeaking() {
    if (isTTSSupported()) {
      window.speechSynthesis.cancel();
    }
  }

  function speakText(text, lang = 'ru-RU', rate = 1.0, onStart, onEnd) {
    if (!isTTSSupported() || !text) {
      if (onEnd) onEnd();
      return;
    }
    window.speechSynthesis.cancel();

    // Clean markdown symbols before speaking
    const clean = text
      .replace(/[*_`#]/g, '')
      .replace(/→/g, ' — ')
      .replace(/\s+/g, ' ')
      .trim();

    if (!clean) {
      if (onEnd) onEnd();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(clean);
    utterance.lang = lang;
    utterance.rate = rate;
    utterance.pitch = 1.02;

    const voice = pickVoice(lang.slice(0, 2));
    if (voice) utterance.voice = voice;

    utterance.onstart = () => {
      if (onStart) onStart();
    };
    utterance.onend = () => {
      if (onEnd) onEnd();
    };
    utterance.onerror = () => {
      if (onEnd) onEnd();
    };

    window.speechSynthesis.speak(utterance);
  }

  // Speaks Russian explanation first, then English phrase in natural English voice
  function speakBilingual(segments, rate = 1.0, onStart, onEnd) {
    if (!isTTSSupported() || !segments || segments.length === 0) {
      if (onEnd) onEnd();
      return;
    }
    window.speechSynthesis.cancel();

    const validSegments = segments
      .map((s) => ({
        lang: s.lang || 'ru-RU',
        text: (s.text || '').replace(/[*_`#]/g, '').replace(/\s+/g, ' ').trim()
      }))
      .filter((s) => s.text.length > 0);

    if (validSegments.length === 0) {
      if (onEnd) onEnd();
      return;
    }

    let index = 0;
    if (onStart) onStart();

    function speakNext() {
      if (index >= validSegments.length) {
        if (onEnd) onEnd();
        return;
      }
      const seg = validSegments[index++];
      const u = new SpeechSynthesisUtterance(seg.text);
      u.lang = seg.lang;
      u.rate = seg.lang.startsWith('en') ? Math.max(0.85, rate * 0.96) : rate;
      const voice = pickVoice(seg.lang.slice(0, 2));
      if (voice) u.voice = voice;
      u.onend = speakNext;
      u.onerror = speakNext;
      window.speechSynthesis.speak(u);
    }

    speakNext();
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
        if (res.isFinal) {
          finalTranscript += res[0].transcript;
        } else {
          interim += res[0].transcript;
        }
      }
      if (onInterim) onInterim((finalTranscript + ' ' + interim).trim());
      if (finalTranscript && onFinal) {
        onFinal(finalTranscript.trim());
      }
    };

    recognition.onerror = (event) => {
      const map = {
        'not-allowed': 'Доступ к микрофону запрещён. Разрешите микрофон в настройках браузера.',
        'no-speech': 'Речь не распознана. Попробуйте говорить чуть громче и ближе к микрофону.',
        'network': 'Ошибка сети при распознавании речи.',
        'aborted': ''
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
    } catch (e) {
      if (onError) onError('Не удалось запустить микрофон. Попробуйте ещё раз.');
      return false;
    }
  }

  function stopListening() {
    if (activeRecognition) {
      try {
        activeRecognition.stop();
      } catch (_) {}
      activeRecognition = null;
    }
  }

  // Preload voices in Chrome
  if (isTTSSupported()) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.getVoices();
    };
  }

  return {
    isSTTSupported,
    isTTSSupported,
    speakText,
    speakBilingual,
    stopSpeaking,
    startListening,
    stopListening
  };
})();

