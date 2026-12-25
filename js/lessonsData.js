// Comprehensive Russian-to-English Curriculum, Lessons, Flashcards & Personalized Plans
window.TutorData = (function () {
  const LEVELS = [
    {
      id: 'A1-A2',
      name: 'Beginner',
      ruName: 'Начальный',
      code: 'A1-A2',
      tagline: 'Базовая грамматика, первые диалоги и 500 нужных слов',
      color: 'from-blue-500 to-indigo-500',
      badge: 'Старт с нуля',
      totalLessons: 12
    },
    {
      id: 'B1-B2',
      name: 'Intermediate',
      ruName: 'Средний',
      code: 'B1-B2',
      tagline: 'Свободное общение, времена глаголов, работа и путешествия',
      color: 'from-indigo-500 to-purple-600',
      badge: 'Популярный',
      totalLessons: 16
    },
    {
      id: 'C1-C2',
      name: 'Advanced',
      ruName: 'Продвинутый',
      code: 'C1-C2',
      tagline: 'Идиомы, деловые переговоры, нюансы речи и беглость',
      color: 'from-purple-600 to-fuchsia-600',
      badge: 'Мастерство',
      totalLessons: 14
    }
  ];

  const SKILL_CATEGORIES = [
    {
      id: 'grammar',
      title: 'Grammar',
      ruTitle: 'Грамматика',
      subtitle: 'Понятные правила на русском',
      icon: 'BookOpen',
      gradient: 'from-blue-500 to-blue-600',
      lightBg: 'bg-blue-50 text-blue-600',
      darkBg: 'bg-blue-500/15 text-blue-300'
    },
    {
      id: 'speaking',
      title: 'Speaking',
      ruTitle: 'Разговорная речь',
      subtitle: 'Диалоги с ИИ-учителем',
      icon: 'MessageCircle',
      gradient: 'from-indigo-500 to-purple-600',
      lightBg: 'bg-indigo-50 text-indigo-600',
      darkBg: 'bg-indigo-500/15 text-indigo-300'
    },
    {
      id: 'listening',
      title: 'Listening',
      ruTitle: 'Аудирование',
      subtitle: 'Понимание речи на слух',
      icon: 'Headphones',
      gradient: 'from-violet-500 to-purple-600',
      lightBg: 'bg-violet-50 text-violet-600',
      darkBg: 'bg-violet-500/15 text-violet-300'
    },
    {
      id: 'vocabulary',
      title: 'Vocabulary',
      ruTitle: 'Словарь',
      subtitle: 'Новые слова и карточки',
      icon: 'Layers',
      gradient: 'from-sky-500 to-blue-600',
      lightBg: 'bg-sky-50 text-sky-600',
      darkBg: 'bg-sky-500/15 text-sky-300'
    },
    {
      id: 'writing',
      title: 'Writing',
      ruTitle: 'Письмо',
      subtitle: 'Письма, эссе и проверка ИИ',
      icon: 'PenTool',
      gradient: 'from-purple-500 to-fuchsia-600',
      lightBg: 'bg-purple-50 text-purple-600',
      darkBg: 'bg-purple-500/15 text-purple-300'
    },
    {
      id: 'pronunciation',
      title: 'Pronunciation',
      ruTitle: 'Произношение',
      subtitle: 'Звуки, акценты и микрофон',
      icon: 'Mic',
      gradient: 'from-blue-600 to-violet-600',
      lightBg: 'bg-fuchsia-50 text-fuchsia-600',
      darkBg: 'bg-fuchsia-500/15 text-fuchsia-300'
    }
  ];

  const LESSONS = [
    // ================= GRAMMAR =================
    {
      id: 'gram-a1-present-simple',
      category: 'grammar',
      level: 'A1-A2',
      title: 'Present Simple: Привычки и факты',
      enTitle: 'Present Simple Tense',
      duration: '10 мин',
      xp: 40,
      isDaily: false,
      summary: 'Научитесь рассказывать о своём дне, привычках и фактах без ошибок с окончанием -s.',
      theory: {
        explanationRu: 'Present Simple используется для регулярных действий, привычек и общеизвестных фактов. Главная ловушка для русскоязычных студентов — забыть добавить окончание -s/-es к глаголу после he, she, it.',
        formula: 'I/You/We/They + V1  |  He/She/It + V1 + s/es',
        examples: [
          { en: 'I drink coffee every morning.', ru: 'Я пью кофе каждое утро.' },
          { en: 'She works at a tech company.', ru: 'Она работает в технологической компании.' },
          { en: 'Do you speak English?', ru: 'Ты говоришь по-английски?' }
        ],
        tipRu: 'В отрицаниях и вопросах используем вспомогательный глагол do / does, а у основного глагола окончание -s исчезает: "Does he live here?" (НЕ "Does he lives?").'
      },
      exercises: [
        {
          type: 'choice',
          question: 'Выберите правильный вариант: "My sister ___ English every day."',
          options: ['study', 'studies', 'studying', 'is study'],
          correctIndex: 1,
          explanationRu: 'С местоимением she (my sister) добавляем -es: study → studies.'
        },
        {
          type: 'choice',
          question: 'Как правильно задать вопрос: "Он любит музыку?"',
          options: ['Does he likes music?', 'Do he like music?', 'Does he like music?', 'Is he like music?'],
          correctIndex: 2,
          explanationRu: 'Для he используем Does, а глагол like остаётся в начальной форме без -s.'
        },
        {
          type: 'choice',
          question: 'Переведите: "Я не согласен с тобой."',
          options: ['I am not agree with you.', 'I do not agree with you.', 'I no agree with you.', 'I not agreeing with you.'],
          correctIndex: 1,
          explanationRu: 'Agree — это глагол действия, а не прилагательное! Правильно: "I do not agree" (или "I disagree"), а НЕ "I am not agree".'
        }
      ]
    },
    {
      id: 'gram-b1-present-perfect',
      category: 'grammar',
      level: 'B1-B2',
      title: 'Present Perfect: Связь прошлого с настоящим',
      enTitle: 'Present Perfect Mastery',
      duration: '12 мин',
      xp: 60,
      isDaily: true,
      summary: 'Главная тема дня! Разберём, чем Present Perfect отличается от Past Simple на понятных примерах.',
      theory: {
        explanationRu: 'Present Perfect (have/has + V3) описывает опыт или действие в прошлом, результат которого важен прямо сейчас. Если указано точное время в прошлом (yesterday, in 2020), всегда используйте Past Simple!',
        formula: 'Subject + have / has + Past Participle (V3 / -ed)',
        examples: [
          { en: 'I have already finished my homework.', ru: 'Я уже закончил домашнюю работу (результат готов сейчас).' },
          { en: 'Have you ever been to London?', ru: 'Ты когда-нибудь был в Лондоне? (жизненный опыт)' },
          { en: 'She has lived here for five years.', ru: 'Она живёт здесь уже пять лет (и продолжает жить).' }
        ],
        tipRu: 'Маркеры Present Perfect: already (уже), yet (ещё не), just (только что), ever (когда-либо), never (никогда), since (с тех пор как), for (в течение).'
      },
      exercises: [
        {
          type: 'choice',
          question: 'Заполните пропуск: "I ___ never ___ sushi before."',
          options: ['have / ate', 'have / eaten', 'did / eat', 'am / eaten'],
          correctIndex: 1,
          explanationRu: 'Для жизненного опыта с "never" нужен Present Perfect: have + третья форма глагола eat → eaten.'
        },
        {
          type: 'choice',
          question: 'Выберите верное предложение с указанием времени:',
          options: ['I have seen him yesterday.', 'I saw him yesterday.', 'I have saw him yesterday.', 'I seen him yesterday.'],
          correctIndex: 1,
          explanationRu: 'Слово "yesterday" указывает на завершённое время в прошлом, поэтому нужен Past Simple: "I saw him yesterday."'
        },
        {
          type: 'choice',
          question: 'Переведите: "Она только что отправила письмо."',
          options: ['She just sent the email.', 'She has just sent the email.', 'She have just sent the email.', 'She is just send the email.'],
          correctIndex: 1,
          explanationRu: 'С "she" используем "has", затем "just" и третью форму "sent": "She has just sent the email."'
        }
      ]
    },
    {
      id: 'gram-c1-conditionals',
      category: 'grammar',
      level: 'C1-C2',
      title: 'Mixed Conditionals & Инверсия',
      enTitle: 'Mixed Conditionals & Inversion',
      duration: '15 мин',
      xp: 80,
      isDaily: false,
      summary: 'Выражайте сложные гипотетические связи между прошлым и настоящим как носитель языка.',
      theory: {
        explanationRu: 'Смешанные условные предложения (Mixed Conditionals) объединяют 3-й тип (нереальное прошлое) и 2-й тип (результат в настоящем). Для высокого стиля C1 используйте инверсию без слова "if": "Had I known..." вместо "If I had known...".',
        formula: 'If + Past Perfect, would + V1 (сейчас)  |  Had + Subject + V3, ...',
        examples: [
          { en: 'If I had taken that job, I would be living in London now.', ru: 'Если бы я тогда согласился на ту работу, сейчас бы я жил в Лондоне.' },
          { en: 'Had I known about the traffic, I would have left earlier.', ru: 'Знай я о пробках, я бы выехал раньше.' }
        ],
        tipRu: 'Инверсия в условных предложениях (Should you need..., Were I you..., Had they known...) мгновенно повышает оценку за письмо и речь на уровне C1-C2 и IELTS 8.0+.'
      },
      exercises: [
        {
          type: 'choice',
          question: 'Выберите правильный Mixed Conditional: "If she had studied medicine, she ___ a doctor today."',
          options: ['would have been', 'would be', 'will be', 'was'],
          correctIndex: 1,
          explanationRu: 'Условие в прошлом (had studied), но результат относится к настоящему (today) → would be.'
        },
        {
          type: 'choice',
          question: 'Перефразируйте с инверсией: "If I had seen the message, I would have replied."',
          options: ['Did I see the message...', 'Had I seen the message...', 'Have I seen the message...', 'Were I seen the message...'],
          correctIndex: 1,
          explanationRu: 'В 3-м типе инверсия строится через вынос Had вперёд: "Had I seen the message...".'
        }
      ]
    },

    // ================= VOCABULARY =================
    {
      id: 'voc-a1-daily-life',
      category: 'vocabulary',
      level: 'A1-A2',
      title: 'Повседневная жизнь и рутина',
      enTitle: 'Everyday Life & Routines',
      duration: '8 мин',
      xp: 35,
      isDaily: false,
      summary: 'Топ-10 глаголов и выражений для описания вашего дня на английском.',
      theory: {
        explanationRu: 'В английском важно запоминать слова не по отдельности, а устойчивыми словосочетаниями (collocations). Например, мы говорим "do homework" (делать домашку), но "make a mistake" (совершить ошибку).',
        formula: 'do homework / take a shower / have breakfast / go for a walk',
        examples: [
          { en: 'I usually wake up at 7 a.m. and have breakfast.', ru: 'Я обычно просыпаюсь в 7 утра и завтракаю.' },
          { en: 'In the evening, I go for a walk in the park.', ru: 'Вечером я хожу на прогулку в парк.' }
        ],
        tipRu: 'Обратите внимание: вместо "do breakfast" всегда говорите "have breakfast" (завтракать) или "make breakfast" (готовить завтрак).'
      },
      exercises: [
        {
          type: 'choice',
          question: 'Какой глагол правильно сочетается со словом "homework"?',
          options: ['make homework', 'do homework', 'create homework', 'take homework'],
          correctIndex: 1,
          explanationRu: 'Устойчивое выражение — "do homework" (выполнять домашнее задание).'
        },
        {
          type: 'choice',
          question: 'Как сказать "принять душ"?',
          options: ['make a shower', 'take a shower', 'do a shower', 'get showered up'],
          correctIndex: 1,
          explanationRu: 'В американском варианте "take a shower", в британском также "have a shower".'
        }
      ]
    },
    {
      id: 'voc-b1-work-travel',
      category: 'vocabulary',
      level: 'B1-B2',
      title: 'Карьера, проекты и путешествия',
      enTitle: 'Work, Deadlines & Travel',
      duration: '10 мин',
      xp: 50,
      isDaily: false,
      summary: 'Полезные фразовые глаголы и деловая лексика для уверенного общения.',
      theory: {
        explanationRu: 'На уровне B1-B2 фразовые глаголы делают речь живой и естественной. Запомните ключевые: "figure out" (разобраться), "look forward to" (с нетерпением ждать), "catch up" (наверстать / поболтать).',
        formula: 'look forward to + V-ing  |  figure out + noun/clause',
        examples: [
          { en: 'I am looking forward to meeting you next week.', ru: 'Я с нетерпением жду встречи с вами на следующей неделе.' },
          { en: 'We need to figure out how to meet the deadline.', ru: 'Нам нужно разобраться, как успеть к дедлайну.' }
        ],
        tipRu: 'После "look forward to" всегда ставится герундий (-ing) или существительное: "looking forward to hearing from you"!'
      },
      exercises: [
        {
          type: 'choice',
          question: 'Выберите правильное продолжение: "I look forward to ___ from you."',
          options: ['hear', 'hearing', 'heard', 'be hear'],
          correctIndex: 1,
          explanationRu: 'Здесь "to" — предлог, поэтому после него требуется форма с окончанием -ing: "hearing".'
        },
        {
          type: 'choice',
          question: 'Что означает фразовый глагол "figure out"?',
          options: ['Отменить встречу', 'Разобраться / понять решение', 'Опоздать на рейс', 'Перенести дату'],
          correctIndex: 1,
          explanationRu: '"Figure out" означает найти ответ, понять или разобраться в сложной задаче.'
        }
      ]
    },

    // ================= SPEAKING =================
    {
      id: 'spk-a1-cafe',
      category: 'speaking',
      level: 'A1-A2',
      title: 'Диалог в кофейне за границей',
      enTitle: 'Ordering at a Coffee Shop',
      duration: '10 мин',
      xp: 45,
      isDaily: false,
      summary: 'Научитесь вежливо заказывать напитки и еду как в Лондоне или Нью-Йорке.',
      theory: {
        explanationRu: 'В английском прямой приказ "Give me a coffee" звучит слишком резко. Используйте вежливые конструкции: "Could I have...?" (Можно мне...?) или "I would like..." (Я бы хотел...).',
        formula: 'Could I have a [item], please?  |  For here or to go?',
        examples: [
          { en: 'Hi! Could I have a medium cappuccino with oat milk, please?', ru: 'Привет! Можно мне средний капучино на овсяном молоке, пожалуйста?' },
          { en: 'Can I pay by card?', ru: 'Можно оплатить картой?' }
        ],
        tipRu: 'Нажмите "Практиковать с ИИ-голосом", чтобы разыграть этот диалог с Анной AI в реальном времени!'
      },
      exercises: [
        {
          type: 'choice',
          question: 'Как наиболее вежливо заказать чай в кафе?',
          options: ['Give me tea.', 'I want tea now.', 'Could I have a cup of tea, please?', 'Bring tea to me.'],
          correctIndex: 2,
          explanationRu: '"Could I have..., please?" — идеальная, естественная и вежливая фраза.'
        },
        {
          type: 'choice',
          question: 'Бариста спрашивает: "For here or to go?" Что это значит?',
          options: ['Горячий или холодный?', 'Здесь или с собой?', 'Наличными или картой?', 'С сахаром или без?'],
          correctIndex: 1,
          explanationRu: '"For here" — в кафе, "to go" (или "takeaway" в Британии) — с собой.'
        }
      ],
      aiPrompt: 'Давай разыграем диалог в кофейне на уровне A1-A2! Ты бариста, а я клиент. Начни первым на английском и подсказывай мне на русском.'
    },
    {
      id: 'spk-b1-interview',
      category: 'speaking',
      level: 'B1-B2',
      title: 'Собеседование на английском',
      enTitle: 'Ace Your Job Interview',
      duration: '12 мин',
      xp: 65,
      isDaily: false,
      summary: 'Структура ответа на "Tell me about yourself" и ключевые фразы о вашем опыте.',
      theory: {
        explanationRu: 'На вопрос "Tell me about yourself" отвечайте по формуле Present → Past → Future: кто вы сейчас, какой у вас главный опыт и почему вам интересна эта роль.',
        formula: 'Currently I work as... | Previously I focused on... | I am excited to...',
        examples: [
          { en: 'I have over three years of experience in frontend development.', ru: 'У меня более трёх лет опыта во фронтенд-разработке.' },
          { en: 'One of my key strengths is solving complex problems quickly.', ru: 'Одна из моих сильных сторон — быстрое решение сложных задач.' }
        ],
        tipRu: 'Избегайте дословного перевода "I have 3 years experience" — добавляйте предлог "of": "3 years of experience".'
      },
      exercises: [
        {
          type: 'choice',
          question: 'Какая фраза грамматически безупречна для резюме и интервью?',
          options: ['I am working here since 2022.', 'I have been working here since 2022.', 'I work here since 2022.', 'I worked here since 2022.'],
          correctIndex: 1,
          explanationRu: 'Действие началось в прошлом и продолжается до сих пор (since 2022) → Present Perfect Continuous.'
        }
      ],
      aiPrompt: 'Проведи со мной тренировочное собеседование на английском (уровень B1-B2). Задавай вопросы по одному и давай обратную связь на русском.'
    },

    // ================= LISTENING =================
    {
      id: 'lst-a1-london-trip',
      category: 'listening',
      level: 'A1-A2',
      title: 'Поездка в Лондон: Аудирование',
      enTitle: 'A Weekend in London',
      duration: '9 мин',
      xp: 45,
      isDaily: false,
      summary: 'Прослушайте короткий рассказ о выходных в Лондоне и ответьте на вопросы.',
      listeningText: 'Hello! My name is Alex. Last weekend, I visited London with my friend Maria. On Saturday morning, we walked near Big Ben and took many photos by the River Thames. In the afternoon, it started to rain, so we went to a cozy coffee shop and drank hot tea. On Sunday, we visited the British Museum. It was an unforgettable trip!',
      listeningRuTranslation: 'Привет! Меня зовут Алекс. В прошлые выходные я побывал в Лондоне с моей подругой Марией. В субботу утром мы гуляли возле Биг-Бена и сделали много фотографий у реки Темзы. Днём пошёл дождь, поэтому мы зашли в уютную кофейню и выпили горячего чая. В воскресенье мы посетили Британский музей. Это была незабываемая поездка!',
      theory: {
        explanationRu: 'Не пытайтесь переводить каждое слово во время прослушивания! Сначала уловите общий смысл (кто, где, когда), а затем прослушайте второй раз на скорости 0.85x или 1.0x, чтобы услышать детали.',
        formula: 'Слушайте 2 раза: 1) Общий смысл  →  2) Детали + Текст',
        examples: [
          { en: 'It started to rain, so we went to a cozy coffee shop.', ru: 'Начался дождь, поэтому мы пошли в уютную кофейню.' }
        ],
        tipRu: 'Вы можете замедлить аудио до 0.8x, если речь кажется слишком быстрой.'
      },
      exercises: [
        {
          type: 'choice',
          question: 'Почему Алекс и Мария зашли в кофейню в субботу днём?',
          options: ['Они проголодались', 'Начался дождь', 'Музей был закрыт', 'Они ждали автобус'],
          correctIndex: 1,
          explanationRu: 'В аудио прозвучало: "In the afternoon, it started to rain, so we went to a cozy coffee shop."'
        },
        {
          type: 'choice',
          question: 'Куда они пошли в воскресенье?',
          options: ['К Биг-Бену', 'В парк', 'В Британский музей', 'На вокзал'],
          correctIndex: 2,
          explanationRu: 'В аудио: "On Sunday, we visited the British Museum."'
        }
      ]
    },
    {
      id: 'lst-b2-ai-future',
      category: 'listening',
      level: 'B1-B2',
      title: 'Технологии и удалённая работа',
      enTitle: 'Remote Work & AI Productivity',
      duration: '11 мин',
      xp: 60,
      isDaily: false,
      summary: 'Тренируем понимание современной речи в естественном темпе.',
      listeningText: 'Over the past few years, remote work has completely transformed how teams collaborate across different time zones. While many employees appreciate the flexibility and lack of a daily commute, staying focused at home can still be challenging. That is why setting clear boundaries between work and personal life has become essential for long-term productivity.',
      listeningRuTranslation: 'За последние несколько лет удалённая работа полностью изменила то, как команды сотрудничают в разных часовых поясах. Хотя многие сотрудники ценят гибкость и отсутствие ежедневных поездок на работу, сохранять концентрацию дома всё ещё может быть непросто. Именно поэтому установление чётких границ между работой и личной жизнью стало критически важным для долгосрочной продуктивности.',
      theory: {
        explanationRu: 'Обратите внимание на слова-связки (linking words): "While..." (В то время как / Хотя) и "That is why..." (Именно поэтому). Они помогают предугадывать структуру мысли говорящего.',
        formula: 'While [контраст], [основная мысль]. That is why [вывод].',
        examples: [
          { en: 'Setting clear boundaries has become essential.', ru: 'Установление чётких границ стало необходимым.' }
        ],
        tipRu: 'Обратите внимание на произношение слова "commute" [kəˈmjuːt] — регулярная дорога на работу и обратно.'
      },
      exercises: [
        {
          type: 'choice',
          question: 'Что спикер называет главным условием долгосрочной продуктивности дома?',
          options: ['Работа без выходных', 'Чёткие границы между работой и личной жизнью', 'Ежедневные поездки в офис', 'Смена часового пояса'],
          correctIndex: 1,
          explanationRu: 'В тексте: "setting clear boundaries between work and personal life has become essential".'
        }
      ]
    },

    // ================= WRITING =================
    {
      id: 'wrt-b1-email',
      category: 'writing',
      level: 'B1-B2',
      title: 'Деловое письмо и рассказ о себе',
      enTitle: 'Clear English Writing',
      duration: '12 мин',
      xp: 55,
      isDaily: false,
      summary: 'Напишите короткий текст на английском и получите мгновенный разбор ошибок на русском от ИИ.',
      writingPrompt: 'Напишите 3–5 предложений на английском о себе, вашей работе/учёбе и почему вы учите английский. ИИ проверит вашу грамматику и подскажет, как сделать текст естественнее!',
      writingStarter: 'Hello! My name is ... I am learning English because ...',
      theory: {
        explanationRu: 'Хорошее письмо на английском строится на коротких и ясных предложениях. Используйте вводные слова: First of all (прежде всего), Moreover (кроме того), In addition (вдобавок), Finally (наконец).',
        formula: 'Greeting → Main Idea → Supporting Details → Polite Closing',
        examples: [
          { en: 'I am writing to express my interest in the English course.', ru: 'Я пишу, чтобы выразить свой интерес к курсу английского.' },
          { en: 'Thank you for your time and assistance.', ru: 'Спасибо за ваше время и помощь.' }
        ],
        tipRu: 'Попробуйте написать текст ниже — наша система найдёт типичные ошибки русскоязычных студентов и предложит улучшения.'
      },
      exercises: []
    },

    // ================= PRONUNCIATION =================
    {
      id: 'prn-a1-th-sounds',
      category: 'pronunciation',
      level: 'A1-A2',
      title: 'Звуки [θ] и [ð] (TH) без акцента',
      enTitle: 'Mastering the English TH',
      duration: '8 мин',
      xp: 50,
      isDaily: false,
      summary: 'Избавьтесь от замены "th" на русские "с/з/ф" с помощью голосового тренажёра.',
      pronunciationDrills: [
        { word: 'Think', ipa: '/θɪŋk/', ruHint: 'Кончик языка слегка между зубами, глухой выдох (не "синк" и не "финк")', sentence: 'I think this is a great idea.' },
        { word: 'Weather', ipa: '/ˈweð.ər/', ruHint: 'Язык между зубами + голос (звонкий звук ð)', sentence: 'The weather is wonderful today.' },
        { word: 'Three', ipa: '/θriː/', ruHint: 'Глухой [θ], затем мягкий английский [r] без вибрации', sentence: 'I have three English lessons this week.' },
        { word: 'Together', ipa: '/təˈɡeð.ər/', ruHint: 'Ударение на второй слог, мягкий звонкий [ð]', sentence: 'Let us practice English together.' }
      ],
      theory: {
        explanationRu: 'В русском языке нет межзубных звуков [θ] (как в "think") и [ð] (как в "this"). Главный секрет: кончик языка должен мягко касаться края верхних зубов, а воздух свободно проходить наружу.',
        formula: 'Глухой [θ]: think, thank, three  |  Звонкий [ð]: this, that, mother',
        examples: [
          { en: 'Thank you for thinking about this!', ru: 'Спасибо, что подумал об этом!' }
        ],
        tipRu: 'Прослушайте фразу, нажмите на микрофон и произнесите её вслух — ИИ оценит точность распознавания.'
      },
      exercises: []
    }
  ];

  const FLASHCARDS = [
    // A1-A2
    { id: 'fc-1', level: 'A1-A2', category: 'Everyday', en: 'Accomplish', ipa: '/əˈkʌm.plɪʃ/', ru: 'Достигать, выполнять', example: 'You can accomplish anything with daily practice.', exampleRu: 'С ежедневной практикой ты сможешь достичь чего угодно.' },
    { id: 'fc-2', level: 'A1-A2', category: 'Everyday', en: 'Cozy', ipa: '/ˈkoʊ.zi/', ru: 'Уютный', example: 'This coffee shop is very warm and cozy.', exampleRu: 'Эта кофейня очень тёплая и уютная.' },
    { id: 'fc-3', level: 'A1-A2', category: 'Travel', en: 'Itinerary', ipa: '/aɪˈtɪn.ə.rer.i/', ru: 'Маршрут поездки', example: 'Let us check our travel itinerary for tomorrow.', exampleRu: 'Давай проверим наш маршрут поездки на завтра.' },
    { id: 'fc-4', level: 'A1-A2', category: 'Communication', en: 'Explain', ipa: '/ɪkˈspleɪn/', ru: 'Объяснять', example: 'Could you explain this grammar rule to me?', exampleRu: 'Не могли бы вы объяснить мне это правило грамматики?' },
    { id: 'fc-5', level: 'A1-A2', category: 'Everyday', en: 'Habit', ipa: '/ˈhæb.ɪt/', ru: 'Привычка', example: 'Reading in English is a great daily habit.', exampleRu: 'Чтение на английском — отличная ежедневная привычка.' },
    { id: 'fc-6', level: 'A1-A2', category: 'Communication', en: 'Confident', ipa: '/ˈkɒn.fɪ.dənt/', ru: 'Уверенный', example: 'I feel more confident speaking English now.', exampleRu: 'Теперь я чувствую себя увереннее, говоря по-английски.' },
    // B1-B2
    { id: 'fc-7', level: 'B1-B2', category: 'Work', en: 'Deadline', ipa: '/ˈded.laɪn/', ru: 'Крайний срок', example: 'We managed to finish the project before the deadline.', exampleRu: 'Нам удалось закончить проект до крайнего срока.' },
    { id: 'fc-8', level: 'B1-B2', category: 'Phrasal Verb', en: 'Figure out', ipa: '/ˈfɪɡ.jər aʊt/', ru: 'Разобраться, понять', example: 'I finally figured out how Present Perfect works!', exampleRu: 'Я наконец-то разобрался, как работает Present Perfect!' },
    { id: 'fc-9', level: 'B1-B2', category: 'Work', en: 'Collaborate', ipa: '/kəˈlæb.ə.reɪt/', ru: 'Сотрудничать', example: 'Our team collaborates with designers from around the world.', exampleRu: 'Наша команда сотрудничает с дизайнерами со всего мира.' },
    { id: 'fc-10', level: 'B1-B2', category: 'Communication', en: 'Fluent', ipa: '/ˈfluː.ənt/', ru: 'Беглый (о речи)', example: 'Her goal is to become fluent in English within a year.', exampleRu: 'Её цель — свободно заговорить по-английски за год.' },
    { id: 'fc-11', level: 'B1-B2', category: 'Everyday', en: 'Overwhelmed', ipa: '/ˌoʊ.vərˈwelmd/', ru: 'Перегруженный (эмоциями/делами)', example: 'Do not feel overwhelmed; take it one lesson at a time.', exampleRu: 'Не чувствуй себя перегруженным — иди шаг за шагом, по одному уроку.' },
    { id: 'fc-12', level: 'B1-B2', category: 'Phrasal Verb', en: 'Look forward to', ipa: '/lʊk ˈfɔːr.wərd tuː/', ru: 'С нетерпением ждать', example: 'I look forward to practicing English with you!', exampleRu: 'С нетерпением жду практики английского с тобой!' },
    // C1-C2
    { id: 'fc-13', level: 'C1-C2', category: 'Idioms', en: 'Break the ice', ipa: '/breɪk ði aɪs/', ru: 'Разрядить обстановку, начать общение', example: 'He told a light joke to break the ice at the meeting.', exampleRu: 'Он пошутил, чтобы разрядить обстановку на встрече.' },
    { id: 'fc-14', level: 'C1-C2', category: 'Academic', en: 'Ubiquitous', ipa: '/juːˈbɪk.wɪ.təs/', ru: 'Вездесущий, повсеместный', example: 'AI assistants have become ubiquitous in modern education.', exampleRu: 'ИИ-ассистенты стали повсеместными в современном образовании.' },
    { id: 'fc-15', level: 'C1-C2', category: 'Business', en: 'Leverage', ipa: '/ˈlev.ər.ɪdʒ/', ru: 'Эффективно использовать (ресурс)', example: 'You can leverage spaced repetition to memorize words faster.', exampleRu: 'Вы можете использовать интервальное повторение, чтобы быстрее учить слова.' },
    { id: 'fc-16', level: 'C1-C2', category: 'Idioms', en: 'Hit the nail on the head', ipa: '/hɪt ðə neɪl ɒn ðə hed/', ru: 'Попасть в самую точку', example: 'Your analysis of the problem hit the nail on the head.', exampleRu: 'Твой анализ проблемы попал в самую точку.' }
  ];

  const LEARNING_PLANS = {
    'A1-A2': [
      { week: 1, title: 'Фундамент и знакомство', focus: 'Present Simple, глагол to be, произношение TH', status: 'done' },
      { week: 2, title: 'Повседневная жизнь и город', focus: 'Базовый словарь 150 слов, диалог в кафе', status: 'current' },
      { week: 3, title: 'Прошлое и планы на будущее', focus: 'Past Simple, going to, аудирование историй', status: 'upcoming' },
      { week: 4, title: 'Первый уверенный монолог', focus: 'Рассказ о себе на 2 минуты + проверка ИИ', status: 'upcoming' }
    ],
    'B1-B2': [
      { week: 1, title: 'Мастерство времён', focus: 'Present Perfect vs Past Simple, реальные ситуации', status: 'done' },
      { week: 2, title: 'Свободный диалог и работа', focus: 'Фразовые глаголы, деловое письмо и собеседование', status: 'current' },
      { week: 3, title: 'Аудирование в естественном темпе', focus: 'Подкасты, слова-связки, пересказ идей', status: 'upcoming' },
      { week: 4, title: 'Аргументация и беглость', focus: 'Дебаты с ИИ-учителем и разбор сложных ошибок', status: 'upcoming' }
    ],
    'C1-C2': [
      { week: 1, title: 'Сложные конструкции и стиль', focus: 'Mixed Conditionals, инверсия, академическая лексика', status: 'done' },
      { week: 2, title: 'Идиомы и естественность речи', focus: 'Коллокации носителей, тонкости интонации', status: 'current' },
      { week: 3, title: 'Переговоры и презентации', focus: 'Убедительная аргументация и спонтанные ответы', status: 'upcoming' },
      { week: 4, title: 'Полировка до уровня Native-like', focus: 'Глубокий анализ стиля письма и речи с ИИ', status: 'upcoming' }
    ]
  };

  return {
    LEVELS,
    SKILL_CATEGORIES,
    LESSONS,
    FLASHCARDS,
    LEARNING_PLANS
  };
})();

