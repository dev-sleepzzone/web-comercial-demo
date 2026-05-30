import { useState, useEffect, useRef } from "react";
import { auth, loginWithGoogle, logout } from "../firebase";
import { onAuthStateChanged, User } from "firebase/auth";
import { Link } from "react-router-dom";
import { Footer } from "../components/Footer";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "../i18n/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

export default function SoyEmpleado() {
  const [user, setUser] = useState<User | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // GSAP Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Initial Reveal Animation
      const tl = gsap.timeline();
      
      tl.fromTo(".hero-reveal", 
        { y: 30, opacity: 0, filter: "blur(10px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.2, stagger: 0.15, ease: "power3.out", delay: 0.2 }
      );

      // 2. Scroll Choreography (Parallax & Blur)
      if (heroRef.current && videoRef.current) {
        gsap.to(videoRef.current, {
          yPercent: 20, // Parallax effect
          filter: "blur(8px)", // Increase blur on scroll
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          }
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-transparent text-[#e1e2eb] font-body selection:bg-primary/30">
      <main className="pt-0">
        {/* Hero Section */}
        <section ref={heroRef} className="relative min-h-[100svh] flex items-center px-8 overflow-hidden pt-24">
          {/* Liquid Glass Overlay */}
          <div className="absolute inset-0 z-0 w-full h-full overflow-hidden">
          </div>

          <div className="relative z-10 max-w-[1440px] mx-auto w-full grid md:grid-cols-2 gap-12 items-center mt-12">
            <div className="space-y-8">
              <div className="hero-reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-primary shadow-sm">
                <span className="material-symbols-outlined text-primary text-[1rem]">verified_user</span>
                <span className="font-label text-[0.6875rem] uppercase tracking-widest text-primary font-semibold">{t('empleado.hero.badge')}</span>
              </div>
              
              <h1 className="hero-reveal font-headline text-5xl md:text-7xl font-extrabold tracking-tight titanium-text-gradient leading-[1.1] drop-shadow-sm">
                {t('empleado.hero.title1')} <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-teal-300 to-primary-container drop-shadow-[0_0_30px_rgba(192,193,255,0.3)]">{t('empleado.hero.title2')}</span>
              </h1>
              
              <p className="hero-reveal text-[#334155] text-lg max-w-lg leading-relaxed drop-shadow-sm text-halo">
                {t('empleado.hero.subtitle')}
              </p>
              
              <div className="hero-reveal flex flex-wrap gap-6">
                {/* High-Value Primary Button */}
                <button className="relative group px-8 py-4 rounded-xl font-bold text-lg overflow-hidden transition-all duration-300 active:scale-95 primary-gradient border border-[rgba(200,200,200,0.5)] hover:brightness-110">
                  <span className="relative z-10 text-primary transition-colors duration-300">{t('empleado.hero.btn1')}</span>
                </button>
                
                {/* High-Value Secondary Button */}
                <button className="relative group px-8 py-4 rounded-xl font-bold text-lg overflow-hidden transition-all duration-300 active:scale-95 glass-card hover:bg-white/80">
                  <span className="relative z-10 text-[#0f172a] group-hover:text-primary transition-colors duration-300">{t('empleado.hero.btn2')}</span>
                </button>
              </div>
            </div>
            
            {/* Acceso Inmediato Card */}
            <div className="hero-reveal relative">
              <div className="glass-card p-8 rounded-[2rem] shadow-sm relative z-10 overflow-hidden group">
                {/* Subtle internal glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-teal-400/10 opacity-50 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-12">
                    <div className="space-y-2">
                      <h3 className="font-headline text-2xl font-bold titanium-text-gradient">{t('new_soy_empleado.acceso_title')}</h3>
                      <p className="text-primary text-sm font-label uppercase tracking-wider">{t('new_soy_empleado.protocolo')}</p>
                    </div>
                    <div className="bg-primary/20 p-3 rounded-full border border-primary/30 shadow-[0_0_15px_rgba(192,193,255,0.2)]">
                      <span className="material-symbols-outlined text-primary">timer</span>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="flex items-end justify-between border-b border-white/10 pb-4">
                      <div>
                        <p className="text-[#334155] text-xs uppercase tracking-tighter">{t('new_soy_empleado.tiempo_est').split(' ')[0]} {t('new_soy_empleado.tiempo_est').split(' ')[1]}</p>
                        <p className="text-4xl font-headline font-extrabold titanium-text-gradient drop-shadow-sm">{t('new_soy_empleado.tiempo_est').split(' ')[2].replace('min', '')}<span className="text-lg font-medium ml-1 text-[#334155]">min</span></p>
                      </div>
                      <div className="text-right">
                        <p className="text-[#334155] text-xs uppercase tracking-tighter">{t('new_soy_empleado.precision').split(' ')[0]} {t('new_soy_empleado.precision').split(' ')[1]}</p>
                        <p className="text-xl font-headline font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-teal-300">{t('new_soy_empleado.precision').split(' ')[2]}</p>
                      </div>
                    </div>
                    <div className="glass-card p-4 rounded-xl">
                      <p className="text-sm italic text-[#334155]">{t('new_soy_empleado.quote')}</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Decorative back elements */}
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/20 blur-[80px] rounded-full -z-10"></div>
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-teal-400/10 blur-[60px] rounded-full -z-10"></div>
            </div>
          </div>
        </section>
        {/* Features Bento Grid */}
        <section className="py-24 px-8 max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Inteligencia 24/7 */}
            <div className="md:col-span-8 glass-card p-10 rounded-xl overflow-hidden relative group shadow-sm">
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-tertiary/20 rounded-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-tertiary">psychology</span>
                    </div>
                    <h3 className="font-headline text-3xl font-bold">{t('new_soy_empleado.inteligencia_title')}</h3>
                  </div>
                  <p className="text-[#334155] text-lg max-w-md" dangerouslySetInnerHTML={{ __html: t('new_soy_empleado.inteligencia_desc').replace('Dr. AI:', 'Dr. <img alt="SleepZzone" class="inline-block h-8 w-auto align-middle mix-blend-screen" src="/logofinal.svg" /> AI:') }}></p>
                </div>
                <div className="mt-12 flex gap-4">
                  <div className="glass-card px-4 py-3 rounded-lg flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                    <span className="text-sm font-label uppercase tracking-widest text-[#0f172a]">{t('new_soy_empleado.check_1')}</span>
                  </div>
                  <div className="glass-card px-4 py-3 rounded-lg flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                    <span className="text-sm font-label uppercase tracking-widest text-[#0f172a]">{t('new_soy_empleado.check_2')}</span>
                  </div>
                </div>
              </div>
              <img alt="Minimalist futuristic dashboard interface showing brain scan data visualizations with glowing blue data points and graphs" className="absolute right-0 bottom-0 w-1/2 h-full object-cover opacity-20 grayscale group-hover:grayscale-0 transition-all duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBr73C8soU23kDkIaoW5IG9C314tU_m-zEZQNujyIt_WxBRnBgQSfKnEMIrojaKfUYvr-brkCeNQ0fzdI1uyKBOTWJrBRQyJN7S-dFLgOBt5mWmykeBqojnJj-COYaqqhxJQY5YCNbWSpo_cEasIX8FBoBhc6wNr1Wt9awFN7L4P33M5kAFKVacMwxOX0S1KVZkd0TI_RklpgyX7s2VKaaNcJn3J86psHFyIGGZwUO1TVR2J8m8Wj0YnFj25WuyW0p6EBSUy_QrOgJz" />
            </div>
            {/* Red Médica Global */}
            <div className="md:col-span-4 glass-card p-10 rounded-xl flex flex-col justify-between shadow-sm">
              <div>
                <span className="material-symbols-outlined text-primary text-4xl mb-4">public</span>
                <h3 className="font-headline text-2xl font-bold mb-4">{t('new_soy_empleado.red_title')}</h3>
                <p className="text-[#334155] text-sm leading-relaxed">{t('new_soy_empleado.red_desc')}</p>
              </div>
              <div className="pt-8 flex items-center -space-x-3">
                <div className="w-10 h-10 rounded-full border-2 border-background bg-slate-400 overflow-hidden">
                  <img alt="Doctor portrait" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRT7rhzQeUkDAioUGTRXXt8BNzeMuJj-OIZd5Yiv9fGcBeuQK5czqtEUrPN6OgAn5edU46-xzYHgaRW33BjEoRLv7igsxff_i704fgG3spF_A5BIACo7u5YnmID8fiLfC89nSbAdZFDU9BciQLj5yq8asQBhXnvrdPJhKs2QS1iD5XETdadBcHLScB8vRpNHSu70WWNGbuw1_ToOf_birgWSE_O3ZPqrQ7s8NH37SPXdn91EP_hPqrGuU9NgabtpOIfP68t3FQjrKp" />
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-background bg-slate-500 overflow-hidden">
                  <img alt="Researcher portrait" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4hgyJcJ5hWxxGkWVAOjKNl0ijFY_NJrMMF_dD7VO3Sc_i8G09QLYY5b14KSRCflAabnvJuHTYJ75lHYZzG7EL6kT36VIyeO6c0XqZmzGanfIJM7sLur0w9Dl5dtT3qgtw2KVj2pa-xoFwD0NtGFhfEyb2G2xBmG1Lbt7xJ-6Pk4EwUxBQ9w2WvCFMwUPnp3tUyfsw4wJbZnI91tptndBroIbcBkHMllHGuGwgjHINxw4mxxwdd1Bp7--GMmQ-Pm6zetScdQYNWq7Y" />
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-background bg-slate-600 overflow-hidden">
                  <img alt="Specialist portrait" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLQhZklfQkXaBShgq2kJbUPTxb-zodLLh5osI7YH1KpC_Vg5dCe7Xh7TMN1BYjhviVnsbAqCa5af-KMhwQXrS4lw8tGaWyyKDxzaMx2O5yW4rZSW2vmB6eOmfLNZwFjH9FrnuEyPfkAtrurxIB7BrAyov47ibPAn-wqr0dzVjw2wcN1O0jvWNaViXnUlC9ZEfrJ3Ou4UZpJYE1CCp4BA10QRPWFCtM6pXFll1r-ISpdumXnoL6u8P4DV8-x9qSkb4oFJSC3B7uomak" />
                </div>
                <div className="ml-6 text-xs font-label uppercase tracking-widest text-primary">{t('new_soy_empleado.expertos')}</div>
              </div>
            </div>
            {/* Comunidad Recompensada */}
            <div className="md:col-span-5 glass-card p-10 rounded-xl relative overflow-hidden group shadow-sm">
              <div className="relative z-10">
                <h3 className="font-headline text-2xl font-bold mb-4">{t('new_soy_empleado.comunidad_title')}</h3>
                <p className="text-[#334155] text-sm mb-8">{t('new_soy_empleado.comunidad_desc')}</p>
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-bold text-tertiary">{t('new_soy_empleado.puntos').split(' ')[0]}</span>
                  <span className="font-label text-[0.6875rem] uppercase tracking-widest text-[#334155]">{t('new_soy_empleado.puntos').substring(t('new_soy_empleado.puntos').indexOf(' ') + 1)}</span>
                </div>
              </div>
              <div className="absolute -right-8 -bottom-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-[12rem] text-tertiary" style={{ fontVariationSettings: '"FILL" 1' }}>stars</span>
              </div>
            </div>
            {/* App Interface Showcase */}
            <div className="md:col-span-7 glass-card p-10 rounded-xl flex items-center justify-between overflow-hidden">
              <div className="max-w-[50%]">
                <h3 className="font-headline text-2xl font-bold mb-4">{t('new_soy_empleado.visualizacion_title')}</h3>
                <p className="text-[#334155] text-sm">{t('new_soy_empleado.visualizacion_desc')}</p>
                <button className="mt-6 text-primary font-label text-xs uppercase tracking-[0.2em] font-bold flex items-center gap-2 hover:gap-4 transition-all">{t('new_soy_empleado.btn_explorar')} <span className="material-symbols-outlined">arrow_forward</span></button>
              </div>
              <div className="relative translate-x-10 translate-y-10">
                <div className="w-48 h-80 glass-card rounded-[2rem] border-4 border-[rgba(200,200,200,0.5)] overflow-hidden shadow-2xl">
                  <div className="p-4 space-y-4">
                    <div className="h-2 w-12 bg-outline-variant/30 rounded-full mx-auto mb-6"></div>
                    <div className="h-20 w-full bg-primary/20 rounded-lg animate-pulse"></div>
                    <div className="h-4 w-full bg-white/50 rounded-md border border-[rgba(200,200,200,0.5)]"></div>
                    <div className="h-4 w-3/4 bg-white/50 rounded-md border border-[rgba(200,200,200,0.5)]"></div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="h-12 bg-tertiary/10 rounded-md"></div>
                      <div className="h-12 bg-primary/10 rounded-md"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* CTA Section */}
        <section className="py-24 px-8">
          <div className="max-w-[1000px] mx-auto text-center space-y-10 glass-card p-12 lg:p-20 rounded-[3rem] shadow-xl border border-[rgba(255,255,255,0.6)]">
            <h2 className="font-headline text-4xl md:text-5xl premium-dark-text">{t('new_soy_empleado.cta_title')}</h2>
            <p className="text-[#334155] text-xl max-w-2xl mx-auto text-halo" dangerouslySetInnerHTML={{ __html: t('new_soy_empleado.cta_subtitle').replace('SleepZzone', '<img alt="SleepZzone" class="inline-block h-8 w-auto align-middle mix-blend-screen" src="/logofinal.svg" />') }}></p>
            <div className="pt-6">
              <button className="primary-gradient font-headline font-bold px-12 py-5 rounded-xl text-lg shadow-xl shadow-primary/30 transition-all hover:scale-105 active:scale-95 border border-[rgba(200,200,200,0.5)] hover:brightness-110">{t('new_soy_empleado.btn_acceso')}</button>
            </div>
          </div>
        </section>
      </main>
      {/* Footer */}
      <Footer />
    </div>
  );
}
