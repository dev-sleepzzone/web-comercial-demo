import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PrivacyModal } from "./PrivacyModal";
import { TermsModal } from "./TermsModal";
import { useLanguage } from "../i18n/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scroll Reveal Animation
      gsap.fromTo(
        ".footer-col",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 90%",
          },
        }
      );

      // Logo Glow Pulsation
      gsap.to(".footer-logo", {
        filter: "drop-shadow(0px 0px 8px rgba(14,165,233,0.2))",
        repeat: -1,
        yoyo: true,
        duration: 3,
        ease: "sine.inOut",
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative z-10 w-[calc(100%-2rem)] mx-auto mb-4 rounded-[40px] overflow-hidden glass-card shadow-sm"
    >
      {/* Liquid Glass Background Gradient */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.4)_0%,_transparent_70%)]"></div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-8 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-20">
          
          {/* Brand Column */}
          <div className="footer-col md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
            <Link to="/" className="inline-block mb-6">
              <img
                alt="SleepZzone Logo"
                className="footer-logo h-8 sm:h-10 w-auto object-contain"
                src="/logofinal.svg"
              />
            </Link>
            <p className="text-[#334155] font-light text-sm tracking-wide leading-relaxed">
              {t('landing.hero.title1')} {t('landing.hero.title2')} <br />
              © 2026 SleepZzone
            </p>
          </div>

          {/* Offices Column */}
          <div className="footer-col md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="font-sans font-bold text-xs uppercase tracking-[0.2em] text-[#0f172a] mb-8">
              Nuestras Oficinas
            </h4>
            <ul className="space-y-6">
              <li className="group cursor-default">
                <div className="relative inline-block text-[#334155] font-medium text-sm transition-colors duration-300 group-hover:text-primary">
                  Madrid
                  <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-primary transition-all duration-500 ease-out group-hover:w-full group-hover:left-0"></span>
                </div>
                <p className="text-[#334155]/80 text-xs mt-1 font-light">C/ Orfila 7, 2º, 28010.</p>
              </li>
              <li className="group cursor-default">
                <div className="relative inline-block text-[#334155] font-medium text-sm transition-colors duration-300 group-hover:text-primary">
                  Alicante
                  <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-primary transition-all duration-500 ease-out group-hover:w-full group-hover:left-0"></span>
                </div>
                <p className="text-[#334155]/80 text-xs mt-1 font-light">Pza. Los Luceros, 17, 9º - 1.</p>
              </li>
              <li className="group cursor-default">
                <div className="relative inline-block text-[#334155] font-medium text-sm transition-colors duration-300 group-hover:text-primary">
                  Miami
                  <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-primary transition-all duration-500 ease-out group-hover:w-full group-hover:left-0"></span>
                </div>
                <p className="text-[#334155]/80 text-xs mt-1 font-light">2030 SW 64th Avenue, Florida 33155.</p>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="footer-col md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="font-sans font-bold text-xs uppercase tracking-[0.2em] text-[#0f172a] mb-8">
              {t('footer.contact')}
            </h4>
            <ul className="space-y-6">
              <li>
                <a
                  href="mailto:consultas@sleepzzone.com"
                  className="group flex items-center justify-center md:justify-start gap-3 text-[#334155] hover:text-primary transition-colors duration-300"
                >
                  <span className="material-symbols-outlined text-[1.1rem] font-light opacity-70 group-hover:opacity-100 transition-opacity">mail</span>
                  <span className="font-medium text-sm tracking-wide">consultas@sleepzzone.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+34910000000"
                  className="group flex items-center justify-center md:justify-start gap-3 text-[#334155] hover:text-primary transition-colors duration-300"
                >
                  <span className="material-symbols-outlined text-[1.1rem] font-light opacity-70 group-hover:opacity-100 transition-opacity">call</span>
                  <span className="font-medium text-sm tracking-wide">911 701 437 (Fijo)</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+34600000000"
                  className="group flex items-center justify-center md:justify-start gap-3 text-[#334155] hover:text-primary transition-colors duration-300"
                >
                  <span className="material-symbols-outlined text-[1.1rem] font-light opacity-70 group-hover:opacity-100 transition-opacity">smartphone</span>
                  <span className="font-medium text-sm tracking-wide">+34  603 367 585 (Móvil)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar (Legal) */}
        <div className="footer-col flex flex-col md:flex-row items-center justify-between pt-8 border-t border-[rgba(200,200,200,0.5)] gap-4">
          <div className="flex gap-8">
            <button
              onClick={(e) => { e.preventDefault(); setIsPrivacyOpen(true); }}
              className="text-[0.6875rem] uppercase tracking-widest text-[#334155] hover:text-primary transition-colors duration-300 cursor-pointer font-bold"
            >
              {t('footer.privacy')}
            </button>
            <button
              onClick={(e) => { e.preventDefault(); setIsTermsOpen(true); }}
              className="text-[0.6875rem] uppercase tracking-widest text-[#334155] hover:text-primary transition-colors duration-300 cursor-pointer font-bold"
            >
              {t('footer.terms')}
            </button>
          </div>
          <div className="flex gap-4">
            <a href="#" className="text-[#334155] hover:text-primary transition-colors duration-300">
              <span className="material-symbols-outlined text-lg font-light">language</span>
            </a>
          </div>
        </div>
      </div>
      
      <PrivacyModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />
      <TermsModal isOpen={isTermsOpen} onClose={() => setIsTermsOpen(false)} />
    </footer>
  );
}
