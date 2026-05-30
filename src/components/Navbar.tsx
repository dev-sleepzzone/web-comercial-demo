import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { auth, logout } from '../firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { gsap } from 'gsap';
import { useLanguage } from '../i18n/LanguageContext';

export function Navbar() {
  const [user, setUser] = useState<User | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isScrollingUp, setIsScrollingUp] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { t, language, setLanguage } = useLanguage();

  // Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // Smart Scroll Logic
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsScrollingUp(false);
      } else {
        setIsScrollingUp(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // GSAP Language Dropdown Animation
  useEffect(() => {
    if (!langDropdownRef.current) return;
    
    if (isLangOpen) {
      gsap.to(langDropdownRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.3,
        ease: "power2.out",
        display: "block"
      });
    } else {
      gsap.to(langDropdownRef.current, {
        opacity: 0,
        y: -10,
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => {
          if (langDropdownRef.current) {
            langDropdownRef.current.style.display = "none";
          }
        }
      });
    }
  }, [isLangOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      {/* Desktop Navbar */}
      <nav 
        className={`hidden lg:block fixed z-50 w-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isScrollingUp ? 'translate-y-0' : '-translate-y-full'
        } ${isScrolled ? 'top-4' : 'top-0'}`}
      >
        <div className={`mx-auto transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isScrolled ? 'w-[95%] max-w-screen-2xl glass-nav shadow-sm' : 'w-full max-w-screen-2xl bg-transparent border-transparent'
        }`}>
          <div className={`flex justify-between items-center w-full transition-all duration-500 ${isScrolled ? 'px-6 py-3 lg:px-8' : 'px-8 py-6'}`}>
            {/* Logo */}
            <div className="flex-shrink-0 z-50">
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="block group">
                <img alt="SleepZzone Logo" className="h-8 sm:h-10 w-auto object-contain transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] group-hover:drop-shadow-[0_0_15px_rgba(14,165,233,0.2)]" src="/logofinal.svg" />
              </Link>
            </div>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-10">
              {[
                { label: t('nav.empresa'), path: '/soy-empresa' },
                { label: t('nav.empleado'), path: '/soy-empleado' },
                { label: t('nav.conocenos'), path: '/conocenos' },
                { label: t('nav.contactanos'), path: '/contactanos' }
              ].map((item, index) => {
                return (
                  <Link 
                    key={index}
                    to={item.path} 
                    className="relative text-[#334155] hover:text-primary transition-colors duration-300 uppercase tracking-[0.15em] text-[11px] font-bold font-headline group"
                  >
                    {item.label}
                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-primary transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full rounded-full"></span>
                  </Link>
                );
              })}
            </div>

            {/* Right Side (Desktop) */}
            <div className="hidden lg:flex items-center gap-6">
              <div 
                className="relative"
                onMouseEnter={() => setIsLangOpen(true)}
                onMouseLeave={() => setIsLangOpen(false)}
              >
                <button 
                  className="flex items-center gap-1 text-[#334155] hover:text-primary transition-colors duration-300"
                  onClick={() => setIsLangOpen(!isLangOpen)}
                >
                  <span className="material-symbols-outlined text-lg">language</span>
                  <span className="material-symbols-outlined text-xs">expand_more</span>
                </button>
                <div 
                  ref={langDropdownRef}
                  className="absolute right-0 mt-4 w-32 bg-white/90 border border-[rgba(200,200,200,0.5)] rounded-xl py-2 z-50 shadow-lg backdrop-blur-2xl"
                  style={{ display: 'none', opacity: 0, transform: 'translateY(-10px)' }}
                >
                  <button onClick={() => { setLanguage('es'); setIsLangOpen(false); }} className={`w-full text-left px-4 py-2 text-xs transition-colors ${language === 'es' ? 'text-primary font-bold bg-primary/5' : 'text-[#334155] hover:bg-primary/10 hover:text-primary'}`}>Español</button>
                  <button onClick={() => { setLanguage('en'); setIsLangOpen(false); }} className={`w-full text-left px-4 py-2 text-xs transition-colors ${language === 'en' ? 'text-primary font-bold bg-primary/5' : 'text-[#334155] hover:bg-primary/10 hover:text-primary'}`}>English</button>
                </div>
              </div>
              {user ? (
                <button onClick={logout} className="px-6 py-2.5 rounded-full text-sm font-bold border border-[rgba(200,200,200,0.5)] text-[#334155] bg-gradient-to-b from-white to-[#f1f5f9] shadow-sm hover:shadow-md hover:text-primary transition-all duration-300 active:scale-95 font-headline">
                  {t('nav.logout')} ({user.displayName?.split(" ")[0]})
                </button>
              ) : (
                <Link to="/login" className="px-6 py-2.5 rounded-full text-sm font-bold border border-[rgba(200,200,200,0.5)] text-[#334155] bg-gradient-to-b from-white to-[#f1f5f9] shadow-sm hover:shadow-md hover:text-primary transition-all duration-300 active:scale-95 font-headline">
                  {t('nav.login')}
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Web Darken Overlay when mobile menu is open */}
      <div 
        className={`lg:hidden fixed inset-0 bg-black/60 z-40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] backdrop-blur-sm ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsMobileMenuOpen(false)}
      ></div>

      {/* Mobile Navbar (Glassmorphism & Neon) */}
      <nav className={`lg:hidden fixed z-50 left-0 right-0 flex flex-col items-center px-4 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isScrollingUp ? 'translate-y-0' : '-translate-y-full'} top-4`} style={{ overflow: 'visible' }}>
        <div 
          className="w-full relative flex items-center justify-between rounded-3xl py-3 px-6 shadow-2xl z-20"
          style={{ 
            background: 'radial-gradient(ellipse at center, rgba(30, 41, 59, 0.1) 0%, rgba(17, 24, 39, 0.3) 100%)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)'
          }}
        >
          {/* Hamburger Menu on Left */}
          <button 
            className="relative z-50 w-11 h-11 flex flex-col justify-center items-start gap-[5px] focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`w-6 h-[2px] bg-fuchsia-500 rounded-full transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] origin-center ${isMobileMenuOpen ? 'rotate-45 translate-y-[3.5px] translate-x-[2px]' : ''}`}></span>
            <span className={`w-6 h-[2px] bg-fuchsia-500 rounded-full transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] origin-center ${isMobileMenuOpen ? '-rotate-45 -translate-y-[3.5px] translate-x-[2px]' : ''}`}></span>
          </button>

          {/* Centered Logo */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
            {/* Elegant white backing glow to highlight the original logo color */}
            <div className="absolute w-[180%] h-[140%] bg-white/50 blur-[15px] rounded-[50%] pointer-events-none"></div>
            
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 relative z-10">
              <img 
                alt="SleepZzone Logo" 
                className="h-9 w-auto object-contain transform scale-125 transition-transform duration-300 drop-shadow-[0_0_8px_rgba(255,255,255,0.7)]" 
                src="/logofinal.svg" 
              />
            </Link>
          </div>

          {/* Contact Button on Right */}
          <div className="w-11 h-11 flex justify-end items-center relative z-50">
            <Link to="/contactanos" className="text-fuchsia-500 hover:text-fuchsia-400 transition-colors drop-shadow-[0_0_8px_rgba(192,38,211,0.4)]">
              <span className="material-symbols-outlined text-[24px]">mail</span>
            </Link>
          </div>
        </div>

        {/* Dropdown Menu (Anchored to the container) */}
        <div 
          className={`absolute left-4 right-4 bg-white/95 backdrop-blur-2xl rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden z-10`}
          style={{ 
            top: 'calc(100% - 20px)',
            paddingTop: '20px',
            opacity: isMobileMenuOpen ? 1 : 0, 
            transform: isMobileMenuOpen ? 'translateY(10px)' : 'translateY(-20px)',
            pointerEvents: isMobileMenuOpen ? 'auto' : 'none'
          }}
        >
          <div className="flex flex-col py-6 px-6">
            {[
              { label: t('nav.empresa'), path: '/soy-empresa' },
              { label: t('nav.empleado'), path: '/soy-empleado' },
              { label: t('nav.conocenos'), path: '/conocenos' },
              { label: t('nav.contactanos'), path: '/contactanos' }
            ].map((item, index) => {
              return (
                <div key={index}>
                  <Link 
                    to={item.path} 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-5 text-xl font-headline font-bold text-[#0f172a] uppercase tracking-[0.1em] transition-colors relative group"
                  >
                    {item.label}
                    <span className="absolute left-0 bottom-3 w-0 h-0.5 bg-fuchsia-500 transition-all duration-300 group-hover:w-8"></span>
                  </Link>
                  {index < 3 && <div className="w-full h-px bg-[#0f172a] opacity-10"></div>}
                </div>
              );
            })}
            
            <div className="mt-8 flex flex-col gap-6 pt-6 border-t border-[#0f172a]/10">
              <div className="flex justify-center items-center gap-6 text-[#334155]">
                <button onClick={() => { setLanguage('es'); setIsMobileMenuOpen(false); }} className={`text-sm font-medium transition-colors ${language === 'es' ? 'text-primary font-bold tracking-widest' : 'hover:text-primary tracking-widest'}`}>ES</button>
                <button onClick={() => { setLanguage('en'); setIsMobileMenuOpen(false); }} className={`text-sm font-medium transition-colors ${language === 'en' ? 'text-primary font-bold tracking-widest' : 'hover:text-primary tracking-widest'}`}>EN</button>
              </div>
              {user ? (
                <button onClick={() => { logout(); setIsMobileMenuOpen(false); }} className="w-full py-4 rounded-full text-sm font-bold border border-[rgba(200,200,200,0.5)] text-[#334155] bg-gradient-to-b from-white to-[#f1f5f9] shadow-sm hover:text-primary transition-all font-headline uppercase tracking-widest">
                  {t('nav.logout')}
                </button>
              ) : (
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="w-full py-4 text-center rounded-full text-sm font-bold border border-[rgba(200,200,200,0.5)] text-[#334155] bg-gradient-to-b from-white to-[#f1f5f9] shadow-sm hover:text-primary transition-all font-headline uppercase tracking-widest block">
                  {t('nav.login')}
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
