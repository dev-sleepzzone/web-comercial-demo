import React, { useState, useEffect, useRef } from "react";
import { auth, loginWithGoogle, logout } from "../firebase";
import { onAuthStateChanged, User } from "firebase/auth";
import { Link } from "react-router-dom";
import { Footer } from "../components/Footer";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "../i18n/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

export default function Conocenos() {
  const [user, setUser] = useState<User | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    videoRef.current?.play().catch(err => console.log('Esperando interacción: ', err));
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // GSAP Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top 80%",
        }
      });

      // 1. Reveal background / container
      tl.fromTo(videoContainerRef.current, 
        { opacity: 0, scale: 0.95, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 1.2, ease: "power3.out" }
      )
      // 2. Video scale up and fade in
      .fromTo(videoRef.current,
        { scale: 0.95, opacity: 0, filter: "blur(10px)" },
        { scale: 1, opacity: 1, filter: "blur(0px)", duration: 1.5, ease: "power2.out" },
        "-=0.8"
      )
      // 3. Texts cascade in
      .fromTo(".hero-text-element",
        { opacity: 0, x: -30, filter: "blur(8px)" },
        { opacity: 1, x: 0, filter: "blur(0px)", duration: 1, stagger: 0.2, ease: "power3.out" },
        "-=1.2"
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!videoContainerRef.current) return;
    const rect = videoContainerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -5; // Subtle tilt
    const rotateY = ((x - centerX) / centerX) * 5;
    
    gsap.to(videoContainerRef.current, {
      rotateX,
      rotateY,
      duration: 0.5,
      ease: "power2.out",
      transformPerspective: 1000,
    });
  };

  const handleMouseLeave = () => {
    if (!videoContainerRef.current) return;
    gsap.to(videoContainerRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.7,
      ease: "power2.out",
    });
  };

  return (
    <div className="overflow-x-hidden bg-transparent text-[#e1e2eb]">
      <main className="pt-32">
        {/* Hero: The Narrative */}
        <section ref={heroRef} className="px-8 pb-24 max-w-[1440px] mx-auto grid md:grid-cols-2 gap-12 items-center min-h-[80vh]">
          <div className="order-2 md:order-1 flex flex-col justify-center">
            <div className="hero-text-element opacity-0 translate-y-8">
              <span className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 text-primary rounded-full font-label text-[0.6875rem] uppercase tracking-[0.3em] mb-8 backdrop-blur-md">
                {t('conocenos.hero.badge')}
              </span>
            </div>
            <h1 className="hero-text-element opacity-0 translate-y-8 font-headline text-5xl md:text-7xl font-extrabold tracking-tighter mb-8 leading-[1.1] titanium-text-gradient drop-shadow-sm" style={{ letterSpacing: '-0.02em' }}>
              {t('conocenos.hero.title1')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-teal-400 drop-shadow-[0_0_30px_rgba(192,193,255,0.4)]">{t('conocenos.hero.title2')}</span>
            </h1>
            <p className="hero-text-element opacity-0 translate-y-8 font-body text-xl text-[#334155] leading-relaxed max-w-xl font-light text-halo">
              {t('conocenos.hero.subtitle')}
            </p>
          </div>
          <div className="relative group order-1 md:order-2 flex justify-center perspective-1000 w-full mb-12 md:mb-0">
            <div 
              ref={videoContainerRef}
              className="relative w-full max-w-lg aspect-square rounded-[2.5rem] p-[1px] overflow-hidden"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Border Gradient & Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/50 via-white/5 to-teal-400/50 rounded-[2.5rem] opacity-70 group-hover:opacity-100 transition-opacity duration-700"></div>
              
              {/* Parallax Shadow */}
              <div className="absolute -inset-10 bg-primary/20 blur-[80px] rounded-full opacity-0 group-hover:opacity-60 transition-opacity duration-1000 -z-10"></div>

              {/* Liquid Glass Inner Container */}
              <div className="relative w-full h-full rounded-[2.5rem] glass-card overflow-hidden shadow-[inset_0_0_0_1px_rgba(200,200,200,0.5)] flex items-center justify-center">
                <video 
                  ref={videoRef}
                  autoPlay 
                  muted 
                  loop 
                  playsInline 
                  controls={false}
                  preload="auto"
                  onCanPlay={(e) => { e.currentTarget.muted = true; }}
                  className="w-[120%] h-[120%] object-cover scale-95 opacity-0"
                >
                  <source src="https://res.cloudinary.com/dcqnvcqxm/video/upload/v1777197531/robot_1_ifz6pw.mp4" type="video/mp4" />
                  Tu navegador no soporta vídeos.
                </video>
                
                {/* Subtle overlay gradient for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent"></div>
              </div>
            </div>
          </div>
        </section>
        {/* Mission & Vision Bento Grid */}
        <section className="px-8 py-24 bg-transparent">
          <div className="max-w-[1440px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              {/* Mission Card */}
              <div className="md:col-span-7 glass-card p-12 rounded-[2rem] relative overflow-hidden group">
                <div className="relative z-10">
                  <span className="material-symbols-outlined text-primary text-4xl mb-6">biotech</span>
                  <h3 className="font-headline text-3xl premium-dark-text mb-6">{t('conocenos.mission.title')}</h3>
                  <p className="font-body text-lg text-[#334155] leading-relaxed">
                    {t('conocenos.mission.desc')}
                  </p>
                </div>
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                  <span className="material-symbols-outlined text-[10rem]">science</span>
                </div>
              </div>
              {/* Innovation Card */}
              <div className="md:col-span-5 glass-card p-12 rounded-[2rem] flex flex-col justify-end">
                <h3 className="font-headline text-2xl premium-dark-text mb-4">{t('new_conocenos.innovacion_title')}</h3>
                <p className="font-body text-[#334155]">
                  {t('new_conocenos.innovacion_desc')}
                </p>
              </div>
              {/* Rigor Card */}
              <div className="md:col-span-5 glass-card p-12 rounded-[2rem]">
                <h3 className="font-headline text-2xl premium-dark-text mb-4">{t('new_conocenos.rigor_title')}</h3>
                <p className="font-body text-[#334155]">
                  {t('new_conocenos.rigor_desc')}
                </p>
              </div>
              {/* Values Card */}
              <div className="md:col-span-7 glass-card p-12 rounded-[2rem] flex items-center gap-12">
                <div className="flex-1">
                  <h3 className="font-headline text-3xl premium-dark-text mb-4">{t('new_conocenos.valores_title')}</h3>
                  <ul className="space-y-4">
                    <li className="flex items-center gap-3 font-body text-[#334155]">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> {t('new_conocenos.val_1')}
                    </li>
                    <li className="flex items-center gap-3 font-body text-[#334155]">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> {t('new_conocenos.val_2')}
                    </li>
                    <li className="flex items-center gap-3 font-body text-[#334155]">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> {t('new_conocenos.val_3')}
                    </li>
                  </ul>
                </div>
                <div className="hidden lg:block w-1/3">
                  <img alt="Digital Values" className="rounded-xl grayscale opacity-50" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAu9K967kSFK3GyxDdezo8DJiOMGbKkM2dpjwTu4poLydm9jwHD1jK_Wyk6u6EypuVSqxfqGMs2XCStjNM4pgNnIHOQDlmRM_BoDS9o63MccT1wicwSGozH8gLdbcV3wt35FLQmAkn7wUiV3r0xRqFMfGsguacX1VQplGdEJvOKBkA4qfR1SSwSLX_ire0QrU6HVDRnTGIRyNqgLCVY-fSlf4621K64mMXZLclS1FoByEd0LoEG1TS9ZeKfcQlA4dMpiwiYguUEH_Nq" />
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Leadership Section */}
        {/* High-Tech Abstract Section */}
        <section className="relative h-[614px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img alt="Global Network" className="w-full h-full object-cover opacity-30" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSShssgVPyKW-cZ7jishDw8EvZ0RI__wgg5uJ1RDN2rf5t6YftaIIBQra9XiKz9DcmV4oTSSh6zW2e15uPF_QJ2x3Qo4kHuWCQ4hnnYliJruk3b3FY6Gp7jO6VcIC-qGInhcBgYQ2rtaXq2QGuHZxuQPEcQ8SzdIebTYnhG6DvFnWnHxHYJdzKaNA6tddwGpRhSF6xGxK2JCy-vk1btXEI5tlRUooptniSHul2IqLPRlBE7EFPU0KWfh6O1mbQsnFWXUn8lNXF-3M0" />
            <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background"></div>
          </div>
          <div className="relative z-10 text-center max-w-3xl px-8">
            <h2 className="font-headline text-4xl font-bold mb-8 italic titanium-text-gradient">{t('new_conocenos.quote')}</h2>
            <div className="h-px w-24 bg-primary mx-auto mb-8"></div>
            <p className="font-label text-[0.6875rem] uppercase tracking-[0.2em] text-[#334155]"><img alt="SomnoLab" className="inline-block h-5 w-auto align-middle mb-0.5 opacity-80 mix-blend-screen" src="/logofinal.svg" /> {t('new_conocenos.manifesto')}</p>
          </div>
        </section>
      </main>
      {/* Footer */}
      <Footer />
    </div>
  );
}
