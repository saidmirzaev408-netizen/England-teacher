// Dual-Mode AI English Tutor Engine (Russian Explanations + English Practice + Mistake Correction + Real AI API Support)
window.AITutorEngine = (function () {
  // Common mistakes Russian speakers make in English
  const GRAMMAR_RULES = [
    {
      pattern: /\bi am agree\b/i,
      original: 'I am agree',
      corrected: 'I agree',
      explanationRu: 'Глагол "agree" (соглашаться) в английском не требует глагола "am". Говорим просто: "I agree" (или в отрицании "I do not agree").',
      exampleEn: 'I completely agree with your point.',
      exampleRu: 'Я полностью согласен с твоей точкой зрения.'
    },
    {
      pattern: /\bi (?:have|has) (\d+) years?(?: old)?\b/i,
      replace: (m) => `I am ${m[1]} years old`,
      explanationRu: 'Возраст в английском всегда выражается через глагол "to be" (am/is/are), а не "have"!',
      exampleEn: 'I am 24 years old and I live in Moscow.',
      exampleRu: 'Мне 24 года, и я живу в Москве.'
    },
    {
      pattern: /\bdepend(?:s)? of\b/i,
      original: 'depend of',
      corrected: 'depend on',
      explanationRu: 'Глагол "depend" всегда используется с предлогом "on" (зависеть от), а не "of".',
      exampleEn: 'It depends on the weather.',
      exampleRu: 'Это зависит от погоды.'
    },
    {
      pattern: /\bexplain me\b/i,
      original: 'explain me',
      corrected: 'explain to me',
      explanationRu: 'После "explain" перед человеком всегда нужен предлог "to": explain something TO someone.',
      exampleEn: 'Could you explain this rule to me?',
      exampleRu: 'Не могли бы вы объяснить мне это правило?'
    },
    {
      pattern: /\bmake (?:my |the )?homework\b/i,
      original: 'make homework',
      corrected: 'do homework',
      explanationRu: 'Со словом "homework" всегда используется глагол "do", а не "make".',
      exampleEn: 'I always do my homework in the evening.',
      exampleRu: 'Я всегда делаю домашнее задание вечером.'
    },
    {
      pattern: /\bmore better\b/i,
      original: 'more better',
      corrected: 'much better',
      explanationRu: '"Better" уже является сравнительной степенью. Нельзя добавлять "more" — для усиления используйте "much better".',
      exampleEn: 'My English is much better now!',
      exampleRu: 'Мой английский стал намного лучше!'
    },
    {
      pattern: /\bdidn'?t went\b/i,
      original: "didn't went",
      corrected: "didn't go",
      explanationRu: 'После вспомогательного глагола "didn\'t" основной глагол всегда возвращается в первую форму (go, а не went).',
      exampleEn: "I didn't go to the office yesterday.",
      exampleRu: 'Я не ходил в офис вчера.'
    },
    {
      pattern: /\bhe go\b|\bshe go\b/i,
      original: 'he/she go',
      corrected: 'he/she goes',
      explanationRu: 'В Present Simple после he, she, it обязательно добавляем окончание -s/-es: "he goes", "she goes".',
      exampleEn: 'She goes to English classes twice a week.',
      exampleRu: 'Она ходит на занятия английским дважды в неделю.'
    },
    {
      pattern: /\bi am study(?:ing)? english since\b/i,
      original: 'I am studying English since...',
      corrected: 'I have been studying English since...',
      explanationRu: 'Если действие началось в прошлом и продолжается до сих пор (со словом "since" или "for"), нужен Present Perfect Continuous: "have been studying".',
      exampleEn: 'I have been studying English since last year.',
      exampleRu: 'Я учу английский с прошлого года.'
    },
    {
      pattern: /\bfeel myself\b/i,
      original: 'feel myself',
      corrected: 'feel',
      explanationRu: 'В английском глагол "feel" не требует возвратного местоимения "myself". Просто скажите: "I feel great!"',
      exampleEn: 'I feel confident when I speak English.',
      exampleRu: 'Я чувствую себя уверенно, когда говорю по-английски.'
    },
    {
      pattern: /\bi very like\b/i,
      original: 'I very like',
      corrected: 'I really like / I like ... very much',
      explanationRu: 'Слово "very" нельзя ставить прямо перед глаголом "like". Используйте "really like" или "very much" в конце фразы.',
      exampleEn: 'I really like learning languages!',
      exampleRu: 'Мне очень нравится учить языки!'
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
    return ruChars >= enChars;
  }

  // Analyze writing exercises locally with detailed Russian feedback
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
    if (!/(because|however|moreover|also|first|finally|although|and|but)/i.test(trimmed)) {
      suggestions.push('Добавьте слова-связки (because, also, however, moreover) — текст сразу зазвучит естественнее.');
    }

    const baseScore = Math.min(100, Math.max(55, 88 - mistakes.length * 12 - (words.length < 10 ? 10 : 0) + (words.length > 20 ? 7 : 0)));

    return {
      wordCount: words.length,
      score: baseScore,
      mistakes,
      suggestions: suggestions.length > 0 ? suggestions : ['Отличная структура и естественный стиль для уровня ' + level + '! Продолжайте в том же духе.'],
      praiseRu:
        mistakes.length === 0
          ? 'Превосходно! Я не нашла критических грамматических ошибок в вашем тексте.'
          : `Хорошая работа! Я нашла ${mistakes.length} ${mistakes.length === 1 ? 'момент' : 'момента'}, которые стоит поправить — смотрите разбор ниже.`
    };
  }

  // Built-in intelligent Russian-English Tutor responder (works 100% offline/without API key)
  function generateLocalResponse(userText, { level = 'B1-B2', mode = 'bilingual' } = {}) {
    const text = userText.trim();
    const lower = text.toLowerCase();
    const mistakes = detectMistakes(text);

    // 1. If grammar mistake detected in user's English sentence
    if (mistakes.length > 0) {
      const first = mistakes[0];
      return {
        ruText: `Отличная попытка! Я заметила небольшую ошибку, которую часто делают русскоязычные студенты. Давай поправим её вместе — так ты быстро запомнишь правильный вариант!`,
        enText: `Great effort! Try saying: "${first.exampleEn}"`,
        enTranslationRu: `Отличная попытка! Попробуй сказать: «${first.exampleRu}»`,
        correction: first,
        followUpRu: 'Попробуй теперь составить ещё одно предложение с правильным вариантом, а я проверю!'
      };
    }

    // 2. Topic-specific Russian grammar / learning questions
    if (lower.includes('present perfect') || lower.includes('презент перфект') || lower.includes('перфект')) {
      return {
        ruText: `Давай разберём **Present Perfect** просто и понятно! Это время связывает прошлое с настоящим: действие уже произошло, и нам важен его результат прямо сейчас. Формула: **have / has + глагол в 3-й форме (V3)**. Если указано точное время (yesterday, in 2021) — используй Past Simple.`,
        enText: `I have already learned three new English words today! Have you practiced speaking yet?`,
        enTranslationRu: `Я уже выучил три новых английских слова сегодня! Ты уже попрактиковал разговорную речь?`,
        followUpRu: 'Попробуй ответить на мой вопрос на английском, используя Present Perfect (например: "Yes, I have..." или "No, I haven\'t...").'
      };
    }

    if (lower.includes('артикль') || lower.includes('артикл') || lower.includes('article') || lower.includes('a/an') || lower.includes('the')) {
      return {
        ruText: `Артикли **a / an** и **the** — одна из самых частых тем! Запомни золотое правило:\n• **a / an** — «какой-то один, любой» (упоминаем впервые): *a book, an apple*.\n• **the** — «именно этот, конкретный» (собеседник понимает, о чём речь): *the book on the table*.`,
        enText: `I bought a new book yesterday. The book is about learning English fast.`,
        enTranslationRu: `Вчера я купил новую книгу (какую-то). Эта книга (уже конкретная) о быстром изучении английского.`,
        followUpRu: 'Хочешь быстрый тест? Какой артикль нужен здесь: "I saw ___ interesting movie yesterday"?'
      };
    }

    if (lower.includes('кофе') || lower.includes('кафе') || lower.includes('coffee') || lower.includes('cafe') || lower.includes('диалог')) {
      return {
        ruText: `Супер! Давай разыграем реальный диалог в лондонской кофейне ☕ Я буду бариста, а ты — гость. Используй вежливую фразу **"Could I have..., please?"** (Можно мне..., пожалуйста?).`,
        enText: `Good morning! Welcome to London Brew. What can I get for you today? Would you like your coffee for here or to go?`,
        enTranslationRu: `Доброе утро! Добро пожаловать в London Brew. Что вам приготовить сегодня? Кофе здесь или с собой?`,
        followUpRu: 'Ответь мне голосом или текстом на английском — закажи любой напиток!'
      };
    }

    if (lower.includes('собесед') || lower.includes('интервью') || lower.includes('interview') || lower.includes('работ')) {
      return {
        ruText: `Отличная идея — потренируем собеседование на уровне **${level}**! 💼 Отвечай структурированно: расскажи о текущем опыте, сильной стороне и почему тебе интересна эта позиция.`,
        enText: `Thank you for joining us today! To start off, could you tell me a little bit about yourself and your professional background?`,
        enTranslationRu: `Спасибо, что присоединились к нам сегодня! Для начала расскажите немного о себе и вашем профессиональном опыте.`,
        followUpRu: 'Попробуй ответить в 2–3 предложениях на английском, а я проверю грамматику и стиль!'
      };
    }

    if (lower.includes('упражнен') || lower.includes('тест') || lower.includes('задан') || lower.includes('exercise') || lower.includes('quiz')) {
      const quizByLevel = {
        'A1-A2': {
          en: 'Fill in the blank: "She ___ (go) to the gym every Monday."',
          ru: 'Заполни пропуск (уровень A1-A2): "She ___ (go) to the gym every Monday." Напиши готовое предложение!'
        },
        'B1-B2': {
          en: 'Correct the sentence: "I look forward to meet you next week."',
          ru: 'Найди и исправь ошибку (уровень B1-B2): "I look forward to meet you next week." (Подсказка: что идёт после "look forward to"?)'
        },
        'C1-C2': {
          en: 'Rewrite with inversion: "If I had known about the delay, I would have taken the train."',
          ru: 'Перефразируй с инверсией (уровень C1-C2): "If I had known about the delay, I would have taken the train."'
        }
      };
      const q = quizByLevel[level] || quizByLevel['B1-B2'];
      return {
        ruText: `Конечно! Вот интерактивное мини-упражнение специально для твоего уровня **${level}**:\n${q.ru}`,
        enText: q.en,
        enTranslationRu: `Напиши свой ответ в чат, и я сразу дам подробный разбор!`,
        followUpRu: 'Жду твой ответ!'
      };
    }

    if (lower.includes('произнош') || lower.includes('акцент') || lower.includes('pronunciation')) {
      return {
        ruText: `Чтобы звучать естественно, обрати внимание на 3 главных отличия английского от русского:\n1. Звуки **TH** [θ]/[ð] — кончик языка мягко между зубами (*think, this*).\n2. Английский **R** — язык загибается назад и НЕ касается нёба (*really, right*).\n3. Придыхание на **p, t, k** в начале слов (*time, coffee*).`,
        enText: `Let's practice together! Repeat after me: "I think the weather is really great today."`,
        enTranslationRu: `Давай потренируемся вместе! Повтори за мной: «Я думаю, погода сегодня действительно отличная.»`,
        followUpRu: 'Нажми на кнопку микрофона (переключив язык на EN) и произнеси эту фразу вслух!'
      };
    }

    if (lower.includes('перевед') || lower.includes('как сказать') || lower.includes('translate')) {
      return {
        ruText: `Я с радостью помогу с переводом и подберу самый естественный вариант, как говорят носители! Вот пара полезных разговорных выражений для уровня **${level}**:\n• «В любом случае» → **Anyway / In any case**\n• «Это имеет смысл» → **That makes sense**\n• «Я разберусь с этим» → **I'll figure it out**`,
        enText: `That makes total sense! Feel free to send any Russian phrase and I will translate it naturally.`,
        enTranslationRu: `Это абсолютно логично! Присылай любую фразу на русском, и я переведу её естественно.`,
        followUpRu: 'Какую фразу хочешь перевести прямо сейчас?'
      };
    }

    // 3. If user wrote in Russian (general chat / greeting / question)
    if (isMostlyRussian(text)) {
      if (lower.includes('привет') || lower.includes('здравств') || lower.includes('добр')) {
        return {
          ruText: `Привет! 👋 Я **Анна** — твой персональный ИИ-учитель английского. Я объясняю правила понятно на русском и помогаю уверенно заговорить на английском на уровне **${level}**. Чем займёмся сегодня: грамматика, живой диалог или разбор твоих фраз?`,
          enText: `Hello! It is wonderful to see you. How is your day going so far?`,
          enTranslationRu: `Привет! Замечательно тебя видеть. Как проходит твой день?`,
          followUpRu: 'Можешь ответить по-английски (даже простыми словами!) или задать любой вопрос на русском.'
        };
      }

      return {
        ruText: `Отличный вопрос! На уровне **${level}** я рекомендую сразу закреплять каждую мысль практикой на английском. Давай перейдём к диалогу: я задам тебе короткий вопрос по-английски с переводом, а ты попробуй ответить, как сможешь — я мягко исправлю ошибки, если они будут!`,
        enText: `What is one goal you would like to achieve with your English this month?`,
        enTranslationRu: `Какой одной цели в английском ты бы хотел достичь в этом месяце?`,
        followUpRu: 'Попробуй начать ответ с: "My goal is to..." (Моя цель — ...).'
      };
    }

    // 4. User wrote in English! Praise + natural English reply + Russian translation + coaching
    const responsesByLevel = {
      'A1-A2': {
        en: `That is great! You expressed yourself very clearly. What do you like to do in your free time?`,
        enRu: `Здорово! Ты выразил свою мысль очень понятно. Чем ты любишь заниматься в свободное время?`,
        ru: `Молодец! 🎉 Твоя фраза на английском звучит хорошо и понятно. Чтобы расширять словарный запас на уровне A1-A2, попробуй ответить на следующий вопрос и добавить хотя бы одно прилагательное (interesting, fun, relaxing).`
      },
      'B1-B2': {
        en: `Well said! Your sentence flows naturally. Could you tell me a bit more about what inspired that thought, or how it connects to your daily routine?`,
        enRu: `Отлично сказано! Твоё предложение звучит естественно. Можешь рассказать чуть подробнее, что натолкнуло на эту мысль или как это связано с твоим обычным днём?`,
        ru: `Прекрасная практика на уровне **B1-B2**! 👍 Грамматика в порядке. Совет: попробуй в следующем ответе использовать связку *"Actually..."* (На самом деле...) или *"On the other hand..."* (С другой стороны...), чтобы звучать ещё беглее.`
      },
      'C1-C2': {
        en: `Impressive articulation! Building on that perspective, what nuances or trade-offs do you think people often overlook in this area?`,
        enRu: `Впечатляющая формулировка! Развивая эту точку зрения, какие нюансы или компромиссы люди, по-твоему, часто упускают в этой области?`,
        ru: `Блестяще, уровень **C1-C2**! ✨ Речь звучит уверенно и зрело. В следующем ответе попробуй вплести идиому (например, *"at the end of the day"* или *"a double-edged sword"*).`
      }
    };

    const chosen = responsesByLevel[level] || responsesByLevel['B1-B2'];
    if (mode === 'english') {
      return {
        ruText: `💡 Перевод и совет: ${chosen.enRu}`,
        enText: chosen.en,
        enTranslationRu: chosen.enRu,
        followUpRu: ''
      };
    }
    return {
      ruText: chosen.ru,
      enText: chosen.en,
      enTranslationRu: chosen.enRu,
      followUpRu: 'Нажми на микрофон или напиши ответ на английском!'
    };
  }

  // Real AI API Call (OpenAI or Gemini) with seamless fallback to Local Engine
  async function sendMessage(userText, history = [], options = {}) {
    const { level = 'B1-B2', mode = 'bilingual', apiConfig = null } = options;

    if (apiConfig && apiConfig.provider && apiConfig.provider !== 'builtin' && apiConfig.apiKey && apiConfig.apiKey.trim()) {
      try {
        const systemPrompt = `You are Anna (Анна AI), a warm, professional AI English teacher for Russian-speaking students.
Student's current English level: ${level}.
Mode: ${mode === 'english' ? 'Mostly English conversation with concise Russian translation & tips' : 'Explain English clearly in Russian, correct any grammar/vocabulary mistakes gently, and practice English dialogue'}.
Respond in valid JSON ONLY with keys:
{
  "ruText": "Explanation, encouragement, or answer in Russian",
  "enText": "Natural English response, example, or conversation prompt",
  "enTranslationRu": "Russian translation of enText",
  "correction": null or { "original": "...", "corrected": "...", "explanationRu": "...", "exampleEn": "...", "exampleRu": "..." },
  "followUpRu": "Short encouraging next-step prompt in Russian"
}`;

        if (apiConfig.provider === 'openai') {
          const res = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${apiConfig.apiKey.trim()}`
            },
            body: JSON.stringify({
              model: apiConfig.model || 'gpt-4o-mini',
              response_format: { type: 'json_object' },
              messages: [
                { role: 'system', content: systemPrompt },
                ...history.slice(-6).map((m) => ({
                  role: m.sender === 'user' ? 'user' : 'assistant',
                  content: m.sender === 'user' ? m.text : `${m.ruText || ''} ${m.enText || ''}`
                })),
                { role: 'user', content: userText }
              ]
            })
          });
          if (!res.ok) throw new Error(`OpenAI API HTTP ${res.status}`);
          const data = await res.json();
          const parsed = JSON.parse(data.choices[0].message.content);
          return { ...parsed, poweredBy: 'OpenAI' };
        }

        if (apiConfig.provider === 'gemini') {
          const model = apiConfig.model || 'gemini-2.0-flash';
          const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiConfig.apiKey.trim())}`;
          const res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  role: 'user',
                  parts: [{ text: `${systemPrompt}\n\nStudent message: ${userText}` }]
                }
              ],
              generationConfig: { responseMimeType: 'application/json' }
            })
          });
          if (!res.ok) throw new Error(`Gemini API HTTP ${res.status}`);
          const data = await res.json();
          const raw = data.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
          const parsed = JSON.parse(raw);
          return { ...parsed, poweredBy: 'Gemini' };
        }
      } catch (err) {
        console.warn('External AI API fallback to Built-in Engine:', err);
        const fallback = generateLocalResponse(userText, { level, mode });
        return {
          ...fallback,
          apiErrorNote: `Внешний API недоступен (${err.message}). Ответ сгенерирован встроенным ИИ-учителем.`
        };
      }
    }

    // Brief natural thinking delay for realistic AI feel
    await new Promise((r) => setTimeout(r, 450));
    return {
      ...generateLocalResponse(userText, { level, mode }),
      poweredBy: 'Built-in AI'
    };
  }

  return {
    sendMessage,
    analyzeWriting,
    detectMistakes
  };
})();

