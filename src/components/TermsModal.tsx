import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { gsap } from 'gsap';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TermsModal({ isOpen, onClose }: TermsModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      
      gsap.fromTo(
        modalRef.current,
        { opacity: 0, backdropFilter: 'blur(0px)' },
        { opacity: 1, backdropFilter: 'blur(50px)', duration: 0.8, ease: 'power3.out' }
      );

      gsap.fromTo(
        contentRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: 'power3.out' }
      );
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleClose = () => {
    gsap.to(modalRef.current, {
      opacity: 0,
      backdropFilter: 'blur(0px)',
      duration: 0.5,
      ease: 'power3.in',
      onComplete: onClose
    });
  };

  // Magnetic button effect
  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!closeBtnRef.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = closeBtnRef.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.3;
    const y = (clientY - (top + height / 2)) * 0.3;
    
    gsap.to(closeBtnRef.current, { x, y, duration: 0.3, ease: 'power2.out' });
  };

  const handleMouseLeave = () => {
    if (!closeBtnRef.current) return;
    gsap.to(closeBtnRef.current, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.3)' });
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (!isOpen) return null;

  const indexItems = [
    "¿Qué es SLEEPZZONE?",
    "Identificación de las partes"
  ];

  return createPortal(
    <div 
      ref={modalRef}
      className="fixed inset-0 z-[100] bg-slate-950/95 overflow-y-auto custom-scrollbar scroll-smooth"
    >
      {/* Background Blobs (Liquid Glass Aesthetic) */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] -left-[10%] w-[50vw] h-[50vw] bg-teal-500/10 blur-[150px] rounded-full mix-blend-screen"></div>
        <div className="absolute bottom-[-10%] -right-[10%] w-[50vw] h-[50vw] bg-cyan-500/10 blur-[150px] rounded-full mix-blend-screen"></div>
      </div>

      <div ref={contentRef} className="relative w-full min-h-full flex flex-col">
        {/* Sticky Header */}
        <div className="sticky top-0 flex items-center justify-center p-6 md:p-8 border-b border-white/5 bg-slate-950/40 backdrop-blur-xl z-50">
          <div className="w-full max-w-6xl flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img alt="SleepZzone Logo" className="h-8 md:h-10 w-auto object-contain mix-blend-screen" src="/logofinal.svg" />
              <h2 className="text-2xl md:text-3xl font-headline font-bold titanium-text-gradient tracking-wide">
                Condiciones de Uso
              </h2>
            </div>
            <button 
              ref={closeBtnRef}
              onClick={handleClose}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors border border-white/10 group cursor-pointer"
            >
              <span className="material-symbols-outlined text-slate-400 group-hover:text-cyan-400 transition-colors">close</span>
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 w-full max-w-6xl mx-auto p-6 md:p-8 flex flex-col lg:flex-row gap-12 pb-32">
          
          {/* Interactive Index (Sidebar) */}
          <aside className="lg:w-1/3 shrink-0">
            <div className="sticky top-32 p-6 rounded-3xl bg-slate-900/30 backdrop-blur-md border border-white/10 shadow-2xl">
              <h3 className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-[#334155] mb-6">Índice de Contenidos</h3>
              <ul className="space-y-4">
                {indexItems.map((item, idx) => (
                  <li key={idx}>
                    <a 
                      href={`#section-${idx + 1}`}
                      onClick={(e) => scrollToSection(e, `section-${idx + 1}`)}
                      className="group relative inline-block text-sm font-light text-[#334155] hover:text-[#0f172a] transition-colors duration-300"
                    >
                      <span className="mr-2 text-teal-500/50 text-xs">{idx + 1}.</span>
                      {item}
                      <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Legal Content */}
          <div className="lg:w-2/3 space-y-8">
            
            {/* Intro Card */}
            <div className="p-8 md:p-10 rounded-3xl glass-card shadow-xl">
              <h3 className="text-2xl font-headline titanium-text-gradient mb-6">AVISO LEGAL: Condiciones generales de uso</h3>
              <div className="space-y-6 text-[#334155] font-light leading-[1.8]">
                <p>
                  Estas son las Condiciones Generales de Uso (“Condiciones de Uso”) que regulan la utilización del sitio Web y de la App (“Sitio”) que SLEEPZZONE pone a disposición del Usuario. Las Condiciones de Uso junto con el Aviso Legal, la <a href="#" className="group relative inline-block text-teal-400 hover:text-teal-300 transition-colors">Política de Privacidad<span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span></a> y la <a href="#" className="group relative inline-block text-teal-400 hover:text-teal-300 transition-colors">Política de Cookies<span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span></a> constituyen en su conjunto los términos y condiciones que rigen el acceso y uso de la parte pública y privada del Sitio ("Términos y Condiciones del Uso").
                </p>
                <p>
                  El acceso y utilización del Sitio por parte del Usuario supone que ha leído los “Términos y Condiciones de Uso” así cómo el Aviso Legal, la Política de Privacidad y la Política de Cookies, los acepta en su totalidad y se obliga a cumplirlos por completo incluyendo el consentimiento explícito y autorizo expresamente la cesión y venta nacional y/o internacional de los datos recabados según se indica en la Política de Privacidad.
                </p>
                
                <div className="my-8 p-6 rounded-2xl bg-teal-950/30 border border-teal-500/20">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-teal-400 mb-4">Información básica sobre protección de datos</h4>
                  <ul className="space-y-3 text-sm">
                    <li><strong className="text-[#0f172a] font-medium">Responsable del tratamiento:</strong> SLEEPZZONE LAND SL</li>
                    <li><strong className="text-[#0f172a] font-medium">Finalidad:</strong> A título enunciativo el diseño, valoración, diagnóstico, tratamiento, seguimiento, evaluación, formación, I+D+i, comunicación, divulgación, obra social, etc.. del sueño a nivel particular o colectivo.</li>
                    <li><strong className="text-[#0f172a] font-medium">Legitimación para el tratamiento:</strong> Consentimiento explícito del interesado otorgado al solicitar la inscripción.</li>
                    <li><strong className="text-[#0f172a] font-medium">Cesión de datos:</strong> Se cederán datos a colaboradores del responsable para la prestación del servicio, y asimismo, se autoriza expresamente la posible venta de los datos a terceros.</li>
                    <li><strong className="text-[#0f172a] font-medium">Derechos:</strong> Podrá ejercitar los derechos de Acceso, Rectificación, Supresión, Oposición, Portabilidad y, en su caso Limitación, como se explica detalladamente en enlace Política de Privacidad.</li>
                  </ul>
                </div>

                <p>
                  El Usuario acepta que el acceso y uso del Sitio tiene lugar libre y conscientemente, bajo su única responsabilidad, y se compromete a hacer un uso adecuado y lícito del Sitio de conformidad con la legislación aplicable y los Términos y Condiciones de Uso. Deberá abstenerse de hacer un uso no autorizado o fraudulento del Sitio, utilizarlo con fines o efectos ilícitos, ilegales o contrarios a lo establecido en la legislación aplicable y en los Términos y Condiciones de Uso.
                </p>
                <p>
                  SLEEPZZONE se reserva el derecho a actualizar, modificar o eliminar partes de los Términos y Condiciones de Uso, que serán comunicadas al Usuario con el nuevo acceso, en cuyo caso publicará las modificaciones en el Sitio e indicará la fecha de la última revisión. El Usuario es el responsable de visitar el Sitio regularmente y consultar tales actualizaciones.
                </p>
                <p>
                  SLEEPZZONE se reserva el derecho a denegar o retirar el acceso al Sitio y/o a los servicios, en cualquier momento y sin necesidad de preaviso a todos aquellos Usuarios que incumplan los Términos y Condiciones de Uso.
                </p>
              </div>
            </div>

            {/* Section 1 */}
            <div id="section-1" className="p-8 md:p-10 rounded-3xl glass-card shadow-xl scroll-mt-32">
              <h3 className="text-2xl font-headline titanium-text-gradient mb-6">1. ¿Qué es SLEEPZZONE?</h3>
              <div className="space-y-6 text-[#334155] font-light leading-[1.8]">
                <p>
                  SLEEPZZONE es la marca y nombre comercial del Sitio, titularidad de SLEEPZZONE LAND SL.
                </p>
                <p>
                  SleepZZone (<a href="https://www.sleepzzone.com" target="_blank" rel="noopener noreferrer" className="group relative inline-block text-teal-400 hover:text-teal-300 transition-colors">www.sleepzzone.com<span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span></a>) es la <strong className="text-[#0f172a] font-medium">Primera Plataforma de Telemedicina Personalizada del Sueño en Europa</strong> para empresas y empleados que, usando una Medical Wellness App, aplica IA con un Método SleepZZone propio para la Evaluación del Sueño qué afecta, según la OMS, al 50% de la población mundial después del COVID.
                </p>
                <p>
                  En nuestra oferta de servicios SAAS B2B para empresas saludables diseñamos e implantamos Planes Corporativos del Sueño. Somos una solución, en un solo Click, para las personas qué duermen mal con un equipo multidisciplinar de profesionales.
                </p>
                <p>
                  La Solución SleepZZone, permite a nuestros usuarios tener una Valoración con 13 perfiles de patologías del sueño, a través de una Medical Wellness App, única en el mundo por ofrecer estos servicios basada en la metodología elaborada por nuestro Consejo Asesor.
                </p>
              </div>
            </div>

            {/* Section 2 */}
            <div id="section-2" className="p-8 md:p-10 rounded-3xl glass-card shadow-xl scroll-mt-32">
              <h3 className="text-2xl font-headline titanium-text-gradient mb-6">2. Identificación de SLEEPZZONE</h3>
              <div className="space-y-6 text-[#334155] font-light leading-[1.8]">
                <p>
                  En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico, SLEEPZZONE facilita a los Usuarios del Sitio los siguientes datos de información general:
                </p>
                
                {/* Ficha Técnica */}
                <div className="mt-8 overflow-hidden rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-slate-900/80 to-slate-800/80 shadow-[0_0_30px_-10px_rgba(6,182,212,0.2)]">
                  <div className="bg-cyan-950/50 px-6 py-4 border-b border-cyan-500/20">
                    <h4 className="text-cyan-400 font-bold tracking-widest uppercase text-xs flex items-center gap-2">
                      <span className="material-symbols-outlined text-sm">verified_user</span>
                      Ficha Técnica de Identificación
                    </h4>
                  </div>
                  <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
                    <div>
                      <p className="text-xs text-[#334155] uppercase tracking-wider mb-1">Denominación social</p>
                      <p className="text-[#0f172a] font-medium">SLEEPZZONE LAND SL</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#334155] uppercase tracking-wider mb-1">Nombre comercial</p>
                      <p className="text-[#0f172a] font-medium">SLEEPZZONE</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#334155] uppercase tracking-wider mb-1">NIF</p>
                      <p className="text-[#0f172a] font-medium font-mono">B88586219</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#334155] uppercase tracking-wider mb-1">Domicilio Social</p>
                      <p className="text-[#0f172a] font-medium">CALLE ORFILA, 7 2 º. 28010, MADRID</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#334155] uppercase tracking-wider mb-1">Contacto</p>
                      <p className="text-[#0f172a] font-medium">
                        <a href="mailto:consultas@sleepzzone.com" className="hover:text-teal-400 transition-colors">consultas@sleepzzone.com</a>
                      </p>
                      <p className="text-[#0f172a] font-medium mt-1">
                        865 660 465 / 603 367 585
                      </p>
                    </div>
                    <div className="md:col-span-2 pt-4 border-t border-white/5">
                      <p className="text-xs text-[#334155] uppercase tracking-wider mb-1">Registro Mercantil</p>
                      <p className="text-[#334155] text-sm">
                        Inscrita en el registro mercantil de Madrid, al tomo 40245, folio 37, hoja número M-715027, inscripción 1ª.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
