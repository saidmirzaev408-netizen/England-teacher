import React, { useState } from 'react';
import { Icon } from './Icons';

// Dramatic Golden-Hour Big Ben & London Palace of Westminster
const LONDON_AUTH_BG =
  'https://images.unsplash.com/photo-1529655683826-aba9b3e77383?auto=format&fit=crop&w=1800&q=90';

const USERS_KEY = 'russian_ai_tutor_users_v1';

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  } catch (_) {
    return [];
  }
}

function saveUsers(users) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch (_) {}
}

export function AuthView({ initialMode = 'login', onAuthSuccess }) {
  const [mode, setMode] = useState(initialMode); // 'login' | 'register'
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [error, setError] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError('');
    setInfoMsg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setInfoMsg('');

    const cleanIdentifier = email.trim().toLowerCase();
    if (!cleanIdentifier) {
      setError('Пожалуйста, введите Email или логин.');
      return;
    }
    if (password.length < 4) {
      setError('Пароль должен содержать минимум 4 символа.');
      return;
    }

    const users = loadUsers();

    if (mode === 'register') {
      const cleanName = fullName.trim();
      if (!cleanName) {
        setError('Пожалуйста, введите ваше имя.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Пароли не совпадают.');
        return;
      }
      if (users.some((u) => u.email === cleanIdentifier)) {
        setError('Аккаунт с таким Email уже существует. Войдите в систему.');
        return;
      }
      const newUser = { name: cleanName, email: cleanIdentifier, password };
      saveUsers([...users, newUser]);
      onAuthSuccess({ name: cleanName, email: cleanIdentifier, remember: true });
      return;
    }

    // Login mode (accepts email or username seamlessly)
    const existing = users.find((u) => u.email === cleanIdentifier);
    if (existing) {
      if (existing.password !== password) {
        setError('Неверный пароль. Попробуйте ещё раз.');
        return;
      }
      onAuthSuccess({ name: existing.name, email: existing.email, remember: rememberMe });
    } else {
      const derived = cleanIdentifier.includes('@') ? cleanIdentifier.split('@')[0] : cleanIdentifier;
      const formattedName = derived.charAt(0).toUpperCase() + derived.slice(1);
      const newUser = { name: formattedName, email: cleanIdentifier, password };
      saveUsers([...users, newUser]);
      onAuthSuccess({ name: formattedName, email: cleanIdentifier, remember: rememberMe });
    }
  };

  const handleSocialLogin = (provider) => {
    onAuthSuccess({
      name: provider === 'Google' ? 'Said' : `${provider} User`,
      email: `user@${provider.toLowerCase()}.com`,
      remember: true
    });
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-[#060609] text-stone-100 flex items-center justify-center p-4 sm:p-8">
      {/* Crisp High-Res Golden-Hour London Big Ben Photography */}
      <img
        src={LONDON_AUTH_BG}
        alt="London Big Ben at Twilight"
        className="absolute inset-0 w-full h-full object-cover object-center scale-105 pointer-events-none"
      />

      {/* Cinematic Studio Lighting & Warm Amber Atmospheric Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 36% 42%, rgba(229, 183, 98, 0.14) 0%, transparent 45%), linear-gradient(106deg, rgba(7,7,11,0.88) 0%, rgba(10,9,14,0.48) 42%, rgba(7,7,11,0.86) 72%, rgba(5,5,8,0.96) 100%)'
        }}
      />

      {/* Subtle Warm Bottom Vignette */}
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#060609] via-[#060609]/65 to-transparent pointer-events-none" />

      {/* Main Split Container */}
      <div className="relative z-10 max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center animate-fade-in">
        {/* LEFT SIDE: BRANDING & FEATURE HIGHLIGHTS */}
        <div className="lg:col-span-6 space-y-6 px-2">
          {/* Logo */}
          <div className="inline-flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-200 via-amber-400 to-amber-700 text-black flex items-center justify-center shadow-[0_10px_28px_rgba(229,183,98,0.45)] ring-1 ring-amber-200/50">
              <Icon name="BookOpen" className="w-6 h-6" />
            </div>
            <div>
              <div className="font-extrabold text-lg leading-tight gold-text">Russian AI</div>
              <div className="text-xs font-semibold text-amber-100/80 tracking-wide">English Tutor</div>
            </div>
          </div>

          {mode === 'register' ? (
            <div className="space-y-5 pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold bg-black/55 border border-amber-400/30 text-amber-200 backdrop-blur-md">
                <span className="text-amber-400">★</span>
                <span>AI Voice &amp; Chat Platform</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
                <span className="text-white">Learn English</span>
                <br />
                <span className="text-white">with </span>
                <span className="gold-text">Confidence</span>
              </h1>
              <p className="text-sm sm:text-base text-stone-200/90 max-w-md leading-relaxed drop-shadow">
                Your personal AI tutor to learn English faster, easier and more effectively.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  { icon: 'Sparkles', text: 'AI-Powered Learning' },
                  { icon: 'BarChart', text: 'Track Your Progress' },
                  { icon: 'Languages', text: 'Speak with Confidence (RU • EN • UZ)' }
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-3.5">
                    <span className="w-9 h-9 rounded-full bg-black/60 backdrop-blur-md border border-amber-400/45 text-amber-300 flex items-center justify-center shrink-0 shadow-[0_0_16px_rgba(229,183,98,0.2)]">
                      <Icon name={f.icon} className="w-4 h-4" />
                    </span>
                    <span className="text-sm font-semibold text-stone-100 drop-shadow">{f.text}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-5 pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold bg-black/55 border border-amber-400/30 text-amber-200 backdrop-blur-md">
                <span className="text-amber-400">★</span>
                <span>Premium AI Learning</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
                Welcome <span className="gold-text">Back!</span>
              </h1>
              <p className="text-sm sm:text-base text-stone-200/90 max-w-md leading-relaxed drop-shadow">
                Continue your English learning journey with Anna AI.
              </p>

              <div className="space-y-3 pt-2">
                {['Personalized Lessons', 'Track Your Progress', 'Achieve Your Goals'].map((text, i) => (
                  <div key={i} className="flex items-center gap-3.5">
                    <span className="w-9 h-9 rounded-full bg-black/60 backdrop-blur-md border border-amber-400/45 text-amber-300 flex items-center justify-center shrink-0 shadow-[0_0_16px_rgba(229,183,98,0.2)]">
                      <Icon name="CheckCircle" className="w-4 h-4" />
                    </span>
                    <span className="text-sm font-semibold text-stone-100 drop-shadow">{text}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT SIDE: REALISTIC FROSTED-GLASS GOLD AUTH CARD */}
        <div className="lg:col-span-6">
          <div className="auth-glass-card relative overflow-hidden rounded-[28px] p-7 sm:p-9">
            {/* Subtle Top-Right Gold Specular Glow */}
            <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-amber-400/15 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="text-center mb-6">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {mode === 'register' ? 'Create Account' : 'Login'}
                </h2>
                <p className="text-xs sm:text-sm text-stone-400 mt-1.5">
                  {mode === 'register' ? 'Start your English learning journey today' : 'Sign in to your account'}
                </p>
              </div>

              {error && (
                <div className="mb-4 p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-semibold text-center">
                  {error}
                </div>
              )}
              {infoMsg && (
                <div className="mb-4 p-3 rounded-xl bg-amber-400/15 border border-amber-400/35 text-amber-200 text-xs font-semibold text-center">
                  {infoMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3.5">
                {mode === 'register' && (
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-300/70">
                      <Icon name="User" className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full Name"
                      className="auth-dark-input w-full pl-11 pr-4 py-3.5 rounded-2xl text-sm bg-[#14131a]/90 border border-amber-400/20 text-stone-100 placeholder-stone-500 shadow-[inset_0_2px_6px_rgba(0,0,0,0.55)] focus:outline-none focus:border-amber-400/70 focus:ring-2 focus:ring-amber-400/20 transition"
                    />
                  </div>
                )}

                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-300/70">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </span>
                  <input
                    type="text"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    className="auth-dark-input w-full pl-11 pr-4 py-3.5 rounded-2xl text-sm bg-[#14131a]/90 border border-amber-400/20 text-stone-100 placeholder-stone-500 shadow-[inset_0_2px_6px_rgba(0,0,0,0.55)] focus:outline-none focus:border-amber-400/70 focus:ring-2 focus:ring-amber-400/20 transition"
                  />
                </div>

                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-300/70">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </span>
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    className="auth-dark-input w-full pl-11 pr-11 py-3.5 rounded-2xl text-sm bg-[#14131a]/90 border border-amber-400/20 text-stone-100 placeholder-stone-500 shadow-[inset_0_2px_6px_rgba(0,0,0,0.55)] focus:outline-none focus:border-amber-400/70 focus:ring-2 focus:ring-amber-400/20 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-amber-300"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9">
                      {showPass ? (
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      ) : (
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M3 3l18 18" />
                      )}
                    </svg>
                  </button>
                </div>

                {mode === 'register' ? (
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-300/70">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </span>
                    <input
                      type={showConfirmPass ? 'text' : 'password'}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm Password"
                      className="auth-dark-input w-full pl-11 pr-11 py-3.5 rounded-2xl text-sm bg-[#14131a]/90 border border-amber-400/20 text-stone-100 placeholder-stone-500 shadow-[inset_0_2px_6px_rgba(0,0,0,0.55)] focus:outline-none focus:border-amber-400/70 focus:ring-2 focus:ring-amber-400/20 transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPass(!showConfirmPass)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-amber-300"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between text-xs pt-1">
                    <label className="inline-flex items-center gap-2 cursor-pointer text-stone-300">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="rounded accent-amber-400 w-4 h-4"
                      />
                      <span>Remember me</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setInfoMsg('Инструкция по восстановлению пароля отправлена на ваш Email.')}
                      className="font-bold text-amber-400 hover:text-amber-300"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  className="gold-btn mt-2 w-full py-3.5 rounded-full text-sm font-extrabold inline-flex items-center justify-center gap-2 transition transform hover:-translate-y-0.5"
                >
                  <span>{mode === 'register' ? 'Register' : 'Login'}</span>
                  <Icon name="ArrowRight" className="w-4 h-4" />
                </button>
              </form>

              <div className="flex items-center gap-3 my-5">
                <div className="flex-1 h-px bg-amber-400/20" />
                <span className="text-xs text-stone-400">or continue with</span>
                <div className="flex-1 h-px bg-amber-400/20" />
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  {
                    name: 'Google',
                    svg: <path fill="currentColor" d="M21.35 11.1h-9.18v2.92h5.27c-.23 1.48-1.7 4.35-5.27 4.35-3.17 0-5.76-2.63-5.76-5.87s2.59-5.87 5.76-5.87c1.81 0 3.02.77 3.71 1.43l2.53-2.44C16.78 4.1 14.68 3 12.17 3 7.1 3 3 7.1 3 12.5S7.1 22 12.17 22c5.3 0 8.83-3.73 8.83-8.98 0-.6-.06-1.06-.15-1.92z" />
                  },
                  {
                    name: 'GitHub',
                    svg: <path fill="currentColor" d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.3 9.3 0 015 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.26 10.26 0 0022 12.26C22 6.58 17.52 2 12 2z" />
                  },
                  {
                    name: 'Apple',
                    svg: <path fill="currentColor" d="M16.36 12.83c-.02-2.02 1.65-3 1.72-3.04-.94-1.37-2.4-1.56-2.92-1.58-1.24-.13-2.43.73-3.06.73-.63 0-1.61-.71-2.65-.69-1.36.02-2.62.79-3.32 2.01-1.42 2.46-.36 6.1 1.02 8.1.68.98 1.48 2.08 2.54 2.04 1.02-.04 1.4-.66 2.63-.66 1.23 0 1.57.66 2.65.64 1.1-.02 1.79-1 2.46-1.98.78-1.14 1.1-2.24 1.12-2.3-.03-.01-2.16-.83-2.19-3.27zM14.37 6.84c.56-.68.94-1.62.84-2.56-.81.03-1.79.54-2.37 1.22-.52.6-.97 1.56-.85 2.48.9.07 1.82-.46 2.38-1.14z" />
                  }
                ].map((soc) => (
                  <button
                    key={soc.name}
                    type="button"
                    onClick={() => handleSocialLogin(soc.name)}
                    title={`Continue with ${soc.name}`}
                    className="py-3 rounded-xl bg-[#14131a]/85 border border-amber-400/20 hover:border-amber-400/60 hover:bg-amber-400/10 text-stone-200 flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">{soc.svg}</svg>
                  </button>
                ))}
              </div>

              <div className="mt-6 text-center text-xs text-stone-400">
                {mode === 'register' ? (
                  <>
                    Already have an account?{' '}
                    <button type="button" onClick={() => switchMode('login')} className="font-extrabold text-amber-400 hover:text-amber-300 ml-1">
                      Login
                    </button>
                  </>
                ) : (
                  <>
                    Don&apos;t have an account?{' '}
                    <button type="button" onClick={() => switchMode('register')} className="font-extrabold text-amber-400 hover:text-amber-300 ml-1">
                      Register
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
