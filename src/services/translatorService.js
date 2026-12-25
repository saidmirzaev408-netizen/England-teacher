// High-Accuracy Trilingual Translator Service: Russian (ru) <-> English (en) <-> Uzbek (uz)
// Pipeline:
// 1) User's OpenAI / Gemini API (if configured in Profile)
// 2) Google Translate Neural Engine (translate.googleapis.com GTX - fast, accurate RU/EN/UZ, CORS-friendly)
// 3) Lingva / MyMemory fallbacks + built-in local phrasebook/dictionary

export const LANGUAGES = [
  { code: 'ru', name: 'Русский', native: 'Русский', flag: '🇷🇺', speechLang: 'ru-RU' },
  { code: 'en', name: 'English', native: 'English', flag: '🇬🇧', speechLang: 'en-US' },
  { code: 'uz', name: "O'zbekcha", native: "O'zbekcha", flag: '🇺🇿', speechLang: 'uz-UZ' }
];

export const PHRASEBOOK = [
  { category: 'Приветствия / Salomlashish', ru: 'Привет! Как дела?', en: 'Hello! How are you?', uz: 'Salom! Ishlaringiz qalay?' },
  { category: 'Приветствия / Salomlashish', ru: 'Доброе утро!', en: 'Good morning!', uz: 'Xayrli tong!' },
  { category: 'Приветствия / Salomlashish', ru: 'Большое спасибо!', en: 'Thank you very much!', uz: 'Katta rahmat!' },
  { category: 'Приветствия / Salomlashish', ru: 'Приятно познакомиться', en: 'Nice to meet you', uz: 'Tanishganimdan xursandman' },
  { category: 'Учёба / Ta’lim', ru: 'Я учу английский язык', en: 'I am learning English', uz: 'Men ingliz tilini o‘rganyapman' },
  { category: 'Учёба / Ta’lim', ru: 'Объясните это правило, пожалуйста', en: 'Please explain this rule', uz: 'Iltimos, bu qoidani tushuntirib bering' },
  { category: 'Учёба / Ta’lim', ru: 'Как это сказать по-английски?', en: 'How do you say this in English?', uz: 'Buni inglizcha qanday aytiladi?' },
  { category: 'Учёба / Ta’lim', ru: 'Я понимаю, но мне сложно говорить', en: 'I understand, but it is hard for me to speak', uz: 'Tushunaman, lekin gapirish menga qiyin' },
  { category: 'Кафе и город / Kafe va shahar', ru: 'Можно мне чашку кофе, пожалуйста?', en: 'Could I have a cup of coffee, please?', uz: 'Menga bir finjon qahva bersangiz, iltimos?' },
  { category: 'Кафе и город / Kafe va shahar', ru: 'Сколько это стоит?', en: 'How much does it cost?', uz: 'Bu qancha turadi?' },
  { category: 'Кафе и город / Kafe va shahar', ru: 'Где находится ближайшая станция?', en: 'Where is the nearest station?', uz: 'Eng yaqin bekat qayerda joylashgan?' },
  { category: 'Работа / Ish', ru: 'Я работаю программистом', en: 'I work as a software developer', uz: 'Men dasturchi bo‘lib ishlayman' },
  { category: 'Работа / Ish', ru: 'С нетерпением жду вашего ответа', en: 'I look forward to your reply', uz: 'Javobingizni intizorlik bilan kutaman' },
  { category: 'Повседневное / Kundalik', ru: 'Хорошего дня!', en: 'Have a great day!', uz: 'Kuningiz xayrli o‘tsin!' },
  { category: 'Повседневное / Kundalik', ru: 'Я полностью согласен с вами', en: 'I completely agree with you', uz: 'Siz bilan to‘liq roziman' }
];

const MINI_DICT = [
  { ru: 'привет', en: 'hello', uz: 'salom' },
  { ru: 'спасибо', en: 'thank you', uz: 'rahmat' },
  { ru: 'пожалуйста', en: 'please', uz: 'iltimos' },
  { ru: 'да', en: 'yes', uz: 'ha' },
  { ru: 'нет', en: 'no', uz: 'yo‘q' },
  { ru: 'вода', en: 'water', uz: 'suv' },
  { ru: 'книга', en: 'book', uz: 'kitob' },
  { ru: 'учитель', en: 'teacher', uz: 'o‘qituvchi' },
  { ru: 'студент', en: 'student', uz: 'talaba' },
  { ru: 'школа', en: 'school', uz: 'maktab' },
  { ru: 'работа', en: 'work', uz: 'ish' },
  { ru: 'время', en: 'time', uz: 'vaqt' },
  { ru: 'друг', en: 'friend', uz: 'do‘st' },
  { ru: 'семья', en: 'family', uz: 'oila' },
  { ru: 'дом', en: 'home', uz: 'uy' },
  { ru: 'английский', en: 'English', uz: 'ingliz tili' },
  { ru: 'русский', en: 'Russian', uz: 'rus tili' },
  { ru: 'узбекский', en: 'Uzbek', uz: 'o‘zbek tili' },
  { ru: 'переводчик', en: 'translator', uz: 'tarjimon' },
  { ru: 'язык', en: 'language', uz: 'til' },
  { ru: 'учить', en: 'learn', uz: 'o‘rganmoq' },
  { ru: 'говорить', en: 'speak', uz: 'gapirmoq' },
  { ru: 'понимать', en: 'understand', uz: 'tushunmoq' },
  { ru: 'любовь', en: 'love', uz: 'sevgi' },
  { ru: 'мир', en: 'world', uz: 'dunyo' },
  { ru: 'сегодня', en: 'today', uz: 'bugun' },
  { ru: 'завтра', en: 'tomorrow', uz: 'ertaga' },
  { ru: 'вчера', en: 'yesterday', uz: 'kecha' },
  { ru: 'хорошо', en: 'good', uz: 'yaxshi' },
  { ru: 'отлично', en: 'excellent', uz: 'a’lo' }
];

function normalize(str) {
  return (str || '').trim().toLowerCase().replace(/[!?.,]/g, '');
}

function detectActualLang(text, fallbackLang) {
  const hasCyrillic = /[а-яёА-ЯЁ]/.test(text);
  const hasUzbekSpecific = /\b(men|sen|siz|biz|ular|qanday|nima|uchun|yaxshi|salom|rahmat|bilan|kerak|o'zbek|o‘zbek|bo'l|qil|bor|yo'q|kecha|bugun|ertaga)\b/i.test(text);
  if (hasCyrillic) return 'ru';
  if (hasUzbekSpecific) return 'uz';
  return fallbackLang || 'auto';
}

function lookupLocal(text, fromLang, toLang) {
  const norm = normalize(text);
  if (!norm) return null;

  const phraseMatch = PHRASEBOOK.find((item) =>
    normalize(item[fromLang]) === norm ||
    normalize(item.ru) === norm ||
    normalize(item.en) === norm ||
    normalize(item.uz) === norm
  );
  if (phraseMatch) {
    return {
      translated: phraseMatch[toLang],
      allThree: { ru: phraseMatch.ru, en: phraseMatch.en, uz: phraseMatch.uz },
      source: 'Phrasebook'
    };
  }

  const dictMatch = MINI_DICT.find((item) =>
    normalize(item[fromLang]) === norm ||
    normalize(item.ru) === norm ||
    normalize(item.en) === norm ||
    normalize(item.uz) === norm
  );
  if (dictMatch) {
    return {
      translated: dictMatch[toLang],
      allThree: { ru: dictMatch.ru, en: dictMatch.en, uz: dictMatch.uz },
      source: 'Dictionary'
    };
  }

  return null;
}

// Primary Engine: Google Translate Neural GTX (very accurate for RU <-> EN <-> UZ)
async function fetchGoogleTranslate(text, fromLang, toLang) {
  const sl = fromLang || 'auto';
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(sl)}&tl=${encodeURIComponent(toLang)}&dt=t&q=${encodeURIComponent(text)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Google GTX HTTP ${res.status}`);
  const data = await res.json();
  if (!Array.isArray(data) || !Array.isArray(data[0])) {
    throw new Error('Invalid Google GTX response');
  }
  const joined = data[0]
    .map((chunk) => (Array.isArray(chunk) ? chunk[0] : ''))
    .join('')
    .trim();
  if (!joined) throw new Error('Empty Google GTX translation');
  return joined;
}

// Secondary Backup: Lingva Translate
async function fetchLingva(text, fromLang, toLang) {
  const sl = fromLang === 'auto' ? 'auto' : fromLang;
  const url = `https://lingva.ml/api/v1/${encodeURIComponent(sl)}/${encodeURIComponent(toLang)}/${encodeURIComponent(text)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Lingva HTTP ${res.status}`);
  const data = await res.json();
  if (!data?.translation) throw new Error('Empty Lingva translation');
  return data.translation.trim();
}

// Tertiary Backup: MyMemory
async function fetchMyMemory(text, fromLang, toLang) {
  const sl = fromLang === 'auto' ? 'en' : fromLang;
  if (sl === toLang) return text;
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sl}|${toLang}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`MyMemory HTTP ${res.status}`);
  const data = await res.json();
  const translated = data?.responseData?.translatedText;
  if (!translated || translated.includes('MYMEMORY WARNING')) throw new Error('MyMemory unavailable');
  return translated.trim();
}

async function translateSinglePair(text, fromLang, toLang) {
  if (fromLang === toLang && fromLang !== 'auto') return { text, source: 'Exact' };

  try {
    const g = await fetchGoogleTranslate(text, 'auto', toLang);
    return { text: g, source: 'Google Neural' };
  } catch (_) {}

  try {
    const l = await fetchLingva(text, fromLang, toLang);
    return { text: l, source: 'Lingva Neural' };
  } catch (_) {}

  const m = await fetchMyMemory(text, fromLang, toLang);
  return { text: m, source: 'MyMemory' };
}

async function translateWithAI(text, fromLang, toLang, apiConfig) {
  const langNames = { ru: 'Russian', en: 'English', uz: 'Uzbek (Latin script)' };
  const prompt = `Translate the following text accurately and naturally into Russian, English, and Uzbek (Latin script).
Main target language: ${langNames[toLang]}.
Return valid JSON ONLY:
{
  "translated": "accurate natural translation in ${langNames[toLang]}",
  "allThree": { "ru": "...", "en": "...", "uz": "..." },
  "note": ""
}
Text: "${text}"`;

  if (apiConfig.provider === 'openai') {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiConfig.apiKey.trim()}` },
      body: JSON.stringify({
        model: apiConfig.model || 'gpt-4o-mini',
        response_format: { type: 'json_object' },
        messages: [{ role: 'user', content: prompt }]
      })
    });
    if (!res.ok) throw new Error(`OpenAI HTTP ${res.status}`);
    const data = await res.json();
    return { ...JSON.parse(data.choices[0].message.content), source: 'OpenAI' };
  }

  if (apiConfig.provider === 'gemini') {
    const model = apiConfig.model || 'gemini-2.0-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiConfig.apiKey.trim())}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: 'application/json' }
      })
    });
    if (!res.ok) throw new Error(`Gemini HTTP ${res.status}`);
    const data = await res.json();
    const raw = data.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
    return { ...JSON.parse(raw), source: 'Gemini' };
  }

  return null;
}

export async function translateText(text, fromLang, toLang, { apiConfig = null, includeAllThree = true } = {}) {
  const trimmed = (text || '').trim();
  if (!trimmed) return { translated: '', allThree: null, source: '' };

  const detectedFrom = detectActualLang(trimmed, fromLang);

  // 1. Instant local exact match
  const local = lookupLocal(trimmed, detectedFrom, toLang);
  if (local) return local;

  // 2. User's OpenAI / Gemini API if configured
  if (apiConfig && apiConfig.provider !== 'builtin' && apiConfig.apiKey && apiConfig.apiKey.trim()) {
    try {
      const aiRes = await translateWithAI(trimmed, detectedFrom, toLang, apiConfig);
      if (aiRes && aiRes.translated) return aiRes;
    } catch (_) {}
  }

  // 3. Google Neural Translate (parallelized for all 3 languages!)
  try {
    if (includeAllThree) {
      const targetCodes = ['ru', 'en', 'uz'];
      const results = await Promise.all(
        targetCodes.map(async (code) => {
          if (code === detectedFrom) return [code, trimmed, 'Original'];
          try {
            const r = await translateSinglePair(trimmed, detectedFrom, code);
            return [code, r.text, r.source];
          } catch (_) {
            return [code, '', ''];
          }
        })
      );

      const allThree = {};
      let sourceLabel = 'Google Neural';
      for (const [code, val, src] of results) {
        allThree[code] = val;
        if (code === toLang && src) sourceLabel = src;
      }

      const mainTranslated = allThree[toLang] || trimmed;
      if (!mainTranslated) throw new Error('No translation');

      return {
        translated: mainTranslated,
        allThree,
        source: sourceLabel
      };
    }

    const single = await translateSinglePair(trimmed, detectedFrom, toLang);
    return {
      translated: single.text,
      allThree: { [detectedFrom]: trimmed, [toLang]: single.text },
      source: single.source
    };
  } catch (_) {
    return {
      translated: '',
      error: 'Tarjima xizmatiga ulanib bo‘lmadi. Internet aloqasini tekshiring yoki Profile bo‘limida AI API ulang.',
      source: 'Offline'
    };
  }
}
