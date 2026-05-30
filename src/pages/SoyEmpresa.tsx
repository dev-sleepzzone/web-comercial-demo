import { useState, useEffect, useRef } from "react";
import { auth, loginWithGoogle, logout } from "../firebase";
import { onAuthStateChanged, User } from "firebase/auth";
import { Link } from "react-router-dom";
import { Footer } from "../components/Footer";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "../i18n/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

export default function SoyEmpresa() {
  const [user, setUser] = useState<User | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const roiVideoRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    videoRef.current?.play().catch(err => console.log('Esperando interacción: ', err));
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

      // 3. ROI Video Animation
      if (roiVideoRef.current) {
        gsap.fromTo(roiVideoRef.current,
          { opacity: 0, scale: 0.95 },
          {
            opacity: 1,
            scale: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: roiVideoRef.current,
              start: "top 85%",
            }
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-transparent text-on-background font-body selection:bg-primary/30 selection:text-primary">
      <main className="pt-0">
        {/* Hero Section */}
        <section ref={heroRef} className="relative min-h-[100svh] flex flex-col items-center justify-center px-8 overflow-hidden pt-24">
          {/* Liquid Glass Overlay */}
          <div className="absolute inset-0 z-0 w-full h-full overflow-hidden">
          </div>

          {/* Content */}
          <div ref={textContainerRef} className="relative z-10 max-w-5xl text-center space-y-8 mt-12">
            <div className="hero-reveal inline-flex items-center px-4 py-1.5 rounded-full glass-card text-primary shadow-sm">
              <span className="font-label text-[0.6875rem] uppercase tracking-[0.2em] font-bold">{t('empresa.hero.badge')}</span>
            </div>
            
            <h1 className="hero-reveal text-5xl md:text-7xl lg:text-8xl font-headline font-extrabold tracking-tighter leading-[0.9] titanium-text-gradient drop-shadow-2xl">
              {t('empresa.hero.title1')} <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-teal-300 to-primary-container drop-shadow-[0_0_30px_rgba(192,193,255,0.3)]">{t('empresa.hero.title2')}</span>
            </h1>
            
            <p className="hero-reveal max-w-2xl mx-auto text-[#334155] text-lg md:text-xl font-light leading-relaxed drop-shadow-sm text-halo">
              {t('empresa.hero.subtitle')}
            </p>
            
            <div className="hero-reveal flex flex-col sm:flex-row gap-6 justify-center pt-8">
              {/* High-Value Primary Button */}
              <button className="relative group px-8 py-4 rounded-xl font-bold text-lg overflow-hidden transition-all duration-300 active:scale-95 primary-gradient border border-[rgba(200,200,200,0.5)] hover:brightness-110">
                <span className="relative z-10 text-primary transition-colors duration-300">{t('empresa.hero.btn1')}</span>
              </button>
              
              {/* High-Value Secondary Button */}
              <button className="relative group px-8 py-4 rounded-xl font-bold text-lg overflow-hidden transition-all duration-300 active:scale-95 glass-card hover:bg-white/80">
                <span className="relative z-10 text-[#0f172a] group-hover:text-primary transition-colors duration-300">{t('empresa.hero.btn2')}</span>
              </button>
            </div>
          </div>
        </section>
        {/* Ecosistema Medical Wellness */}
        <section className="py-32 px-8 max-w-[1440px] mx-auto bg-transparent border-y border-[rgba(200,200,200,0.5)]">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
              <div className="space-y-4">
                <span className="font-label text-[0.6875rem] uppercase tracking-widest text-primary font-bold">Ecosistema <img alt="SleepZzone" className="inline-block h-5 w-auto mb-1 ml-1 mix-blend-screen" src="/logofinal.svg" /></span>
                <h2 className="text-4xl md:text-5xl font-headline premium-dark-text leading-tight" dangerouslySetInnerHTML={{ __html: t('new_soy_empresa.ecosistema_title').replace('IA + Big Data Biométrico', '<br />IA + Big Data Biométrico').replace('AI + Biometric Big Data', '<br />AI + Biometric Big Data') }}></h2>
                <p className="text-[#334155] text-lg text-halo">{t('new_soy_empresa.ecosistema_desc')}</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-8">
                <div className="space-y-4 p-6 rounded-xl glass-card border-l-2 border-primary shadow-sm">
                  <span className="material-symbols-outlined text-primary text-3xl" data-icon="neurology">neurology</span>
                  <h4 className="font-bold text-[#0f172a]">{t('new_soy_empresa.algoritmos_title')}</h4>
                  <p className="text-sm text-[#334155]">{t('new_soy_empresa.algoritmos_desc')}</p>
                </div>
                <div className="space-y-4 p-6 rounded-xl glass-card border-l-2 border-tertiary shadow-sm">
                  <span className="material-symbols-outlined text-tertiary text-3xl" data-icon="data_exploration">data_exploration</span>
                  <h4 className="font-bold text-[#0f172a]">{t('new_soy_empresa.analisis_title')}</h4>
                  <p className="text-sm text-[#334155]">{t('new_soy_empresa.analisis_desc')}</p>
                </div>
              </div>
            </div>
            <div className="relative aspect-square">
              <div className="absolute inset-0 bg-primary/10 rounded-full blur-[100px]"></div>
              <div className="relative h-full w-full glass-card rounded-3xl p-8 overflow-hidden border border-white/5">
                <div className="flex justify-between items-center mb-12">
                  <h3 className="font-label text-xs uppercase tracking-widest text-[#334155]">Biological Engine Status</h3>
                  <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                </div>
                <div className="space-y-8">
                  <div className="h-32 w-full flex items-end gap-1">
                    <div className="w-full bg-primary/20 h-1/2 rounded-t-sm"></div>
                    <div className="w-full bg-primary/40 h-2/3 rounded-t-sm"></div>
                    <div className="w-full bg-primary/60 h-4/5 rounded-t-sm"></div>
                    <div className="w-full bg-primary h-full rounded-t-sm"></div>
                    <div className="w-full bg-primary/70 h-3/4 rounded-t-sm"></div>
                    <div className="w-full bg-primary/30 h-1/2 rounded-t-sm"></div>
                    <div className="w-full bg-primary/50 h-2/3 rounded-t-sm"></div>
                    <div className="w-full bg-primary/90 h-5/6 rounded-t-sm"></div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="glass-card p-4 rounded-lg shadow-sm">
                      <div className="text-[0.6rem] uppercase text-[#334155] mb-1">REM Phase</div>
                      <div className="text-xl font-headline font-bold text-[#0f172a]">92.4%</div>
                    </div>
                    <div className="glass-card p-4 rounded-lg shadow-sm">
                      <div className="text-[0.6rem] uppercase text-[#334155] mb-1">Recovery</div>
                      <div className="text-xl font-headline font-bold text-[#0f172a]">Optimal</div>
                    </div>
                    <div className="glass-card p-4 rounded-lg shadow-sm">
                      <div className="text-[0.6rem] uppercase text-[#334155] mb-1">Alertness</div>
                      <div className="text-xl font-headline font-bold text-[#0f172a]">+18%</div>
                    </div>
                  </div>
                </div>
                <img alt="Digital dashboard UI" className="absolute bottom-0 right-0 w-64 opacity-20 pointer-events-none" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBW0kWJTyGEWHRrHbj17KxCIbzHC1oFC9beoYHMncvdvy3TFbaqiV6xypl13KGAjvOBIMhRfmUOUVWrgeoy75WLpT2_4ElAKGxLuA9kk-DUETwnFDu7_bXgsq_5Xi6dI87MACHhp-f9dq-r-4DT5N2zaWkz1PoZHy7liuSKpaeKWMldeCBZYl-J1lNh8HK5Mz1l4DWDBTvIP75lVqsYhmxKHRgaRisrOZXzeudwvsIXZgRehH-w9YkrtVmkI3bWk6jOzMRQfKJepzls" />
              </div>
            </div>
          </div>
        </section>
        {/* ROI & Performance Stats */}
        <section className="py-32 px-8 max-w-[1440px] mx-auto overflow-hidden">
          <div className="grid md:grid-cols-3 gap-4 rounded-3xl overflow-hidden">
            <div className="glass-card p-12 space-y-6 rounded-3xl">
              <h3 className="text-6xl font-headline premium-dark-text-percent leading-none">{t('new_soy_empresa.stats_acc').split(' ')[0]}</h3>
              <p className="font-label text-xs uppercase tracking-widest text-primary font-bold">{t('new_soy_empresa.stats_acc').substring(t('new_soy_empresa.stats_acc').indexOf(' ') + 1)}</p>
              <p className="text-[#334155] text-sm">{t('new_soy_empresa.stats_acc_desc')}</p>
            </div>
            <div className="glass-card p-12 space-y-6 rounded-3xl">
              <h3 className="text-6xl font-headline premium-dark-text-percent leading-none">{t('new_soy_empresa.stats_prod').split(' ')[0]}</h3>
              <p className="font-label text-xs uppercase tracking-widest text-primary font-bold">{t('new_soy_empresa.stats_prod').substring(t('new_soy_empresa.stats_prod').indexOf(' ') + 1)}</p>
              <p className="text-[#334155] text-sm">{t('new_soy_empresa.stats_prod_desc')}</p>
            </div>
            <div className="glass-card p-12 space-y-6 rounded-3xl">
              <h3 className="text-6xl font-headline premium-dark-text-percent leading-none">{t('new_soy_empresa.stats_roi').split(' ')[0]}</h3>
              <p className="font-label text-xs uppercase tracking-widest text-primary font-bold">{t('new_soy_empresa.stats_roi').substring(t('new_soy_empresa.stats_roi').indexOf(' ') + 1)}</p>
              <p className="text-[#334155] text-sm">{t('new_soy_empresa.stats_roi_desc')}</p>
            </div>
          </div>
        </section>
        {/* Dashboard Intelligence ROI Section */}
        <section className="py-32 px-8 max-w-[1440px] mx-auto bg-transparent relative rounded-[3rem] overflow-hidden border border-[rgba(200,200,200,0.5)] shadow-sm">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-40 bg-gradient-to-l from-primary/10 to-transparent"></div>
          <div className="grid lg:grid-cols-2 gap-12 relative z-10 items-center">
            <div className="space-y-8 flex flex-col justify-center">
              <span className="font-label text-[0.6875rem] uppercase tracking-widest text-tertiary font-bold text-halo">{t('new_soy_empresa.dashboard_title')}</span>
              <h2 className="text-4xl font-headline premium-dark-text leading-tight">{t('new_soy_empresa.dashboard_subtitle')}</h2>
              <p className="text-[#334155] leading-relaxed text-halo">{t('new_soy_empresa.dashboard_desc')}</p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-[#0f172a] text-halo">
                  <span className="material-symbols-outlined text-primary" data-icon="check_circle">check_circle</span>
                  <span>{t('new_soy_empresa.check_1')}</span>
                </li>
                <li className="flex items-center gap-3 text-[#0f172a] text-halo">
                  <span className="material-symbols-outlined text-primary" data-icon="check_circle">check_circle</span>
                  <span>{t('new_soy_empresa.check_2')}</span>
                </li>
                <li className="flex items-center gap-3 text-[#0f172a] text-halo">
                  <span className="material-symbols-outlined text-primary" data-icon="check_circle">check_circle</span>
                  <span>{t('new_soy_empresa.check_3')}</span>
                </li>
              </ul>
            </div>
            <div>
              <div className="glass-card rounded-[2rem] p-4 shadow-2xl relative max-w-md mx-auto">
                <div className="glass-card rounded-[1.5rem] p-6 space-y-6">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-primary-container/20 flex items-center justify-center">
                        <span className="material-symbols-outlined text-primary" data-icon="monitoring">monitoring</span>
                      </div>
                      <div>
                        <div className="text-[#0f172a] font-bold text-sm">Performance Overview</div>
                        <div className="text-[0.6rem] text-[#334155] uppercase">Quarterly Analytics</div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <span className="h-2 w-8 rounded-full bg-primary/20"></span>
                      <span className="h-2 w-8 rounded-full bg-primary"></span>
                    </div>
                  </div>
                  <div ref={roiVideoRef} className="relative w-full rounded-xl overflow-hidden border border-white/10 backdrop-blur-sm bg-black/20 flex items-center justify-center p-4">
                    <video 
                      ref={videoRef}
                      src="https://res.cloudinary.com/dcqnvcqxm/video/upload/v1777197531/videografico_1_pbjyoo.mp4" 
                      autoPlay 
                      muted 
                      loop 
                      playsInline
                      controls={false}
                      preload="auto"
                      onCanPlay={(e) => { e.currentTarget.muted = true; }} 
                      className="w-full max-h-[280px] object-contain rounded-lg"
                    >
                      Tu navegador no soporta vídeos.
                    </video>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Imán de Talento (Bento Grid) */}
        <section className="py-32 px-8 max-w-[1440px] mx-auto">
          <div className="mb-16 space-y-4">
            <span className="font-label text-[0.6875rem] uppercase tracking-widest text-primary font-bold text-halo">Employer Branding</span>
            <h2 className="text-4xl md:text-5xl font-headline premium-dark-text">{t('new_soy_empresa.iman_title')}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 h-auto md:h-[600px]">
            <div className="md:col-span-2 md:row-span-2 glass-card rounded-3xl p-10 flex flex-col justify-between relative overflow-hidden group shadow-sm">
              <img alt="Professionals in office" className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqPVaUCc5U4AD9Zgxc-NhodhznXEqIIwOaMn2mDOibXGEESwahS_rW--jr8OOC09MwuDmcBJG-kIWaF2F_eZhC_7vud2JsXTs2Oe9KFwooyNBnVV3LguEy5yySoLrVrEmuAZQOdGbsc5Z6su-uUKtDaKZcoRP8wUD98WL9ELpJlC99J9q7GTHU_7AIi_6tFMy9QGhjhVmwx_UUs79JCh1mX29OIEqccqo9mZK8Gxqr3awMZI_6hOULamCB9l-K7CT3BDpctU4REkem" />
              <div className="relative z-10 space-y-4">
                <h3 className="text-3xl font-headline premium-dark-text">{t('new_soy_empresa.cultura_title')}</h3>
                <p className="text-[#334155] max-w-sm">{t('new_soy_empresa.cultura_desc')}</p>
              </div>
              <div className="relative z-10">
                <span className="px-4 py-2 glass-card rounded-full text-xs text-[#0f172a] uppercase tracking-widest font-bold">{t('new_soy_empresa.propuesta_title')}</span>
              </div>
            </div>
            <div className="md:col-span-2 glass-card rounded-3xl p-8 flex items-center justify-between shadow-sm">
              <div className="space-y-2">
                <h4 className="text-xl premium-dark-text">{t('new_soy_empresa.retencion_title')}</h4>
                <p className="text-sm text-[#334155]">{t('new_soy_empresa.retencion_desc')}</p>
              </div>
              <span className="material-symbols-outlined text-primary text-5xl opacity-50" data-icon="favorite_border">favorite_border</span>
            </div>
            <div className="md:col-span-1 glass-card rounded-3xl p-8 flex flex-col justify-end">
              <span className="text-primary text-4xl font-headline font-black leading-none mb-4">{t('new_soy_empresa.lealtad').split(' ')[0]}</span>
              <p className="text-[#334155] text-xs font-bold uppercase tracking-tight">{t('new_soy_empresa.lealtad').substring(t('new_soy_empresa.lealtad').indexOf(' ') + 1)}</p>
            </div>
            <div className="md:col-span-1 glass-card rounded-3xl p-8 flex flex-col justify-end shadow-sm">
              <span className="material-symbols-outlined text-primary mb-4" data-icon="star">star</span>
              <p className="text-[#334155] text-xs font-bold uppercase tracking-tight">Best Place to Work Cert.</p>
            </div>
          </div>
        </section>
        {/* Final CTA */}
        <section className="py-32 px-8 text-center max-w-4xl mx-auto">
          <div className="glass-card p-12 lg:p-20 rounded-[3rem] shadow-xl border border-[rgba(255,255,255,0.6)]">
            <h2 className="text-4xl md:text-5xl font-headline premium-dark-text mb-8">{t('new_soy_empresa.cta_title')}</h2>
            <p className="text-[#334155] text-xl mb-12 text-halo">{t('new_soy_empresa.cta_subtitle')} <img alt="SleepZzone" className="inline-block h-8 w-auto mb-1 ml-1 mix-blend-screen" src="/logofinal.svg" /></p>
            <div className="p-1 rounded-2xl bg-gradient-to-r from-primary via-tertiary to-primary-container inline-block">
              <button className="px-12 py-5 primary-gradient rounded-xl font-bold text-lg hover:brightness-110 transition-all border border-[rgba(200,200,200,0.5)]">{t('new_soy_empresa.btn_sesion')}</button>
            </div>
          </div>
        </section>
      </main>
      {/* Footer Shell */}
      <Footer />
    </div>
  );
}
