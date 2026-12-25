// Trilingual Translator Service: Russian (ru) <-> English (en) <-> Uzbek (uz)
// Uses: 1) User's OpenAI/Gemini API if configured, 2) Free MyMemory public translation API, 3) Built-in RU-EN-UZ dictionary fallback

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

function lookupLocal(text, fromLang, toLang) {
  const norm = normalize(text);
  if (!norm) return null;

  const phraseMatch = PHRASEBOOK.find((item) => normalize(item[fromLang]) === norm);
  if (phraseMatch) {
    return {
      translated: phraseMatch[toLang],
      allThree: { ru: phraseMatch.ru, en: phraseMatch.en, uz: phraseMatch.uz },
      source: 'Phrasebook'
    };
  }

  const dictMatch = MINI_DICT.find((item) => normalize(item[fromLang]) === norm);
  if (dictMatch) {
    return {
      translated: dictMatch[toLang],
      allThree: { ru: dictMatch.ru, en: dictMatch.en, uz: dictMatch.uz },
      source: 'Dictionary'
    };
  }

  return null;
}

async function fetchMyMemory(text, fromLang, toLang) {
  if (fromLang === toLang) return text;
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${fromLang}|${toLang}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const translated = data?.responseData?.translatedText;
  if (!translated) throw new Error('Empty translation');
  return translated;
}

async function translateWithAI(text, fromLang, toLang, apiConfig) {
  const langNames = { ru: 'Russian', en: 'English', uz: 'Uzbek (Latin script)' };
  const prompt = `Translate the following text from ${langNames[fromLang]} to ${langNames[toLang]}, and also provide accurate natural versions in Russian, English, and Uzbek (Latin script).
Return valid JSON ONLY:
{
  "translated": "translation in ${langNames[toLang]}",
  "allThree": { "ru": "...", "en": "...", "uz": "..." },
  "note": "very brief helpful note in Russian/Uzbek if useful, or empty string"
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

  if (fromLang === toLang) {
    return { translated: trimmed, allThree: { [fromLang]: trimmed }, source: 'Same language' };
  }

  // 1. Instant local exact match
  const local = lookupLocal(trimmed, fromLang, toLang);
  if (local) return local;

  // 2. If user has OpenAI or Gemini API key configured, use AI for highest accuracy
  if (apiConfig && apiConfig.provider !== 'builtin' && apiConfig.apiKey && apiConfig.apiKey.trim()) {
    try {
      const aiRes = await translateWithAI(trimmed, fromLang, toLang, apiConfig);
      if (aiRes && aiRes.translated) return aiRes;
    } catch (_) {
      // Fall through to free live API
    }
  }

  // 3. Free live translation API (Russian <-> English <-> Uzbek)
  try {
    const mainTranslated = await fetchMyMemory(trimmed, fromLang, toLang);
    const allThree = { [fromLang]: trimmed, [toLang]: mainTranslated };

    if (includeAllThree) {
      const thirdLang = ['ru', 'en', 'uz'].find((l) => l !== fromLang && l !== toLang);
      if (thirdLang) {
        try {
          allThree[thirdLang] = await fetchMyMemory(trimmed, fromLang, thirdLang);
        } catch (_) {
          allThree[thirdLang] = '';
        }
      }
    }

    return { translated: mainTranslated, allThree, source: 'Live Translator' };
  } catch (err) {
    return {
      translated: '',
      error: 'Интернет-соединение недоступно для онлайн-перевода. Вы можете использовать фразы из разговорника ниже или подключить AI API.',
      source: 'Offline'
    };
  }
}

