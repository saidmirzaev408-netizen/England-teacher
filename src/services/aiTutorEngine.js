// Natural Conversational AI English Partner (Anna AI)
// Speaks naturally in English about daily life, always provides Russian translation,
// gently corrects mistakes without giving tests, and teaches useful speaking phrases!

const GRAMMAR_RULES = [
  {
    pattern: /\bi am agree\b/i,
    original: 'I am agree',
    corrected: 'I agree',
    explanationRu: 'В английском говорим просто «I agree» (без «am»).',
    exampleEn: 'I totally agree with you!',
    exampleRu: 'Я полностью с тобой согласен!'
  },
  {
    pattern: /\bi (?:have|has) (\d+) years?(?: old)?\b/i,
    replace: (m) => `I am ${m[1]} years old`,
    explanationRu: 'Возраст в английском всегда через «I am ... years old».',
    exampleEn: 'I am 22 years old.',
    exampleRu: 'Мне 22 года.'
  },
  {
    pattern: /\bdepend(?:s)? of\b/i,
    original: 'depend of',
    corrected: 'depend on',
    explanationRu: 'Правильно говорить «depend on» (зависеть от).',
    exampleEn: 'It depends on my mood.',
    exampleRu: 'Это зависит от моего настроения.'
  },
  {
    pattern: /\bexplain me\b/i,
    original: 'explain me',
    corrected: 'explain to me',
    explanationRu: 'После «explain» перед человеком нужен предлог «to»: explain to me.',
    exampleEn: 'Could you explain this phrase to me?',
    exampleRu: 'Не могла бы ты объяснить мне эту фразу?'
  },
  {
    pattern: /\bmake (?:my |the )?homework\b/i,
    original: 'make homework',
    corrected: 'do homework',
    explanationRu: 'Со словом «homework» всегда используется глагол «do».',
    exampleEn: 'I usually do my homework in the evening.',
    exampleRu: 'Я обычно делаю домашку вечером.'
  },
  {
    pattern: /\bdidn'?t went\b/i,
    original: "didn't went",
    corrected: "didn't go",
    explanationRu: 'После «didn\'t» глагол возвращается в 1-ю форму: «didn\'t go».',
    exampleEn: "I didn't go out yesterday.",
    exampleRu: 'Вчера я никуда не выходил.'
  },
  {
    pattern: /\bfeel myself\b/i,
    original: 'feel myself',
    corrected: 'feel',
    explanationRu: 'После «feel» не нужно добавлять «myself». Просто: «I feel great!»',
    exampleEn: 'I feel really relaxed today.',
    exampleRu: 'Сегодня я чувствую себя очень спокойно.'
  },
  {
    pattern: /\bi very like\b/i,
    original: 'I very like',
    corrected: 'I really like',
    explanationRu: 'Перед глаголом «like» ставим «really»: «I really like...».',
    exampleEn: 'I really like talking with you!',
    exampleRu: 'Мне очень нравится с тобой общаться!'
  }
];

// Natural progressive daily conversation flow (never repeats, no tests!)
const CONVERSATION_FLOW = [
  {
    enText: 'How is your day going so far? Did you have a relaxing morning or a busy one?',
    enTranslationRu: 'Как проходит твой день? У тебя было спокойное утро или насыщенное?',
    ruText: '💡 Полезная фраза: **so far** — «пока что / на данный момент».',
    followUpRu: 'Можешь ответить: "My morning was busy, but now I am relaxing" (Утро было занятым, но сейчас я отдыхаю).'
  },
  {
    enText: 'That is really nice to hear! By the way, what did you have for breakfast or lunch today?',
    enTranslationRu: 'Очень приятно это слышать! Кстати, что ты ел сегодня на завтрак или обед?',
    ruText: '💡 Разговорная связка: **By the way** — «кстати» (отлично звучит в живом диалоге!).',
    followUpRu: 'Можешь ответить: "I had tea and bread" или "I drank a cup of coffee".'
  },
  {
    enText: 'Sounds great! What do you usually like to do in your free time to unwind after a long day?',
    enTranslationRu: 'Звучит здорово! Чем ты обычно любишь заниматься в свободное время, чтобы отдохнуть после долгого дня?',
    ruText: '💡 Классный глагол: **to unwind** — «расслабиться, перевести дух после дел».',
    followUpRu: 'Можешь ответить: "I usually watch movies, listen to music, or walk in the park."'
  },
  {
    enText: 'I love that! Tell me, if you could travel anywhere in the world next month, which city would you visit first?',
    enTranslationRu: 'Мне это очень нравится! Скажи, если бы ты мог поехать куда угодно в следующем месяце, какой город ты бы посетил первым?',
    ruText: '💡 Живая конструкция: **If you could...** — «Если бы ты мог...».',
    followUpRu: 'Можешь ответить: "I would love to visit London!" (Я бы с радостью посетил Лондон!).'
  },
  {
    enText: 'Awesome choice! And what are your plans for this evening or the upcoming weekend?',
    enTranslationRu: 'Отличный выбор! А какие у тебя планы на этот вечер или ближайшие выходные?',
    ruText: '💡 Выражение: **upcoming weekend** — «ближайшие выходные».',
    followUpRu: 'Можешь ответить: "This evening I am going to rest and practice English."'
  },
  {
    enText: 'You are doing wonderfully in our conversation! Is there any topic you love talking about — like movies, tech, sports, or daily life?',
    enTranslationRu: 'Ты прекрасно справляешься с нашим разговором! Есть ли тема, на которую ты обожаешь общаться — например, фильмы, технологии, спорт или повседневная жизнь?',
    ruText: '💡 Совет Анны: не бойся говорить простыми предложениями — главное говорить свободно!',
    followUpRu: 'Назови любую тему на английском или русском, и мы продолжим живой диалог!'
  }
];

function detectMistakes(text) {
  const found = [];
  for (const rule of GRAMMAR_RULES) {
    const match = text.match(rule.pattern);
    if (match) {
      found.push({
        original: rule.original || match[0],
        corrected: rule.replace ? rule.replace(match) : rule.corrected,
        explanationRu: rule.explanationRu,
        exampleEn: rule.exampleEn,
        exampleRu: rule.exampleRu
      });
    }
  }
  return found;
}

function isMostlyRussian(text) {
  const ruChars = (text.match(/[а-яёА-ЯЁ]/g) || []).length;
  const enChars = (text.match(/[a-zA-Z]/g) || []).length;
  return ruChars > enChars;
}

function analyzeWriting(text, level = 'B1-B2') {
  const trimmed = (text || '').trim();
  const words = trimmed.split(/\s+/).filter(Boolean);
  const mistakes = detectMistakes(trimmed);
  const suggestions = [];

  if (words.length < 10) {
    suggestions.push('Попробуйте написать чуть подробнее (хотя бы 15–25 слов), чтобы лучше потренировать связную речь.');
  }
  if (!/[.!?]$/.test(trimmed)) {
    suggestions.push('Не забывайте ставить знак препинания в конце предложения.');
  }
  if (/\bi\b/.test(trimmed)) {
    suggestions.push('Местоимение "I" (я) в английском языке всегда пишется с заглавной буквы!');
  }

  const baseScore = Math.min(100, Math.max(55, 88 - mistakes.length * 12 - (words.length < 10 ? 10 : 0) + (words.length > 20 ? 7 : 0)));

  return {
    wordCount: words.length,
    score: baseScore,
    mistakes,
    suggestions: suggestions.length > 0 ? suggestions : [`Отличный естественный стиль для уровня ${level}!`],
    praiseRu:
      mistakes.length === 0
        ? 'Превосходно! Я не нашла грамматических ошибок в вашем тексте.'
        : `Хорошая работа! Я нашла ${mistakes.length} ${mistakes.length === 1 ? 'момент' : 'момента'} — смотрите разбор ниже.`
  };
}

function generateNaturalReply(userText, history = [], { level = 'B1-B2' } = {}) {
  const text = userText.trim();
  const lower = text.toLowerCase();
  const mistakes = detectMistakes(text);
  const correction = mistakes.length > 0 ? mistakes[0] : null;
  const turn = history.filter((m) => m.sender === 'user').length;

  // 1. Greeting
  if (/^(hi|hello|hey|good morning|good evening|привет|здравствуй|салом|salom)\b/i.test(lower)) {
    return {
      enText: "Hi! It is so lovely to talk with you today. How is your day going? Are you having a good one?",
      enTranslationRu: 'Привет! Так приятно с тобой сегодня пообщаться. Как проходит твой день? Хорошо складывается?',
      ruText: '💡 В разговоре можно ответить коротко и естественно: **«It\'s going great!»** (Отлично проходит!) или **«Pretty good, thanks!»** (Довольно хорошо, спасибо!).',
      correction,
      followUpRu: 'Расскажи мне, как прошёл твой день — на английском или русском!'
    };
  }

  // 2. Positive mood / Good day
  if (/(great|good|fine|amazing|awesome|nice|happy|well|хорош|отличн|супер|прекрасн|нормальн)/i.test(lower)) {
    return {
      enText: "I'm so glad to hear that! What was the best part of your day so far, or what made you smile today?",
      enTranslationRu: 'Я так рада это слышать! Что было лучшим моментом твоего дня пока что, или что заставило тебя улыбнуться сегодня?',
      ruText: '💡 Запомни тёплую фразу: **I\'m so glad to hear that!** — «Я так рад(а) это слышать!»',
      correction,
      followUpRu: 'Попробуй ответить: "Today I spent time with..." или "I finished my work and felt happy!"'
    };
  }

  // 3. Tired / Busy / Hard day
  if (/(tired|busy|hard|bad|stressed|exhausted|устал|занят|тяжел|сложн|плох)/i.test(lower)) {
    return {
      enText: "I totally understand — busy days can really drain your energy! Make sure you get some rest tonight. What usually helps you relax after a long day?",
      enTranslationRu: 'Я тебя полностью понимаю — загруженные дни действительно забирают силы! Обязательно отдохни сегодня вечером. Что обычно помогает тебе расслабиться после долгого дня?',
      ruText: '💡 Естественное выражение: **drain your energy** — «забирать энергию / выматывать».',
      correction,
      followUpRu: 'Можешь ответить: "Drinking hot tea and listening to music helps me relax."'
    };
  }

  // 4. Work / Study / Programming / English
  if (/(work|job|office|study|school|university|code|program|english|работ|учёб|учу|школ|програм|английск)/i.test(lower)) {
    return {
      enText: "That sounds really productive! It's awesome that you are investing time in yourself. What part of your work or studies do you enjoy the most?",
      enTranslationRu: 'Звучит очень продуктивно! Здорово, что ты вкладываешь время в себя. Какая часть твоей работы или учёбы нравится тебе больше всего?',
      ruText: '💡 Полезная фраза: **invest time in yourself** — «вкладывать время в себя / саморазвитие».',
      correction,
      followUpRu: 'Попробуй ответить: "I really enjoy learning new things" (Мне очень нравится узнавать новое).'
    };
  }

  // 5. Food / Coffee / Tea / Cafe
  if (/(coffee|tea|eat|food|breakfast|lunch|dinner|cafe|pizza|кофе|чай|еда|завтрак|обед|ужин|кафе)/i.test(lower)) {
    return {
      enText: "Mmm, that sounds delicious! Nothing beats a warm drink and good food. Do you like cooking at home, or do you prefer visiting cozy cafes?",
      enTranslationRu: 'Ммм, звучит вкусно! Нет ничего лучше тёплого напитка и вкусной еды. Ты любишь готовить дома или предпочитаешь уютные кафе?',
      ruText: '💡 Разговорная идиома: **Nothing beats...** — «Нет ничего лучше, чем...».',
      correction,
      followUpRu: 'Попробуй ответить: "I prefer cooking at home" или "I love cozy cafes!"'
    };
  }

  // 6. Travel / London / Weather / Weekend
  if (/(travel|london|city|country|weather|rain|sun|weekend|plan|путешеств|лондон|погод|выходн|план)/i.test(lower)) {
    return {
      enText: "Oh, I love talking about travel and plans! Walking through London in the evening near Big Ben is magical. Where would you love to go on your next trip?",
      enTranslationRu: 'О, я обожаю говорить о путешествиях и планах! Гулять по вечернему Лондону возле Биг-Бена — просто волшебно. Куда бы ты хотел отправиться в следующую поездку?',
      ruText: '💡 Живая фраза: **I would love to go to...** — «Я бы с огромным удовольствием поехал в...».',
      correction,
      followUpRu: 'Ответь мне: "I would love to visit..." и назови город или страну!'
    };
  }

  // 7. Movies / Music / Sports / Hobbies
  if (/(movie|film|music|song|sport|football|gym|game|book|hobby|фильм|музык|спорт|футбол|игр|книг|хобби)/i.test(lower)) {
    return {
      enText: "That's a fantastic way to spend your free time! Watching movies or listening to music in English is also a secret trick to become fluent faster. What did you watch or listen to recently?",
      enTranslationRu: 'Это потрясающий способ провести свободное время! Смотреть фильмы или слушать музыку на английском — ещё и секретный способ быстрее заговорить свободно. Что ты смотрел или слушал недавно?',
      ruText: '💡 Запомни: **become fluent** — «заговорить свободно (бегло)».',
      correction,
      followUpRu: 'Расскажи про любимый фильм, песню или спорт!'
    };
  }

  // 8. If user asked "how to say..." in Russian
  if (lower.includes('как сказать') || lower.includes('перевед')) {
    return {
      enText: "I'd be happy to help you say that naturally! For example, you can say: \"I had a wonderful day today!\" How did your afternoon go?",
      enTranslationRu: 'С радостью помогу сказать это естественно! Например, можно сказать: «I had a wonderful day today!» (У меня сегодня был замечательный день!). Как прошёл твой день после обеда?',
      ruText: '💡 В живой речи вместо сухого «My day was good» носители часто говорят **«I had a wonderful day!»**.',
      correction,
      followUpRu: 'Попробуй повторить эту фразу голосом или напиши, что ещё ты делал сегодня!'
    };
  }

  // 9. If user wrote in Russian (general conversational thought) -> bridge gently into English conversation!
  if (isMostlyRussian(text)) {
    const step = CONVERSATION_FLOW[turn % CONVERSATION_FLOW.length];
    return {
      enText: step.enText,
      enTranslationRu: step.enTranslationRu,
      ruText: `Я тебя прекрасно поняла! 😊 Продолжаем наш живой диалог на уровне **${level}**.\n${step.ruText}`,
      correction,
      followUpRu: step.followUpRu
    };
  }

  // 10. General English conversational reply (progressive, never repeats!)
  const step = CONVERSATION_FLOW[turn % CONVERSATION_FLOW.length];
  return {
    enText: `That's really interesting! ${step.enText}`,
    enTranslationRu: `Это действительно интересно! ${step.enTranslationRu}`,
    ruText: correction
      ? 'Отличная живая речь! Я мягко поправила одну мелочь выше, чтобы ты звучал ещё естественнее.'
      : step.ruText,
    correction,
    followUpRu: step.followUpRu
  };
}

async function sendMessage(userText, history = [], options = {}) {
  const { level = 'B1-B2', apiConfig = null } = options;

  if (apiConfig && apiConfig.provider && apiConfig.provider !== 'builtin' && apiConfig.apiKey && apiConfig.apiKey.trim()) {
    try {
      const systemPrompt = `You are Anna (Анна AI), a warm, friendly English conversation partner and tutor for Russian-speaking students (level: ${level}).
IMPORTANT RULES:
- Do NOT give tests, quizzes, or dry textbook exercises.
- Have a real, warm, human-like daily conversation in English! Ask natural follow-up questions about their day, mood, work, food, hobbies, plans, etc.
- Always provide an accurate Russian translation of your English message.
- Include one short, helpful Russian speaking tip or phrase explanation in "ruText".
- If the student made a grammar mistake in English, gently put it in "correction", otherwise null.
Respond in valid JSON ONLY:
{
  "enText": "Your warm, natural conversational reply & follow-up question in English",
  "enTranslationRu": "Exact Russian translation of enText",
  "ruText": "Short encouraging note or 1 useful phrase tip in Russian",
  "correction": null or { "original": "...", "corrected": "...", "explanationRu": "...", "exampleEn": "...", "exampleRu": "..." },
  "followUpRu": "Short example in Russian/English showing how the student can reply"
}`;

      if (apiConfig.provider === 'openai') {
        const res = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiConfig.apiKey.trim()}` },
          body: JSON.stringify({
            model: apiConfig.model || 'gpt-4o-mini',
            response_format: { type: 'json_object' },
            messages: [
              { role: 'system', content: systemPrompt },
              ...history.slice(-8).map((m) => ({
                role: m.sender === 'user' ? 'user' : 'assistant',
                content: m.sender === 'user' ? m.text : m.enText || m.ruText || ''
              })),
              { role: 'user', content: userText }
            ]
          })
        });
        if (!res.ok) throw new Error(`OpenAI API HTTP ${res.status}`);
        const data = await res.json();
        return { ...JSON.parse(data.choices[0].message.content), poweredBy: 'OpenAI' };
      }

      if (apiConfig.provider === 'gemini') {
        const model = apiConfig.model || 'gemini-2.0-flash';
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiConfig.apiKey.trim())}`;
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: `${systemPrompt}\n\nStudent says: ${userText}` }] }],
            generationConfig: { responseMimeType: 'application/json' }
          })
        });
        if (!res.ok) throw new Error(`Gemini API HTTP ${res.status}`);
        const data = await res.json();
        const raw = data.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
        return { ...JSON.parse(raw), poweredBy: 'Gemini' };
      }
    } catch (err) {
      const fallback = generateNaturalReply(userText, history, { level });
      return {
        ...fallback,
        apiErrorNote: `Внешний API недоступен (${err.message}). Ответ сгенерирован встроенным собеседником.`
      };
    }
  }

  await new Promise((r) => setTimeout(r, 420));
  return { ...generateNaturalReply(userText, history, { level }), poweredBy: 'Built-in AI' };
}

export const AITutorEngine = {
  sendMessage,
  analyzeWriting,
  detectMistakes
};
