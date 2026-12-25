import React, { useEffect, useMemo, useState } from 'react';
import { Icon } from './components/Icons';
import { HomeView } from './components/HomeView';
import { AITutorView } from './components/AITutorView';
import { CoursesView } from './components/CoursesView';
import { PracticeView } from './components/PracticeView';
import { VocabularyView } from './components/VocabularyView';
import { ProgressView } from './components/ProgressView';
import { ProfileView } from './components/ProfileView';
import { TranslatorView } from './components/TranslatorView';
import { AuthView } from './components/AuthView';
import { UnitsView } from './components/UnitsView';
import { OnboardingView } from './components/OnboardingView';
import { QuickTranslatorWidget } from './components/QuickTranslatorWidget';
import { FLASHCARDS, LESSONS } from './data/lessonsData';
import { UI_TRANSLATIONS } from './data/uiTranslations';
import { SpeechService } from './services/speechService';
import { AITutorEngine } from './services/aiTutorEngine';

const ACCOUNT_STORAGE_PREFIX = 'russian_ai_tutor_account_v4_';
const SESSION_KEY = 'russian_ai_tutor_session_v1';

function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (_) {
    return null;
  }
}

function getAccountStorageKey(email) {
  const safe = (email || 'guest').trim().toLowerCase().replace(/[^a-z0-9@._-]/g, '_');
  return `${ACCOUNT_STORAGE_PREFIX}${safe}`;
}

function createFreshState(name = 'Student', email = '') {
  return {
    onboardingCompleted: false,
    uiLang: 'en',
    profile: {
      name,
      email,
      goal: 'Erkin va qo‘rqmasdan gapirish uchun',
      interests: [],
      level: 'A1-A2',
      dailyGoalMinutes: 20
    },
    darkMode: true,
    completedLessonIds: [],
    masteredCardIds: [],
    memorizedUnitWordIds: [],
    customCards: [],
    practiceMinutes: 0,
    streakDays: 1,
    weeklyMinutes: [0, 0, 0, 0, 0, 0, 0],
    dailyGoals: [
      { id: 'g1', title: 'Пройти урок дня (Present Perfect)', done: false },
      { id: 'g2', title: 'Повторить 5 карточек словаря', done: false },
      { id: 'g3', title: 'Поговорить с Анной AI 3 минуты', done: false }
    ],
    apiConfig: {
      provider: 'builtin',
      apiKey: '',
      model: 'gpt-4o-mini'
    },
    audioSettings: {
      autoSpeak: true,
      rate: 1.0,
      ruVoice: '',
      enVoice: ''
    }
  };
}

function loadAccountState(session) {
  const base = createFreshState(session?.name || 'Student', session?.email || '');
  if (!session?.email) return base;
  try {
    const raw = localStorage.getItem(getAccountStorageKey(session.email));
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    return {
      ...base,
      ...parsed,
      profile: { ...base.profile, ...(parsed.profile || {}) },
      apiConfig: { ...base.apiConfig, ...(parsed.apiConfig || {}) },
      audioSettings: { ...base.audioSettings, ...(parsed.audioSettings || {}) }
    };
  } catch (_) {
    return base;
  }
}

function buildWelcomeMessage(name = '', interests = []) {
  const greetingName = name ? `, ${name}` : '';
  const interestHint = interests && interests.length > 0
    ? ` We can also talk about ${interests.slice(0, 2).join(' and ')}!`
    : '';
  return {
    id: 'welcome-' + Date.now(),
    sender: 'ai',
    time: 'Сейчас',
    enText: `Hi${greetingName}! I'm Anna, your English speaking partner. How is your day going today?${interestHint}`,
    enTranslationRu: `Привет${greetingName}! Я Анна, твой собеседник по английскому. Как проходит твой день сегодня?`,
    ruText: '💡 Мы будем просто живо общаться на английском — без скучных тестов! Ниже всегда будет перевод на русский.',
    followUpRu: 'Попробуй ответить: "My day is going great!" (Мой день проходит отлично!) или "I am a bit tired today" (Я сегодня немного устал).'
  };
}

export default function App() {
  const [authSession, setAuthSession] = useState(loadSession);
  const [authInitialMode, setAuthInitialMode] = useState('login');
  const [appState, setAppState] = useState(() => loadAccountState(loadSession()));
  const [activeTab, setActiveTab] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showQuickTranslator, setShowQuickTranslator] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [courseLevelFilter, setCourseLevelFilter] = useState('ALL');
  const [courseSkillFilter, setCourseSkillFilter] = useState('ALL');
  const [activeLesson, setActiveLesson] = useState(null);

  const [chatMessages, setChatMessages] = useState([
    {
      id: 'welcome-1',
      sender: 'ai',
      time: 'Сейчас',
      enText: "Hi! I'm Anna, your English speaking partner. How is your day going today? Did you do anything interesting?",
      enTranslationRu: 'Привет! Я Анна, твой собеседник по английскому. Как проходит твой день сегодня? Ты делал что-нибудь интересное?',
      ruText: '💡 Мы будем просто живо общаться на английском — без скучных тестов! Ниже всегда будет перевод на русский.',
      followUpRu: 'Попробуй ответить: "My day is going great!" (Мой день проходит отлично!) или "I am a bit tired today" (Я сегодня немного устал).'
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [miniChatInput, setMiniChatInput] = useState('');
  const [aiMode, setAiMode] = useState('bilingual');
  const [micLang, setMicLang] = useState('ru-RU');
  const [isListening, setIsListening] = useState(false);
  const [interimSpeech, setInterimSpeech] = useState('');
  const [speechError, setSpeechError] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isThinking, setIsThinking] = useState(false);

  useEffect(() => {
    if (!authSession?.email) return;
    try {
      localStorage.setItem(getAccountStorageKey(authSession.email), JSON.stringify(appState));
    } catch (_) { }
  }, [appState, authSession]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', appState.darkMode);
  }, [appState.darkMode]);

  useEffect(() => {
    SpeechService.setVoicePreferences({
      ru: appState.audioSettings.ruVoice || '',
      en: appState.audioSettings.enVoice || ''
    });
    SpeechService.setOpenAIConfig(appState.apiConfig);
  }, [appState.audioSettings.ruVoice, appState.audioSettings.enVoice, appState.apiConfig]);

  const dark = appState.darkMode;
  const uiLang = appState.uiLang || 'en';
  const t = UI_TRANSLATIONS[uiLang] || UI_TRANSLATIONS.en;
  const setUiLang = (lang) => setAppState((prev) => ({ ...prev, uiLang: lang }));
  const allCards = useMemo(() => [...FLASHCARDS, ...(appState.customCards || [])], [appState.customCards]);
  const totalLessonsCount = LESSONS.length;
  const completedCount = appState.completedLessonIds.length;
  const overallProgress = Math.min(
    100,
    Math.round(((completedCount * 10 + appState.masteredCardIds.length * 2) / (totalLessonsCount * 10 + allCards.length * 2)) * 100)
  );
  const dailyLesson = useMemo(() => LESSONS.find((l) => l.isDaily) || LESSONS[0], []);

  const formatTime = () => new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });

  const speakAIMessage = (msg) => {
    if (!msg) return;
    const segments = [];
    if (msg.enText) segments.push({ lang: 'en-US', text: msg.enText });
    if (msg.enTranslationRu) segments.push({ lang: 'ru-RU', text: msg.enTranslationRu });
    SpeechService.speakBilingual(
      segments,
      appState.audioSettings.rate,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
  };

  const handleSendChat = async (textToSend) => {
    const trimmed = (textToSend || '').trim();
    if (!trimmed || isThinking) return;

    const userMsg = { id: 'u-' + Date.now(), sender: 'user', text: trimmed, time: formatTime() };
    const updatedHistory = [...chatMessages, userMsg];
    setChatMessages(updatedHistory);
    setChatInput('');
    setMiniChatInput('');
    setIsThinking(true);
    setSpeechError('');

    const aiReply = await AITutorEngine.sendMessage(trimmed, updatedHistory, {
      level: appState.profile.level,
      mode: aiMode,
      apiConfig: appState.apiConfig
    });

    const aiMsg = { id: 'ai-' + Date.now(), sender: 'ai', time: formatTime(), ...aiReply };
    setChatMessages((prev) => [...prev, aiMsg]);
    setIsThinking(false);

    setAppState((prev) => ({
      ...prev,
      practiceMinutes: prev.practiceMinutes + 1,
      weeklyMinutes: prev.weeklyMinutes.map((m, idx) => (idx === 6 ? m + 1 : m)),
      dailyGoals: prev.dailyGoals.map((g) => (g.id === 'g3' ? { ...g, done: true } : g))
    }));

    if (appState.audioSettings.autoSpeak && activeTab === 'tutor') {
      speakAIMessage(aiMsg);
    }
  };

  const toggleVoiceMic = () => {
    setSpeechError('');
    if (isListening) {
      SpeechService.stopListening();
      setIsListening(false);
      return;
    }
    SpeechService.stopSpeaking();
    setIsSpeaking(false);
    setInterimSpeech('');

    const started = SpeechService.startListening({
      lang: micLang,
      onInterim: (txt) => setInterimSpeech(txt),
      onFinal: (finalTxt) => {
        setInterimSpeech('');
        setIsListening(false);
        handleSendChat(finalTxt);
      },
      onError: (err) => {
        setSpeechError(err);
        setIsListening(false);
      },
      onEnd: () => setIsListening(false)
    });
    if (started) setIsListening(true);
  };

  const openSkillCourses = (skillId) => {
    setCourseSkillFilter(skillId);
    setCourseLevelFilter('ALL');
    setActiveLesson(null);
    setActiveTab('courses');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLevelCourses = (levelId) => {
    setAppState((prev) => ({ ...prev, profile: { ...prev.profile, level: levelId } }));
    setCourseLevelFilter(levelId);
    setCourseSkillFilter('ALL');
    setActiveLesson(null);
    setActiveTab('courses');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const markLessonComplete = (lesson) => {
    setAppState((prev) => {
      const alreadyDone = prev.completedLessonIds.includes(lesson.id);
      return {
        ...prev,
        completedLessonIds: alreadyDone ? prev.completedLessonIds : [...prev.completedLessonIds, lesson.id],
        practiceMinutes: prev.practiceMinutes + 8,
        weeklyMinutes: prev.weeklyMinutes.map((m, idx) => (idx === 6 ? m + 8 : m)),
        dailyGoals: lesson.isDaily ? prev.dailyGoals.map((g) => (g.id === 'g1' ? { ...g, done: true } : g)) : prev.dailyGoals
      };
    });
  };

  const openTutorWithPrompt = (promptText) => {
    setActiveLesson(null);
    setActiveTab('tutor');
    setTimeout(() => handleSendChat(promptText), 150);
  };

  const handleGlobalSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim().toLowerCase();
    if (!q) return;
    const foundLesson = LESSONS.find(
      (l) => l.title.toLowerCase().includes(q) || l.enTitle.toLowerCase().includes(q) || l.category.toLowerCase().includes(q)
    );
    if (foundLesson) {
      setActiveLesson(foundLesson);
      setActiveTab('courses');
    } else {
      openTutorWithPrompt(searchQuery.trim());
    }
    setSearchQuery('');
  };

  const navItems = [
    { id: 'home', label: t.nav.home, icon: 'Home' },
    { id: 'units', label: t.nav.units, icon: 'Sparkles' },
    { id: 'tutor', label: t.nav.tutor, icon: 'Mic' },
    { id: 'translator', label: t.nav.translator, icon: 'Languages' },
    { id: 'courses', label: t.nav.courses, icon: 'BookOpen' },
    { id: 'practice', label: t.nav.practice, icon: 'CheckCircle' },
    { id: 'vocabulary', label: t.nav.vocabulary, icon: 'Layers' },
    { id: 'progress', label: t.nav.progress, icon: 'BarChart' },
    { id: 'profile', label: t.nav.profile, icon: 'User' }
  ];

  const handleAuthSuccess = ({ name, email, remember }) => {
    const session = { name, email };
    setAuthSession(session);
    try {
      if (remember) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      else sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } catch (_) {}
    const accountData = loadAccountState(session);
    const synced = {
      ...accountData,
      profile: { ...accountData.profile, name: name || accountData.profile.name, email }
    };
    setAppState(synced);
    setChatMessages([buildWelcomeMessage(synced.profile.name, synced.profile.interests)]);
    setActiveLesson(null);
    setActiveTab('home');
  };

  const handleOnboardingComplete = ({ dailyGoalMinutes, interests, goal }) => {
    setAppState((prev) => ({
      ...prev,
      onboardingCompleted: true,
      profile: {
        ...prev.profile,
        dailyGoalMinutes,
        interests,
        goal
      }
    }));
    setChatMessages([buildWelcomeMessage(authSession?.name || appState.profile.name, interests)]);
    setActiveTab('home');
  };

  const handleLogout = (targetMode = 'login') => {
    try {
      localStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem(SESSION_KEY);
    } catch (_) {}
    setAuthInitialMode(targetMode);
    setAuthSession(null);
  };

  if (!authSession) {
    return <AuthView initialMode={authInitialMode} onAuthSuccess={handleAuthSuccess} />;
  }

  if (!appState.onboardingCompleted) {
    return (
      <OnboardingView
        userName={authSession.name || appState.profile.name}
        onComplete={handleOnboardingComplete}
      />
    );
  }

  return (
    <div className={`min-h-screen flex transition-colors duration-300 ${dark ? 'luxury-page-dark text-stone-100' : 'bg-[#fbf9f4] text-slate-900'}`}>
      {/* ==================== LEFT SIDEBAR (DESKTOP) ==================== */}
      <aside className={`hidden lg:flex lg:flex-col w-60 shrink-0 sticky top-0 h-screen p-5 border-r justify-between ${dark ? 'bg-[#0b0b0f]/95 border-amber-500/15' : 'bg-white border-amber-200/70'}`}>
        <div>
          {/* Stacked Gold Book Logo */}
          <button
            onClick={() => { setActiveLesson(null); setActiveTab('home'); }}
            className="w-full flex flex-col items-center text-center mb-7 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 text-black flex items-center justify-center shadow-lg shadow-amber-500/25 group-hover:scale-105 transition-transform mb-2.5">
              <Icon name="BookOpen" className="w-6 h-6" />
            </div>
            <div className="font-extrabold text-sm leading-tight gold-text">Russian AI</div>
            <div className={`text-xs font-semibold ${dark ? 'text-amber-100/80' : 'text-slate-600'}`}>{t.brandSub}</div>
          </button>

          {/* Vertical Navigation Links */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => { setActiveLesson(null); setActiveTab(item.id); }}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${active
                    ? dark
                      ? 'sidebar-active-gold text-amber-200'
                      : 'bg-amber-100 text-amber-900 border border-amber-300'
                    : dark
                      ? 'text-stone-400 hover:text-amber-100 hover:bg-white/5'
                      : 'text-slate-600 hover:text-amber-900 hover:bg-amber-50'
                    }`}
                >
                  <Icon name={item.icon} className={`w-4 h-4 shrink-0 ${active ? 'text-amber-400' : ''}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Upgrade to Premium Card */}
        <div className={`rounded-2xl p-4 text-center border ${dark ? 'bg-gradient-to-b from-amber-500/10 to-black/60 border-amber-400/30' : 'bg-amber-50 border-amber-200'}`}>
          <div className="w-9 h-9 mx-auto rounded-full bg-amber-400/15 text-amber-400 flex items-center justify-center mb-2">
            <Icon name="Crown" className="w-5 h-5" />
          </div>
          <div className="font-extrabold text-xs gold-text">{t.upgradeTitle}</div>
          <p className={`text-[10px] mt-1 leading-relaxed ${dark ? 'text-stone-400' : 'text-slate-600'}`}>
            {t.upgradeDesc}
          </p>
          <button
            onClick={() => setActiveTab('profile')}
            className="gold-btn mt-3 w-full py-2 rounded-full text-[11px] font-extrabold inline-flex items-center justify-center gap-1"
          >
            <span>{t.goPremium}</span>
            <Icon name="ArrowRight" className="w-3 h-3" />
          </button>
        </div>
      </aside>

      {/* ==================== RIGHT MAIN COLUMN ==================== */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* TOP SEARCH & PROFILE BAR */}
        <header className={`sticky top-0 z-30 px-4 sm:px-7 py-3.5 flex items-center justify-between gap-4 backdrop-blur-xl border-b ${dark ? 'bg-[#09090c]/85 border-amber-500/10' : 'bg-[#fbf9f4]/90 border-amber-200/60'}`}>
          {/* Mobile Menu Button + Brand */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-xl border ${dark ? 'border-amber-500/25 text-amber-300' : 'border-amber-200 text-amber-800'}`}
            >
              <Icon name={mobileMenuOpen ? 'X' : 'Sliders'} className="w-5 h-5" />
            </button>
            <span className="font-extrabold text-sm gold-text whitespace-nowrap">Russian AI Tutor</span>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleGlobalSearch} className="hidden sm:flex items-center flex-1 max-w-md relative">
            <span className="absolute left-3.5 text-stone-400 pointer-events-none">
              <Icon name="Search" className="w-4 h-4" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className={`w-full pl-10 pr-12 py-2 rounded-full text-xs border focus:outline-none focus:ring-2 focus:ring-amber-400/50 ${dark
                ? 'bg-[#141419] border-amber-500/15 text-stone-200 placeholder-stone-500'
                : 'bg-white border-amber-200 text-slate-800'
                }`}
            />
            <span className={`absolute right-3.5 text-[10px] font-bold px-1.5 py-0.5 rounded border ${dark ? 'border-stone-700 text-stone-400 bg-black/30' : 'border-amber-200 text-slate-400'}`}>
              ⌘K
            </span>
          </form>

          {/* Right Utilities: Page Language Switcher (EN | UZ | RU), Quick Translator, Theme, Bell, Profile */}
          <div className="flex items-center gap-2 ml-auto relative">
            {/* Instant Page Language Switcher */}
            <div className={`inline-flex items-center p-0.5 rounded-full border ${dark ? 'bg-[#141419] border-amber-400/35' : 'bg-white border-amber-300'}`}>
              {[
                { code: 'en', label: 'EN' },
                { code: 'uz', label: 'UZ' },
                { code: 'ru', label: 'RU' }
              ].map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setUiLang(lang.code)}
                  title={`Sayt tili: ${lang.label}`}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold transition ${
                    uiLang === lang.code
                      ? 'gold-btn'
                      : dark
                      ? 'text-stone-300 hover:text-amber-300'
                      : 'text-slate-600 hover:text-amber-800'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>

            <QuickTranslatorWidget
              dark={dark}
              appState={appState}
              isOpen={showQuickTranslator}
              onToggle={() => {
                setShowQuickTranslator((prev) => !prev);
                setShowNotifications(false);
              }}
              onOpenFull={() => {
                setActiveLesson(null);
                setActiveTab('translator');
              }}
            />

            <button
              onClick={() => setAppState((prev) => ({ ...prev, darkMode: !prev.darkMode }))}
              title={dark ? 'Light Mode' : 'Dark Luxury Mode'}
              className={`p-2 rounded-full border transition ${dark ? 'bg-[#141419] border-amber-500/20 text-amber-300 hover:bg-amber-500/10' : 'bg-white border-amber-200 text-amber-700'}`}
            >
              <Icon name={dark ? 'Sun' : 'Moon'} className="w-4 h-4" />
            </button>

            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className={`relative p-2 rounded-full border transition ${dark ? 'bg-[#141419] border-amber-500/20 text-stone-300 hover:text-amber-300' : 'bg-white border-amber-200 text-slate-700'}`}
            >
              <Icon name="Bell" className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500" />
            </button>

            {showNotifications && (
              <div className={`absolute right-0 top-12 w-72 rounded-2xl p-4 border shadow-2xl z-50 ${dark ? 'bg-[#141419] border-amber-400/30' : 'bg-white border-amber-200'}`}>
                <div className="font-extrabold text-xs text-amber-400 mb-2">{t.notifications}</div>
                <div className="space-y-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-amber-500/10">{t.streakNotice(appState.streakDays)}</div>
                  <div className="p-2.5 rounded-xl bg-emerald-500/10">{t.dailyNotice(dailyLesson.enTitle)}</div>
                </div>
              </div>
            )}

            <button
              onClick={() => setActiveTab('profile')}
              className={`flex items-center gap-2.5 pl-1.5 pr-3.5 py-1 rounded-full border transition ${dark ? 'bg-[#141419] border-amber-500/20 hover:border-amber-400/50' : 'bg-white border-amber-200'}`}
            >
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=85"
                alt={appState.profile.name}
                className="w-7 h-7 rounded-full object-cover ring-1 ring-amber-400/60"
              />
              <span className="text-xs font-bold whitespace-nowrap">{appState.profile.name}</span>
            </button>

            <button
              onClick={() => handleLogout('login')}
              title="Выйти (Login / Register)"
              className={`px-3 py-1.5 rounded-full text-xs font-bold border whitespace-nowrap transition ${dark ? 'bg-[#141419] border-amber-500/20 text-amber-300 hover:bg-amber-400/15' : 'bg-white border-amber-200 text-amber-800 hover:bg-amber-50'}`}
            >
              <span>{t.signOut}</span>
            </button>
          </div>
        </header>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className={`lg:hidden px-4 py-3 border-b grid grid-cols-2 gap-2 ${dark ? 'bg-[#111116] border-amber-500/20' : 'bg-white border-amber-200'}`}>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => { setActiveLesson(null); setActiveTab(item.id); setMobileMenuOpen(false); }}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold ${activeTab === item.id ? 'gold-btn' : dark ? 'bg-white/5 text-stone-300' : 'bg-amber-50 text-slate-700'
                  }`}
              >
                <Icon name={item.icon} className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        )}

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-7 py-6">
          {activeTab === 'home' && (
            <HomeView
              dark={dark}
              t={t.home}
              appState={appState}
              overallProgress={overallProgress}
              completedCount={completedCount}
              totalLessonsCount={totalLessonsCount}
              dailyLesson={dailyLesson}
              openSkillCourses={openSkillCourses}
              onStartDaily={() => { setActiveLesson(dailyLesson); setActiveTab('courses'); }}
              onOpenTutor={() => setActiveTab('tutor')}
              onOpenProgress={() => setActiveTab('progress')}
              onWatchDemo={() => setShowDemoModal(true)}
            />
          )}

          {activeTab === 'units' && (
            <UnitsView
              dark={dark}
              t={t.units}
              appState={appState}
              setAppState={setAppState}
              openTutorWithPrompt={openTutorWithPrompt}
            />
          )}

          {activeTab === 'tutor' && (
            <AITutorView
              dark={dark}
              t={t.tutor}
              appState={appState}
              setAppState={setAppState}
              chatMessages={chatMessages}
              setChatMessages={setChatMessages}
              chatInput={chatInput}
              setChatInput={setChatInput}
              handleSendChat={handleSendChat}
              aiMode={aiMode}
              setAiMode={setAiMode}
              micLang={micLang}
              setMicLang={setMicLang}
              isListening={isListening}
              interimSpeech={interimSpeech}
              speechError={speechError}
              isSpeaking={isSpeaking}
              isThinking={isThinking}
              toggleVoiceMic={toggleVoiceMic}
              speakAIMessage={speakAIMessage}
              stopSpeaking={() => { SpeechService.stopSpeaking(); setIsSpeaking(false); }}
            />
          )}

          {activeTab === 'translator' && (
            <TranslatorView dark={dark} t={t.translator} appState={appState} setAppState={setAppState} />
          )}

          {activeTab === 'courses' && (
            <CoursesView
              dark={dark}
              t={t.courses}
              appState={appState}
              levelFilter={courseLevelFilter}
              setLevelFilter={setCourseLevelFilter}
              skillFilter={courseSkillFilter}
              setSkillFilter={setCourseSkillFilter}
              activeLesson={activeLesson}
              setActiveLesson={setActiveLesson}
              markLessonComplete={markLessonComplete}
              openTutorWithPrompt={openTutorWithPrompt}
            />
          )}

          {activeTab === 'practice' && (
            <PracticeView dark={dark} t={t.practice} appState={appState} openTutorWithPrompt={openTutorWithPrompt} />
          )}

          {activeTab === 'vocabulary' && (
            <VocabularyView dark={dark} t={t.vocabulary} appState={appState} setAppState={setAppState} allCards={allCards} />
          )}

          {activeTab === 'progress' && (
            <ProgressView
              dark={dark}
              t={t.progress}
              appState={appState}
              setAppState={setAppState}
              overallProgress={overallProgress}
              completedCount={completedCount}
              totalLessonsCount={totalLessonsCount}
              allCardsCount={allCards.length}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileView
              dark={dark}
              t={t.profile}
              appState={appState}
              setAppState={setAppState}
              onReset={() => {
              if (authSession?.email) localStorage.removeItem(getAccountStorageKey(authSession.email));
              setAppState(createFreshState(authSession?.name || 'Student', authSession?.email || ''));
            }}
            />
          )}
        </main>
      </div>

      {/* DEMO MODAL */}
      {showDemoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
          <div className={`max-w-xl w-full rounded-3xl p-6 sm:p-8 shadow-2xl border ${dark ? 'bg-[#121217] border-amber-400/35' : 'bg-white border-amber-200'}`}>
            <div className="flex items-center justify-between mb-4">
              <span className="gold-btn px-3 py-1 rounded-full text-xs font-extrabold">Interactive Tour</span>
              <button onClick={() => setShowDemoModal(false)} className="p-2 rounded-full hover:bg-amber-500/10">
                <Icon name="X" className="w-5 h-5" />
              </button>
            </div>
            <h3 className="text-2xl font-extrabold mb-2">Russian AI English Tutor</h3>
            <p className={`text-sm mb-5 ${dark ? 'text-stone-300' : 'text-slate-600'}`}>
              Общайтесь голосом с Анной AI на русском и английском, используйте 3-язычный переводчик (RU ⇄ EN ⇄ UZ), исправляйте ошибки и проходите уроки A1–C2.
            </p>
            <div className="flex justify-end">
              <button
                onClick={() => { setShowDemoModal(false); openTutorWithPrompt('Привет! Объясни мне Present Perfect простыми словами.'); }}
                className="gold-btn px-5 py-2.5 rounded-full text-sm font-extrabold"
              >
                Попробовать ИИ-учителя →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
