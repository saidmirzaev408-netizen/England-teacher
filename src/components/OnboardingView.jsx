import React, { useState } from 'react';
import { Icon } from './Icons';
import { SpeechService } from '../services/speechService';

const LONDON_BG =
  'https://images.unsplash.com/photo-1529655683826-aba9b3e77383?auto=format&fit=crop&w=1600&q=85';

const DAILY_TIME_OPTIONS = [
  { minutes: 10, title: '10 minut / kun', ru: 'Лёгкий старт', desc: 'Har kuni 5 ta yangi so‘z va qisqa dialog', badge: 'Yengil' },
  { minutes: 20, title: '20 minut / kun', ru: 'Оптимальный темп', desc: '1 ta Unit + Anna AI bilan jonli suhbat', badge: 'Tavsiya etiladi' },
  { minutes: 30, title: '30 minut / kun', ru: 'Быстрый прогресс', desc: 'Grammatika, so‘zlar va ovozli praktika', badge: 'Tez natija' },
  { minutes: 45, title: '45+ minut / kun', ru: 'Интенсивный режим', desc: 'Qisqa vaqtda erkin gapirish uchun maksimal mashq', badge: 'Intensiv' }
];

const INTEREST_OPTIONS = [
  { id: 'it', emoji: '💻', label: 'IT & Texnologiya', ru: 'IT и технологии', exampleEn: 'I am building a modern web application with React.', exampleRu: 'Я создаю современное веб-приложение на React.', exampleUz: 'Men React yordamida zamonaviy veb-ilova quryapman.' },
  { id: 'travel', emoji: '✈️', label: 'Sayohat (Travel)', ru: 'Путешествия', exampleEn: 'Could you tell me where the nearest train station is?', exampleRu: 'Не подскажете, где находится ближайшая станция поезда?', exampleUz: 'Eng yaqin poyezd bekati qayerda ekanini ayta olasizmi?' },
  { id: 'movies', emoji: '🎬', label: 'Filmlar va Musiqa', ru: 'Фильмы и музыка', exampleEn: 'I watched an amazing movie in English last night!', exampleRu: 'Вчера вечером я посмотрел потрясающий фильм на английском!', exampleUz: 'Kecha kechqurun ingliz tilida ajoyib film ko‘rdim!' },
  { id: 'business', emoji: '💼', label: 'Biznes va Karyera', ru: 'Бизнес и карьера', exampleEn: 'I look forward to collaborating with your international team.', exampleRu: 'С нетерпением жду сотрудничества с вашей международной командой.', exampleUz: 'Xalqaro jamoangiz bilan hamkorlik qilishni intizorlik bilan kutaman.' },
  { id: 'sports', emoji: '⚽', label: 'Sport va Fitness', ru: 'Спорт и фитнес', exampleEn: 'I usually play football and exercise in the evening.', exampleRu: 'Я обычно играю в футбол и тренируюсь по вечерам.', exampleUz: 'Men odatda kechqurun futbol o‘ynayman va mashq qilaman.' },
  { id: 'daily', emoji: '☕', label: 'Kundalik hayot va Kafe', ru: 'Повседневная жизнь', exampleEn: 'Could I have a warm cappuccino with oat milk, please?', exampleRu: 'Можно мне тёплый капучино на овсяном молоке, пожалуйста?', exampleUz: 'Menga bir finjon iliq kapuchino bersangiz, iltimos?' },
  { id: 'books', emoji: '📚', label: 'Kitoblar va Ta’lim', ru: 'Книги и учёба', exampleEn: 'Reading ten pages every day expands my vocabulary.', exampleRu: 'Чтение десяти страниц каждый день расширяет мой словарный запас.', exampleUz: 'Har kuni o‘n sahifa o‘qish lug‘at boyligimni oshiradi.' },
  { id: 'games', emoji: '🎮', label: 'O‘yinlar (Gaming)', ru: 'Видеоигры', exampleEn: 'Let us team up and play a match together tonight!', exampleRu: 'Давай объединимся в команду и сыграем матч сегодня вечером!', exampleUz: 'Kel, bugun kechqurun bir jamoa bo‘lib o‘ynaymiz!' }
];

const GOAL_OPTIONS = [
  {
    id: 'career',
    emoji: '💼',
    title: 'Ish va IT karyera uchun',
    ru: 'Для работы и международной карьеры',
    exampleEn: 'I have three years of experience and I love solving complex problems.',
    exampleRu: 'У меня три года опыта, и я люблю решать сложные задачи.',
    exampleUz: 'Menda uch yillik tajriba bor va murakkab masalalarni yechishni yaxshi ko‘raman.'
  },
  {
    id: 'travel',
    emoji: '🌍',
    title: 'Erkin sayohat qilish uchun',
    ru: 'Для свободных путешествий по миру',
    exampleEn: 'I have a reservation under my name. Is breakfast included?',
    exampleRu: 'У меня бронь на моё имя. Завтрак включён?',
    exampleUz: 'Mening nomimga bron qilingan. Nonushta ichiga kiradimi?'
  },
  {
    id: 'speaking',
    emoji: '🗣️',
    title: 'Erkin va qo‘rqmasdan gapirish uchun',
    ru: 'Чтобы свободно общаться без барьера',
    exampleEn: 'My day is going really well! How about yours?',
    exampleRu: 'Мой день проходит отлично! А как твой?',
    exampleUz: 'Kunim juda yaxshi o‘tyapti! Sizniki-chi?'
  },
  {
    id: 'study',
    emoji: '🎓',
    title: 'O‘qish, Universitet va IELTS uchun',
    ru: 'Для учёбы, экзаменов и IELTS',
    exampleEn: 'In my opinion, technology has transformed modern education.',
    exampleRu: 'По моему мнению, технологии преобразили современное образование.',
    exampleUz: 'Mening fikrimcha, texnologiya zamonaviy ta’limni o‘zgartirdi.'
  },
  {
    id: 'media',
    emoji: '🎬',
    title: 'Filmlar va videolarni tarjimasiz tushunish',
    ru: 'Понимать фильмы, YouTube и подкасты',
    exampleEn: 'That plot twist completely surprised me!',
    exampleRu: 'Этот поворот сюжета полностью меня удивил!',
    exampleUz: 'Bu syujet burilishi meni butunlay hayratda qoldirdi!'
  },
  {
    id: 'self',
    emoji: '🚀',
    title: 'O‘zini rivojlantirish uchun',
    ru: 'Для личного роста и новых возможностей',
    exampleEn: 'Learning a new language opens doors to a brighter future.',
    exampleRu: 'Изучение нового языка открывает двери в светлое будущее.',
    exampleUz: 'Yangi til o‘rganish yorqin kelajak eshiklarini ochadi.'
  }
];

export function OnboardingView({ userName, onComplete }) {
  const [step, setStep] = useState(1); // 1: minutes, 2: interests, 3: goal, 4: personalized examples
  const [dailyMinutes, setDailyMinutes] = useState(20);
  const [selectedInterests, setSelectedInterests] = useState(['it', 'travel']);
  const [selectedGoal, setSelectedGoal] = useState('speaking');

  const toggleInterest = (id) => {
    setSelectedInterests((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((i) => i !== id) : prev) : [...prev, id]
    );
  };

  const chosenGoalObj = GOAL_OPTIONS.find((g) => g.id === selectedGoal) || GOAL_OPTIONS[0];
  const chosenInterestObjs = INTEREST_OPTIONS.filter((i) => selectedInterests.includes(i.id));

  const handleFinish = () => {
    onComplete({
      dailyGoalMinutes: dailyMinutes,
      interests: chosenInterestObjs.map((i) => i.label),
      goal: chosenGoalObj.title
    });
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-[#07070a] text-stone-100 flex items-center justify-center p-4 sm:p-8">
      <img
        src={LONDON_BG}
        alt="London"
        className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 0%, rgba(229,183,98,0.18) 0%, transparent 55%), linear-gradient(180deg, rgba(8,8,12,0.82) 0%, rgba(7,7,10,0.98) 100%)'
        }}
      />

      <div className="relative z-10 max-w-3xl w-full auth-glass-card rounded-[28px] p-6 sm:p-9 animate-fade-in">
        {/* Top Progress Header */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-200 via-amber-400 to-amber-700 text-black flex items-center justify-center shadow-lg">
              <Icon name="Sparkles" className="w-5 h-5" />
            </div>
            <div>
              <div className="font-extrabold text-sm gold-text">Xush kelibsiz, {userName}!</div>
              <div className="text-[11px] text-stone-400">Shaxsiy o‘quv rejangizni sozlaymiz • Qadam {step} / 4</div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4].map((n) => (
              <span
                key={n}
                className={`h-2 rounded-full transition-all duration-300 ${
                  n === step ? 'w-8 bg-amber-400' : n < step ? 'w-4 bg-emerald-400' : 'w-4 bg-white/15'
                }`}
              />
            ))}
          </div>
        </div>

        {/* STEP 1: DAILY MINUTES */}
        {step === 1 && (
          <div className="space-y-5">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                Kuniga <span className="gold-text">necha minut</span> o‘rganasiz?
              </h1>
              <p className="text-xs sm:text-sm text-stone-400 mt-1">
                Сколько минут в день вы готовы уделять английскому?
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {DAILY_TIME_OPTIONS.map((opt) => {
                const active = dailyMinutes === opt.minutes;
                return (
                  <button
                    key={opt.minutes}
                    onClick={() => setDailyMinutes(opt.minutes)}
                    className={`text-left p-4 rounded-2xl border transition-all ${
                      active
                        ? 'bg-amber-400/15 border-amber-400 shadow-[0_0_24px_rgba(229,183,98,0.22)]'
                        : 'bg-[#131319]/90 border-amber-500/20 hover:border-amber-400/50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-lg font-extrabold text-amber-300">{opt.title}</span>
                      <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${active ? 'gold-btn' : 'bg-white/10 text-stone-300'}`}>
                        {opt.badge}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-stone-200">{opt.ru}</div>
                    <div className="text-[11px] text-stone-400 mt-1">{opt.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 2: INTERESTS */}
        {step === 2 && (
          <div className="space-y-5">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                <span className="gold-text">Nimalarga qiziqasiz?</span>
              </h1>
              <p className="text-xs sm:text-sm text-stone-400 mt-1">
                Чем вы увлекаетесь? Bir nechta mavzuni tanlang — Anna AI siz bilan aynan shu mavzularda gaplashadi!
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {INTEREST_OPTIONS.map((item) => {
                const active = selectedInterests.includes(item.id);
                return (
                  <button
                    key={item.id}
                    onClick={() => toggleInterest(item.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-all ${
                      active
                        ? 'bg-amber-400/15 border-amber-400 shadow-[0_0_20px_rgba(229,183,98,0.2)]'
                        : 'bg-[#131319]/90 border-amber-500/20 hover:border-amber-400/50'
                    }`}
                  >
                    <div className="text-2xl mb-2">{item.emoji}</div>
                    <div className="text-xs font-extrabold text-white leading-snug">{item.label}</div>
                    <div className="text-[10px] text-stone-400 mt-0.5">{item.ru}</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 3: WHY DO YOU NEED ENGLISH? */}
        {step === 3 && (
          <div className="space-y-5">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                Ingliz tili <span className="gold-text">nima uchun</span> sizga kerak?
              </h1>
              <p className="text-xs sm:text-sm text-stone-400 mt-1">
                Зачем вам нужен английский? Asosiy maqsadingizni tanlang:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {GOAL_OPTIONS.map((g) => {
                const active = selectedGoal === g.id;
                return (
                  <button
                    key={g.id}
                    onClick={() => setSelectedGoal(g.id)}
                    className={`text-left p-4 rounded-2xl border flex items-start gap-3 transition-all ${
                      active
                        ? 'bg-amber-400/15 border-amber-400 shadow-[0_0_22px_rgba(229,183,98,0.22)]'
                        : 'bg-[#131319]/90 border-amber-500/20 hover:border-amber-400/50'
                    }`}
                  >
                    <span className="text-2xl shrink-0">{g.emoji}</span>
                    <div>
                      <div className="text-sm font-extrabold text-white">{g.title}</div>
                      <div className="text-[11px] text-stone-400 mt-0.5">{g.ru}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 4: PERSONALIZED EXAMPLES & READY PLAN */}
        {step === 4 && (
          <div className="space-y-5">
            <div>
              <span className="gold-btn px-3 py-1 rounded-full text-[11px] font-extrabold">
                ✨ Siz uchun tayyorlangan misollar
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
                Shaxsiy rejangiz tayyor, <span className="gold-text">{userName}!</span>
              </h1>
              <p className="text-xs sm:text-sm text-stone-300 mt-1">
                Kunlik maqsad: <strong>{dailyMinutes} minut</strong> • Maqsad: <strong>{chosenGoalObj.title}</strong>
              </p>
            </div>

            {/* Personalized English + Russian + Uzbek Examples */}
            <div className="space-y-3">
              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
                Sizning maqsadingiz va qiziqishlaringizga mos misollar (tinglab ko‘ring 🔊):
              </div>

              {/* Goal Example */}
              <div className="p-4 rounded-2xl bg-amber-400/10 border border-amber-400/35 flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="text-[10px] font-extrabold uppercase text-amber-400">
                    {chosenGoalObj.emoji} Maqsad misoli ({chosenGoalObj.title})
                  </div>
                  <div className="text-sm font-extrabold text-white">🇬🇧 {chosenGoalObj.exampleEn}</div>
                  <div className="text-xs text-stone-200">🇷🇺 {chosenGoalObj.exampleRu}</div>
                  <div className="text-xs text-amber-200/80">🇺🇿 {chosenGoalObj.exampleUz}</div>
                </div>
                <button
                  onClick={() => SpeechService.speakText(chosenGoalObj.exampleEn, 'en-US', 0.96)}
                  className="gold-btn p-2.5 rounded-xl shrink-0"
                  title="Tinglash"
                >
                  <Icon name="Volume2" className="w-4 h-4" />
                </button>
              </div>

              {/* Interest Examples (up to 2) */}
              {chosenInterestObjs.slice(0, 2).map((item) => (
                <div key={item.id} className="p-4 rounded-2xl bg-[#131319]/90 border border-amber-500/20 flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="text-[10px] font-extrabold uppercase text-amber-400">
                      {item.emoji} Qiziqish misoli ({item.label})
                    </div>
                    <div className="text-sm font-extrabold text-white">🇬🇧 {item.exampleEn}</div>
                    <div className="text-xs text-stone-300">🇷🇺 {item.exampleRu}</div>
                    <div className="text-xs text-amber-200/80">🇺🇿 {item.exampleUz}</div>
                  </div>
                  <button
                    onClick={() => SpeechService.speakText(item.exampleEn, 'en-US', 0.96)}
                    className="gold-btn p-2.5 rounded-xl shrink-0"
                    title="Tinglash"
                  >
                    <Icon name="Volume2" className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer Navigation Buttons */}
        <div className="mt-7 pt-5 border-t border-amber-500/15 flex items-center justify-between gap-3">
          {step > 1 ? (
            <button
              onClick={() => setStep((s) => s - 1)}
              className="px-5 py-2.5 rounded-full text-xs font-bold border border-amber-400/30 text-amber-200 hover:bg-amber-400/10"
            >
              ← Orqaga
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              onClick={() => setStep((s) => s + 1)}
              className="gold-btn px-7 py-3 rounded-full text-sm font-extrabold inline-flex items-center gap-2"
            >
              <span>Davom etish</span>
              <Icon name="ArrowRight" className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleFinish}
              className="gold-btn px-7 py-3 rounded-full text-sm font-extrabold inline-flex items-center gap-2"
            >
              <span>O‘rganishni boshlash</span>
              <Icon name="ArrowRight" className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

