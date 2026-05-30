/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { auth, loginWithGoogle, logout } from "../firebase";
import { onAuthStateChanged, User } from "firebase/auth";
import { Link } from "react-router-dom";
import { Footer } from "../components/Footer";
import { useLanguage } from "../i18n/LanguageContext";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TiltCard = ({ children, className }: { children: React.ReactNode, className?: string }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    
    gsap.to(cardRef.current, {
      rotateX,
      rotateY,
      y: -5,
      duration: 0.5,
      ease: "power2.out",
      transformPerspective: 1000,
    });
  };
  
  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      y: 0,
      duration: 0.5,
      ease: "power2.out"
    });
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative rounded-2xl glass-card transition-colors duration-500 overflow-hidden ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div style={{ transform: "translateZ(20px)" }} className="w-full h-full">
        {children}
      </div>
    </div>
  );
};

export default function App() {
  const [viewType, setViewType] = useState<'empleado' | 'empresa'>('empleado');
  const [user, setUser] = useState<User | null>(null);
  const [bgGlow, setBgGlow] = useState<'empleado' | 'empresa'>('empleado');
  const { t } = useLanguage();
  const [tooltip, setTooltip] = useState({ show: false, x: 0, y: 0, text: "" });
  
  // Navbar states
  const [isScrolled, setIsScrolled] = useState(false);
  const [isScrollingUp, setIsScrollingUp] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const resultsRef = useRef<HTMLElement>(null);
  const countersRef = useRef<(HTMLDivElement | null)[]>([]);
  const roiRef = useRef<HTMLElement>(null);
  const barsRef = useRef<(HTMLDivElement | null)[]>([]);

  const videoRef = useRef<HTMLVideoElement>(null);
  
  useEffect(() => {
    videoRef.current?.play().catch(err => console.log('Esperando interacción: ', err));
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

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { currentTarget, clientX, clientY } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = (clientX - left - width / 2) / (width / 2);
    const y = (clientY - top - height / 2) / (height / 2);
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleBarMouseMove = (e: React.MouseEvent, text: string) => {
    setTooltip({ show: true, x: e.clientX, y: e.clientY, text });
  };
  const handleBarMouseLeave = () => {
    setTooltip({ ...tooltip, show: false });
  };

  const rotateX = useSpring(useTransform(mouseY, [-1, 1], [5, -5]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-1, 1], [-5, 5]), { stiffness: 150, damping: 20 });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    const ctx = gsap.context(() => {
      // 1. Resultados Clínicamente Validados
      gsap.from(".result-card", {
        scrollTrigger: {
          trigger: resultsRef.current,
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
      });

      countersRef.current.forEach((counter) => {
        if (!counter) return;
        const target = parseInt(counter.dataset.target || "0", 10);
        const prefix = counter.dataset.prefix || "";
        const suffix = counter.dataset.suffix || "";
        
        gsap.to(counter, {
          scrollTrigger: {
            trigger: resultsRef.current,
            start: "top 80%",
          },
          innerHTML: target,
          duration: 2.5,
          ease: "power3.out",
          snap: { innerHTML: 1 },
          onUpdate: function() {
            counter.innerHTML = `${prefix}${Math.round(Number(this.targets()[0].innerHTML))}${suffix}`;
          }
        });
      });

      // 3. ROI Bars
      barsRef.current.forEach((bar) => {
        if (!bar) return;
        const targetWidth = bar.dataset.width || "0%";
        gsap.fromTo(bar, 
          { width: "0%" },
          {
            scrollTrigger: {
              trigger: roiRef.current,
              start: "top 75%",
            },
            width: targetWidth,
            duration: 1.5,
            ease: "power3.out"
          }
        );
      });
    });

    return () => {
      unsubscribe();
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".pathway-card", 
        { y: 40, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 0.6, 
          stagger: 0.1, 
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#pathway-selection",
            start: "top 75%"
          }
        }
      );
    });
    return () => ctx.revert();
  }, [viewType]);

  return (
    <div className="bg-transparent text-[#0f172a]">
      {/* Hero Section */}
      <section 
        className="relative min-h-[100svh] flex flex-col items-center justify-start pt-20 pb-20 overflow-x-hidden bg-transparent"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Background Blobs */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-tertiary/10 blur-[120px] rounded-full pointer-events-none"></div>
        
        {/* Central Container */}
        <div className="relative z-10 flex flex-col items-center justify-start w-full h-full perspective-1000 mt-0 md:mt-2 mb-40">
          
          {/* Video Container */}
          <motion.div 
            initial={{ filter: "blur(10px)", opacity: 0, scale: 0.9 }}
            animate={{ filter: "blur(0px)", opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: [0.25, 1, 0.5, 1] }}
            style={{ 
              width: '90vw', 
              height: '55vw', 
              maxWidth: '1000px', 
              maxHeight: '550px',
              rotateX,
              rotateY
            }}
            className="relative flex items-center justify-center rounded-[50%]"
          >
            {/* Blurred glow behind video */}
            <div className="absolute inset-0 rounded-[50%] bg-primary/20 blur-[40px] brightness-125 mix-blend-screen scale-90"></div>
            
            {/* The Video */}
            <video 
              ref={videoRef}
              autoPlay 
              muted 
              loop 
              playsInline 
              controls={false}
              preload="auto"
              onCanPlay={(e) => { e.currentTarget.muted = true; }}
              className="relative z-10 w-full h-full object-cover rounded-[50%] glass-fluid-video"
            >
              <source src="https://res.cloudinary.com/dcqnvcqxm/video/upload/v1777197532/cerebro_1_xcbkwi.mp4" type="video/mp4" />
            </video>

            {/* Overlay Text - Option A (Superpuesta) */}
            <div className="absolute top-[50%] md:top-[55%] left-1/2 -translate-x-1/2 z-20 flex flex-col items-center justify-center text-center pointer-events-none w-[95vw] max-w-5xl">
              <motion.h1 
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                className="text-5xl md:text-7xl lg:text-[5.5rem] font-headline font-extrabold tracking-tighter drop-shadow-sm leading-[1.05] titanium-text-gradient"
              >
                {t('landing.hero.title1')}<br/>{t('landing.hero.title2')}
              </motion.h1>
              <motion.p 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
                className="mt-6 text-base md:text-xl text-[#334155] font-light max-w-2xl mx-auto px-6 glass-card py-4 rounded-2xl shadow-sm backdrop-blur-md"
              >
                {t('landing.hero.subtitle')}
              </motion.p>
              
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.9, ease: "easeOut" }}
                className="flex flex-wrap justify-center gap-4 mt-8 pointer-events-auto"
              >
                <button className="px-8 py-4 rounded-xl font-bold primary-gradient flex items-center gap-2 group shadow-[0_0_40px_-10px_rgba(14,165,233,0.4)] border border-[rgba(200,200,200,0.5)] hover:brightness-110 transition-all active:scale-95">
                  {t('landing.hero.cta')}
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits & ROI */}
      <section ref={resultsRef} className="py-32 bg-transparent relative overflow-hidden border-y border-[rgba(200,200,200,0.5)]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/5 blur-[150px] rounded-full pointer-events-none"></div>
        <div className="max-w-screen-2xl mx-auto px-8 relative z-10">
          <div className="mb-20 text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-headline font-extrabold mb-6 text-halo">{t('landing.results.title')}</h2>
            <p className="text-[#334155] text-lg text-halo">{t('landing.results.subtitle')}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="result-card relative p-10 rounded-3xl glass-card hover:border-primary/50 transition-colors duration-500 overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="text-primary mb-8 transform group-hover:scale-110 transition-transform relative z-10">
                <span className="material-symbols-outlined text-5xl">trending_up</span>
              </div>
              <div 
                ref={el => countersRef.current[0] = el}
                data-target="50" data-prefix="+" data-suffix="%"
                className="text-6xl font-headline font-black mb-4 text-[#C026D3] relative z-10">
                0%
              </div>
              <h3 className="text-xl font-bold mb-4 relative z-10">{t('landing.results.card1.title')}</h3>
              <p className="text-[#334155] leading-relaxed relative z-10">{t('landing.results.card1.desc')}</p>
            </div>
            <div className="result-card relative p-10 rounded-3xl glass-card hover:border-tertiary/50 transition-colors duration-500 overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-tertiary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="text-tertiary mb-8 transform group-hover:scale-110 transition-transform relative z-10">
                <span className="material-symbols-outlined text-5xl">savings</span>
              </div>
              <div 
                ref={el => countersRef.current[1] = el}
                data-target="20" data-prefix="-" data-suffix="%"
                className="text-6xl font-headline font-black mb-4 text-[#C026D3] relative z-10">
                0%
              </div>
              <h3 className="text-xl font-bold mb-4 relative z-10">{t('landing.results.card2.title')}</h3>
              <p className="text-[#334155] leading-relaxed relative z-10">{t('landing.results.card2.desc')}</p>
            </div>
            <div className="result-card relative p-10 rounded-3xl glass-card hover:border-primary-container/50 transition-colors duration-500 overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-container/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="text-primary-container mb-8 transform group-hover:scale-110 transition-transform relative z-10">
                <span className="material-symbols-outlined text-5xl">bedtime</span>
              </div>
              <div 
                ref={el => countersRef.current[2] = el}
                data-target="60" data-prefix="" data-suffix="%"
                className="text-6xl font-headline font-black mb-4 text-[#C026D3] relative z-10">
                0%
              </div>
              <h3 className="text-xl font-bold mb-4 relative z-10 text-[#0f172a]">{t('landing.results.card3.title')}</h3>
              <p className="text-[#334155] leading-relaxed relative z-10">{t('landing.results.card3.desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 border-y border-[rgba(200,200,200,0.5)]" style={{ background: 'rgba(255, 255, 255, 0.03)', backdropFilter: 'blur(5px)' }}>
        <div className="max-w-[100vw] overflow-hidden flex flex-col items-center">
          <h2 
            className="text-[2rem] md:text-[2.5rem] font-headline uppercase text-center text-halo"
            style={{ fontWeight: 300, letterSpacing: '5px', color: '#ffffff', textShadow: '0px 0px 15px rgba(255, 255, 255, 0.9), 0px 0px 30px rgba(255, 255, 255, 0.6)', marginTop: '10px' }}
          >
            {t('landing.trust_title') || 'CONFIAN EN NOSOTROS'}
          </h2>
          <p 
            className="text-center mx-auto"
            style={{ 
              fontWeight: 300, 
              fontSize: '0.95rem',
              letterSpacing: '0.5px',
              color: 'rgba(255, 255, 255, 0.65)', 
              maxWidth: '600px', 
              marginBottom: '60px', 
              marginTop: '10px' 
            }}
          >
            {t('landing.trust_subtitle') || 'Empresas líderes que han confiado en nuestra plataforma para mejorar la salud y bienestar de sus equipos'}
          </p>
          
          <div 
            className="w-full" 
            style={{ 
              maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)', 
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)' 
            }}
          >
            <div className="flex w-max animate-marquee items-center disabled-selection">
              {/* Primer Conjunto */}
              <div className="flex gap-16 md:gap-24 items-center px-8 md:px-12">
                {['airbus.jpg', 'alsa.png', 'aplicor.png', 'ilunion.png', 'jazzplat.jpeg', 'madrid.png', 'melia.png', 'Mutua.jpg', 'positivo.jpg', 'rtve.png'].map((logo, idx) => {
                  const isMultiply = ['airbus.jpg', 'aplicor.png', 'ilunion.png', 'jazzplat.jpeg', 'melia.png', 'Mutua.jpg', 'positivo.jpg'].includes(logo);
                  const isMadrid = logo === 'madrid.png';
                  const heightClass = isMadrid ? 'max-h-[63px]' : 'max-h-[45px]';
                  const blendClass = isMultiply ? 'logo-multiply' : 'logo-native';
                  
                  return (
                    <img 
                      key={idx} 
                      src={`/${logo}`} 
                      alt="Partner" 
                      className={`${blendClass} ${heightClass} w-auto object-contain cursor-pointer`} 
                    />
                  );
                })}
              </div>
              {/* Segundo Conjunto para Bucle Infinito */}
              <div className="flex gap-16 md:gap-24 items-center px-8 md:px-12">
                {['airbus.jpg', 'alsa.png', 'aplicor.png', 'ilunion.png', 'jazzplat.jpeg', 'madrid.png', 'melia.png', 'Mutua.jpg', 'positivo.jpg', 'rtve.png'].map((logo, idx) => {
                  const isMultiply = ['airbus.jpg', 'aplicor.png', 'ilunion.png', 'jazzplat.jpeg', 'melia.png', 'Mutua.jpg', 'positivo.jpg'].includes(logo);
                  const isMadrid = logo === 'madrid.png';
                  const heightClass = isMadrid ? 'max-h-[63px]' : 'max-h-[45px]';
                  const blendClass = isMultiply ? 'logo-multiply' : 'logo-native';
                  
                  return (
                    <img 
                      key={`dup-${idx}`} 
                      src={`/${logo}`} 
                      alt="Partner" 
                      className={`${blendClass} ${heightClass} w-auto object-contain cursor-pointer`} 
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Liquid Glass Selection Section */}
      <section 
        className="py-32 relative bg-transparent transition-colors duration-1000 overflow-hidden border-b border-[rgba(200,200,200,0.5)]" 
        id="pathway-selection"
        onMouseMove={(e) => {
          const isLeft = e.clientX < window.innerWidth / 2;
          setBgGlow(isLeft ? 'empleado' : 'empresa');
        }}
      >
        <div className={`absolute inset-0 opacity-20 transition-colors duration-1000 blur-[150px] pointer-events-none ${bgGlow === 'empleado' ? 'bg-primary' : 'bg-tertiary'}`}></div>
        <div className="max-w-screen-xl mx-auto px-8 relative z-10">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-headline font-extrabold text-4xl tracking-tighter text-halo">{t('landing.pathway.title')}</h2>
            <p className="text-[#334155] max-w-2xl mx-auto text-halo">{t('landing.pathway.subtitle')}</p>
          </div>
          <div className="flex justify-center mb-12">
            <div className="p-1 bg-white/60 backdrop-blur-xl rounded-full border border-[rgba(200,200,200,0.5)] shadow-sm inline-flex items-center">
              <button 
                className={`px-10 py-3 rounded-full font-headline font-bold text-sm tracking-wide transition-all duration-500 ${viewType === 'empleado' ? 'primary-gradient refraction-glow scale-105' : 'text-[#334155] hover:text-primary'}`}
                onClick={() => setViewType('empleado')}
              >
                {t('landing.pathway.btnEmpleado')}
              </button>
              <button 
                className={`px-10 py-3 rounded-full font-headline font-bold text-sm tracking-wide transition-all duration-500 ${viewType === 'empresa' ? 'primary-gradient refraction-glow scale-105' : 'text-[#334155] hover:text-primary'}`}
                onClick={() => setViewType('empresa')}
              >
                {t('landing.pathway.btnEmpresa')}
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 transition-all duration-500 ease-out pathway-grid">
            {viewType === 'empleado' ? (
              <>
                <TiltCard className="pathway-card flex flex-col items-center text-center p-6">
                  <span className="material-symbols-outlined text-primary text-3xl mb-4 font-light drop-shadow-[0_0_10px_rgba(192,193,255,0.6)]">speed</span>
                  <h3 className="font-headline font-bold text-base mb-2 text-[#0f172a]">{t('new_landing.for_employees.acceso_inmediato_title')}</h3>
                  <p className="text-xs text-[#334155] leading-relaxed">{t('new_landing.for_employees.acceso_inmediato_desc')}</p>
                </TiltCard>
                <TiltCard className="pathway-card flex flex-col items-center text-center p-6">
                  <span className="material-symbols-outlined text-primary text-3xl mb-4 font-light drop-shadow-[0_0_10px_rgba(192,193,255,0.6)]">psychology</span>
                  <h3 className="font-headline font-bold text-base mb-2 text-[#0f172a]">{t('new_landing.for_employees.inteligencia_title')}</h3>
                  <p className="text-xs text-[#334155] leading-relaxed">{t('new_landing.for_employees.inteligencia_desc')}</p>
                </TiltCard>
                <TiltCard className="pathway-card flex flex-col items-center text-center p-6">
                  <span className="material-symbols-outlined text-primary text-3xl mb-4 font-light drop-shadow-[0_0_10px_rgba(192,193,255,0.6)]">medical_services</span>
                  <h3 className="font-headline font-bold text-base mb-2 text-[#0f172a]">{t('new_landing.for_employees.red_medica_title')}</h3>
                  <p className="text-xs text-[#334155] leading-relaxed">{t('new_landing.for_employees.red_medica_desc')}</p>
                </TiltCard>
                <TiltCard className="pathway-card flex flex-col items-center text-center p-6">
                  <span className="material-symbols-outlined text-primary text-3xl mb-4 font-light drop-shadow-[0_0_10px_rgba(192,193,255,0.6)]">redeem</span>
                  <h3 className="font-headline font-bold text-base mb-2 text-[#0f172a]">{t('new_landing.for_employees.comunidad_title')}</h3>
                  <p className="text-xs text-[#334155] leading-relaxed">{t('new_landing.for_employees.comunidad_desc')}</p>
                </TiltCard>
              </>
            ) : (
              <>
                <TiltCard className="pathway-card flex flex-col items-center text-center p-6">
                  <span className="material-symbols-outlined text-tertiary text-3xl mb-4 font-light drop-shadow-[0_0_10px_rgba(255,180,171,0.6)]">corporate_fare</span>
                  <h3 className="font-headline font-bold text-base mb-2 text-[#0f172a]">{t('new_landing.for_enterprise.medical_wellness_title')}</h3>
                  <p className="text-xs text-[#334155] leading-relaxed">{t('new_landing.for_enterprise.medical_wellness_desc')}</p>
                </TiltCard>
                <TiltCard className="pathway-card flex flex-col items-center text-center p-6">
                  <span className="material-symbols-outlined text-tertiary text-3xl mb-4 font-light drop-shadow-[0_0_10px_rgba(255,180,171,0.6)]">analytics</span>
                  <h3 className="font-headline font-bold text-base mb-2 text-[#0f172a]">{t('new_landing.for_enterprise.dashboard_roi_title')}</h3>
                  <p className="text-xs text-[#334155] leading-relaxed">{t('new_landing.for_enterprise.dashboard_roi_desc')}</p>
                </TiltCard>
                <TiltCard className="pathway-card flex flex-col items-center text-center p-6">
                  <span className="material-symbols-outlined text-tertiary text-3xl mb-4 font-light drop-shadow-[0_0_10px_rgba(255,180,171,0.6)]">trending_up</span>
                  <h3 className="font-headline font-bold text-base mb-2 text-[#0f172a]">{t('new_landing.for_enterprise.optimizacion_title')}</h3>
                  <p className="text-xs text-[#334155] leading-relaxed">{t('new_landing.for_enterprise.optimizacion_desc')}</p>
                </TiltCard>
                <TiltCard className="pathway-card flex flex-col items-center text-center p-6">
                  <span className="material-symbols-outlined text-tertiary text-3xl mb-4 font-light drop-shadow-[0_0_10px_rgba(255,180,171,0.6)]">groups</span>
                  <h3 className="font-headline font-bold text-base mb-2 text-[#0f172a]">{t('new_landing.for_enterprise.iman_talento_title')}</h3>
                  <p className="text-xs text-[#334155] leading-relaxed">{t('new_landing.for_enterprise.iman_talento_desc')}</p>
                </TiltCard>
              </>
            )}
          </div>
          
          <div className="mt-12 flex justify-center">
            {viewType === 'empleado' ? (
              <button className="px-8 py-3 rounded-xl font-bold primary-gradient flex items-center gap-2 group shadow-[0_0_30px_-5px_rgba(14,165,233,0.3)] border border-[rgba(200,200,200,0.5)] hover:scale-105 transition-all whitespace-nowrap">
                {t('landing.pathway.empleado.cta')}
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
            ) : (
              <button className="px-8 py-3 rounded-xl font-bold tertiary-gradient flex items-center gap-2 group shadow-[0_0_30px_-5px_rgba(236,72,153,0.3)] border border-[rgba(200,200,200,0.5)] hover:scale-105 transition-all whitespace-nowrap">
                {t('landing.pathway.empresa.cta')}
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ROI Section */}
      <section ref={roiRef} className="py-24 bg-transparent border-y border-[rgba(200,200,200,0.5)] relative">
        {/* Tooltip */}
        <div 
          className={`fixed z-50 pointer-events-none transition-opacity duration-300 ${tooltip.show ? 'opacity-100' : 'opacity-0'}`}
          style={{ left: tooltip.x + 15, top: tooltip.y + 15 }}
        >
          <div className="glass-card px-4 py-2 rounded-lg border border-white/20 shadow-2xl backdrop-blur-xl text-sm font-medium text-[#0f172a]">
            {tooltip.text}
          </div>
        </div>

        <div className="max-w-screen-2xl mx-auto px-8">
          <div className="glass-card p-12 lg:p-20 rounded-[40px] border border-outline-variant/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[120px] rounded-full -mr-24 pointer-events-none"></div>
            <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="inline-block py-1 px-3 rounded-full bg-tertiary/10 text-tertiary text-[10px] uppercase tracking-widest font-bold mb-6 border border-tertiary/20">Financial Analytics</span>
                <h2 className="text-4xl lg:text-5xl font-headline font-extrabold mb-8 leading-tight">{t('new_landing.roi_section.title').replace('(ROI)', '')} <span className="text-primary">(ROI)</span></h2>
                <p className="text-xl text-[#334155] font-light leading-relaxed mb-10 max-w-xl">
                  {t('new_landing.roi_section.desc_1')}
                </p>
                <p className="text-lg text-[#334155] font-light leading-relaxed mb-12 max-w-xl">
                  {t('new_landing.roi_section.desc_2')}
                </p>
                <button className="px-10 py-5 rounded-xl font-bold primary-gradient tracking-widest text-sm shadow-xl shadow-primary/20 hover:scale-105 transition-all uppercase">
                  {t('new_landing.roi_section.btn_leer_mas')}
                </button>
              </div>
              <div className="relative">
                <div className="glass-card p-8 rounded-3xl shadow-sm">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary">analytics</span>
                    </div>
                    <h4 className="font-bold text-lg">{t('new_landing.roi_section.preview')}</h4>
                  </div>
                  <div className="space-y-8">
                    <div 
                      className="group cursor-crosshair"
                      onMouseMove={(e) => handleBarMouseMove(e, "Incremento directo en output por empleado")}
                      onMouseLeave={handleBarMouseLeave}
                    >
                      <div className="flex justify-between text-xs text-[#334155] font-medium mb-2">
                        <span>{t('new_landing.roi_section.opt_capital')}</span>
                        <span className="text-primary">{t('new_landing.roi_section.eficiencia')}</span>
                      </div>
                      <div className="h-3 w-full bg-white/50 rounded-full overflow-hidden shadow-inner border border-[rgba(200,200,200,0.5)]">
                        <div ref={el => barsRef.current[0] = el} data-width="85%" className="h-full bg-gradient-to-r from-primary/50 to-primary w-0 rounded-full relative">
                          <div className="absolute top-0 right-0 bottom-0 w-10 bg-white/20 blur-[5px]"></div>
                        </div>
                      </div>
                    </div>
                    
                    <div 
                      className="group cursor-crosshair"
                      onMouseMove={(e) => handleBarMouseMove(e, "Ahorro anual estimado en bajas y presentismo")}
                      onMouseLeave={handleBarMouseLeave}
                    >
                      <div className="flex justify-between text-xs text-[#334155] font-medium mb-2">
                        <span>{t('new_landing.roi_section.red_costes')}</span>
                        <span className="text-tertiary">{t('new_landing.roi_section.ahorro')}</span>
                      </div>
                      <div className="h-3 w-full bg-white/50 rounded-full overflow-hidden shadow-inner border border-[rgba(200,200,200,0.5)]">
                        <div ref={el => barsRef.current[1] = el} data-width="62%" className="h-full bg-gradient-to-r from-tertiary/50 to-tertiary w-0 rounded-full relative">
                          <div className="absolute top-0 right-0 bottom-0 w-10 bg-white/20 blur-[5px]"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products & AI */}
      <section className="py-32 bg-transparent border-b border-[rgba(200,200,200,0.5)]">
        <div className="max-w-screen-2xl mx-auto px-8">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2 order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-12">
                  <div className="glass-card p-6 rounded-2xl hover:bg-white/80 transition-all cursor-pointer shadow-sm">
                    <span className="material-symbols-outlined text-primary mb-4">psychology</span>
                    <h4 className="font-bold mb-2">{t('new_landing.metodologia.title')}</h4>
                    <p className="text-xs text-[#334155]">{t('new_landing.metodologia.desc')}</p>
                  </div>
                  <div className="glass-card p-6 rounded-2xl hover:bg-white/80 transition-all cursor-pointer shadow-sm">
                    <span className="material-symbols-outlined text-tertiary mb-4">videocam</span>
                    <h4 className="font-bold mb-2">{t('new_landing.metodologia.videoconsultas_title')}</h4>
                    <p className="text-xs text-[#334155]">{t('new_landing.metodologia.videoconsultas_desc')}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="glass-card p-6 rounded-2xl hover:bg-white/80 transition-all cursor-pointer shadow-sm">
                    <span className="material-symbols-outlined text-primary-container mb-4">graphic_eq</span>
                    <h4 className="font-bold mb-2">{t('new_landing.metodologia.sonidos_title')}</h4>
                    <p className="text-xs text-[#334155]">{t('new_landing.metodologia.sonidos_desc')}</p>
                  </div>
                  <div className="bg-primary/10 p-6 rounded-2xl border border-primary/30 hover:bg-primary/20 transition-all cursor-pointer relative overflow-hidden group">
                    <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-125 transition-transform">
                      <span className="material-symbols-outlined text-8xl">smart_toy</span>
                    </div>
                    <span className="material-symbols-outlined text-primary-fixed mb-4">smart_toy</span>
                    <h4 className="font-bold mb-2 text-primary-fixed">{t('new_landing.metodologia.dr_ai_title')}</h4>
                    <p className="text-xs text-primary-fixed/70">{t('new_landing.metodologia.dr_ai_desc')}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 order-1 lg:order-2">
              <h2 className="text-5xl font-headline font-extrabold mb-8 leading-tight text-halo" dangerouslySetInnerHTML={{ __html: t('new_landing.metodologia.ecosistema_title').replace('Corporate Wellness', '<span class="text-primary">Corporate Wellness</span>') }}></h2>
              <p className="text-lg text-[#334155] mb-8 leading-relaxed text-halo">{t('new_landing.metodologia.ecosistema_desc')}</p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3 text-[#0f172a] text-halo">
                  <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                  {t('new_landing.metodologia.check_1')}
                </li>
                <li className="flex items-center gap-3 text-[#0f172a] text-halo">
                  <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                  {t('new_landing.metodologia.check_2')}
                </li>
                <li className="flex items-center gap-3 text-[#0f172a] text-halo">
                  <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                  {t('new_landing.metodologia.check_3')}
                </li>
              </ul>
              <button className="px-8 py-4 rounded-xl font-bold primary-gradient border border-[rgba(200,200,200,0.5)] hover:brightness-110 transition-all flex items-center gap-2">
                <span className="material-symbols-outlined">analytics</span>
                {t('new_landing.metodologia.btn_evaluar')}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Platform & Ecosystem */}
      <section className="py-32 bg-transparent overflow-hidden border-b border-[rgba(200,200,200,0.5)]">
        <div className="max-w-screen-2xl mx-auto px-8">
          <div className="glass-card rounded-[40px] p-12 lg:p-24 relative overflow-hidden shadow-sm">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent"></div>
            <div className="grid lg:grid-cols-2 gap-20 items-center relative z-10">
              <div>
                <h2 className="text-4xl font-headline font-extrabold mb-8">{t('new_landing.plataforma.title')}</h2>
                <p className="text-[#334155] mb-12 text-lg leading-relaxed">
                  {t('new_landing.plataforma.desc')}
                </p>
                <div className="flex flex-col gap-8">
                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 rounded-full bg-white/80 border border-[rgba(200,200,200,0.5)] flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-primary">groups</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-xl mb-2">{t('new_landing.plataforma.equipo_title')}</h4>
                      <p className="text-[#334155]">{t('new_landing.plataforma.equipo_desc')}</p>
                    </div>
                  </div>
                  <img alt="SleepZzone Medical Team" className="rounded-2xl w-full h-48 object-cover border border-outline-variant/10 shadow-xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBX08QsDeYTq076BlVPCCeplyiP5FiyQnDQEoI14ZMgUG1s6Hn9dcS6BU-6gx2RqOeWIDPiI90iT-XxVbGpoHqJtA976z5HtLwatgy6TvO5rZoTHcs3th0rdqRaN8qovgPpVSP1wtrdvEMVix_U0nnAT9mgZ9r4GUag4dN6uVJJ9BtaPTuSJZ-KKhIpny_2L9Z0nWgAw60mZgKm5m7zk4UF6iyfgHgkC5xrG1Wy8zsr3ZLSp3E5ttKsRSUi0pOT_Kr2UoK-l3Kwf3WM" />
                </div>
              </div>
              <div className="relative">
                <div className="relative z-10 p-4 glass-card rounded-3xl shadow-sm">
                  <img alt="SleepZzone Platform Mockup" className="rounded-2xl" src="/camalogo.png" />
                </div>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-tertiary/20 blur-[60px] rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-transparent relative overflow-hidden">
        <div className="absolute inset-0 primary-gradient opacity-5"></div>
        <div className="max-w-screen-2xl mx-auto px-8 text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-headline font-extrabold mb-10 leading-tight text-halo" dangerouslySetInnerHTML={{ __html: t('new_landing.final_cta.title').replace('economía del sueño?', '<br/><span class="text-primary">economía del sueño?</span>').replace('sleep economy?', '<br/><span class="text-primary">sleep economy?</span>') }}></h2>
          <div className="flex flex-wrap justify-center gap-6">
            <button className="px-10 py-5 rounded-xl font-bold primary-gradient text-lg shadow-2xl shadow-primary/30 transform hover:scale-105 transition-all">
              {t('new_landing.final_cta.btn_demo')}
            </button>
            <button className="px-10 py-5 rounded-xl font-bold tertiary-gradient border border-[rgba(200,200,200,0.5)] text-lg hover:brightness-110 transition-all">
              {t('new_landing.final_cta.btn_evaluar')}
            </button>
            <button className="px-10 py-5 rounded-xl font-bold tertiary-gradient border border-[rgba(200,200,200,0.5)] text-lg hover:brightness-110 transition-all">
              {t('new_landing.final_cta.btn_registrar')}
            </button>
          </div>
          <p className="mt-12 text-[#334155] text-sm font-medium uppercase tracking-[0.2em] text-halo">{t('new_landing.final_cta.subtitle')}</p>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

