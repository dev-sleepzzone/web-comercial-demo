import { useState, useEffect } from "react";
import { auth, loginWithGoogle, logout } from "../firebase";
import { onAuthStateChanged, User } from "firebase/auth";
import { Link } from "react-router-dom";
import { Footer } from "../components/Footer";
import { useLanguage } from "../i18n/LanguageContext";

export default function Contactanos() {
  const [user, setUser] = useState<User | null>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="bg-transparent text-[#e1e2eb] font-body min-h-screen selection:bg-primary-container selection:text-on-primary-container">
      <main className="relative min-h-screen pt-32 pb-20 px-6 overflow-hidden bg-transparent">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            {/* Hero Section / Text content */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <span className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase border border-primary/20">
                  {t('contact.hero.badge')}
                </span>
                <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tighter titanium-text-gradient leading-[1.1]">
                  {t('contact.hero.title')}
                </h1>
                <p className="text-[#334155] text-lg leading-relaxed font-light max-w-md text-halo">
                  {t('contact.hero.subtitle')}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-6 pt-8">
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl glass-card flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-[#0f172a] transition-all duration-300">
                    <span className="material-symbols-outlined">science</span>
                  </div>
                  <div>
                    <h3 className="font-headline text-sm font-bold text-[#0f172a] uppercase tracking-wider text-halo">{t('contact.hero.methodology.title')}</h3>
                    <p className="text-xs text-[#334155] text-halo">{t('contact.hero.methodology.desc')}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl glass-card flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-[#0f172a] transition-all duration-300">
                    <span className="material-symbols-outlined">corporate_fare</span>
                  </div>
                  <div>
                    <h3 className="font-headline text-sm font-bold text-[#0f172a] uppercase tracking-wider text-halo">{t('contact.hero.enterprise.title')}</h3>
                    <p className="text-xs text-[#334155] text-halo">{t('contact.hero.enterprise.desc')}</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Form Section */}
            <div className="lg:col-span-7">
              <div className="glass-card p-8 md:p-12 rounded-[24px] shadow-sm relative overflow-hidden">
                {/* Decorative glow */}
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/10 blur-[100px] rounded-full"></div>
                <form className="space-y-8 relative z-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Field: Nombre */}
                    <div className="space-y-2">
                      <label className="block text-[10px] font-bold text-[#334155] uppercase tracking-widest ml-1">Nombre</label>
                      <input className="w-full bg-white/60 border border-[rgba(200,200,200,0.5)] rounded-xl px-4 py-4 text-[#0f172a] placeholder:text-[#334155] focus:ring-1 focus:ring-primary/50 transition-all text-sm" placeholder="Ej. Alex Somnus" type="text" />
                    </div>
                    {/* Field: Email */}
                    <div className="space-y-2">
                      <label className="block text-[10px] font-bold text-[#334155] uppercase tracking-widest ml-1">Email</label>
                      <input className="w-full bg-white/60 border border-[rgba(200,200,200,0.5)] rounded-xl px-4 py-4 text-[#0f172a] placeholder:text-[#334155] focus:ring-1 focus:ring-primary/50 transition-all text-sm" placeholder="alex@empresa.com" type="email" />
                    </div>
                    {/* Field: Teléfono */}
                    <div className="space-y-2">
                      <label className="block text-[10px] font-bold text-[#334155] uppercase tracking-widest ml-1">Teléfono</label>
                      <input className="w-full bg-white/60 border border-[rgba(200,200,200,0.5)] rounded-xl px-4 py-4 text-[#0f172a] placeholder:text-[#334155] focus:ring-1 focus:ring-primary/50 transition-all text-sm" placeholder="+34 000 000 000" type="tel" />
                    </div>
                    {/* Field: Empresa */}
                    <div className="space-y-2">
                      <label className="block text-[10px] font-bold text-[#334155] uppercase tracking-widest ml-1">Empresa</label>
                      <input className="w-full bg-white/60 border border-[rgba(200,200,200,0.5)] rounded-xl px-4 py-4 text-[#0f172a] placeholder:text-[#334155] focus:ring-1 focus:ring-primary/50 transition-all text-sm" placeholder="Nombre de la compañía" type="text" />
                    </div>
                    {/* Field: Número de empleados */}
                    <div className="space-y-2">
                      <label className="block text-[10px] font-bold text-[#334155] uppercase tracking-widest ml-1">Número de empleados</label>
                      <div className="relative">
                        <select className="w-full bg-white/60 border border-[rgba(200,200,200,0.5)] rounded-xl px-4 py-4 text-[#0f172a] appearance-none focus:ring-1 focus:ring-primary/50 transition-all text-sm cursor-pointer" defaultValue="">
                          <option value="" disabled>Seleccionar rango</option>
                          <option value="1-10">1-10 empleados</option>
                          <option value="11-50">11-50 empleados</option>
                          <option value="51-200">51-200 empleados</option>
                          <option value="201-500">201-500 empleados</option>
                          <option value="500+">500+ empleados</option>
                        </select>
                        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                          <span className="material-symbols-outlined text-[#334155]">keyboard_arrow_down</span>
                        </div>
                      </div>
                    </div>
                    {/* Field: Cargo */}
                    <div className="space-y-2">
                      <label className="block text-[10px] font-bold text-[#334155] uppercase tracking-widest ml-1">Cargo</label>
                      <input className="w-full bg-white/60 border border-[rgba(200,200,200,0.5)] rounded-xl px-4 py-4 text-[#0f172a] placeholder:text-[#334155] focus:ring-1 focus:ring-primary/50 transition-all text-sm" placeholder="Ej. Director de RRHH" type="text" />
                    </div>
                  </div>
                  <div className="pt-6">
                    <button className="w-full primary-gradient py-5 rounded-xl font-bold uppercase tracking-[0.2em] text-xs shadow-sm border border-[rgba(200,200,200,0.5)] hover:brightness-110 hover:scale-[1.01] active:scale-95 transition-all duration-300" type="submit">
                      ENVIAR FORMULARIO
                    </button>
                    <p className="text-[10px] text-center mt-6 text-[#334155] font-medium tracking-tight">
                      Al hacer clic, aceptas nuestra <a className="text-primary hover:underline" href="#">Política de Privacidad</a> y el tratamiento de datos técnicos.
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Footer */}
      <Footer />
    </div>
  );
}
