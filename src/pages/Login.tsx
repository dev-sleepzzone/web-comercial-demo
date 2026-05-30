import { useState, useEffect } from "react";
import { auth, loginWithGoogle, logout } from "../firebase";
import { onAuthStateChanged, User } from "firebase/auth";
import { Link } from "react-router-dom";
import { Footer } from "../components/Footer";

export default function Login() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="bg-transparent text-[#334155] font-body min-h-screen selection:bg-primary/30 relative overflow-hidden">
      <div className="fixed w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(128,131,255,0.08)_0%,rgba(16,19,26,0)_70%)] rounded-full -z-10 pointer-events-none top-[-200px] left-[-100px]"></div>
      <div className="fixed w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(128,131,255,0.08)_0%,rgba(16,19,26,0)_70%)] rounded-full -z-10 pointer-events-none bottom-[-200px] right-[-100px]"></div>
      <main className="pt-32 pb-20 px-6 flex flex-col items-center justify-center min-h-screen">
        <div className="w-full max-w-md">
          <div className="mb-10 text-center flex flex-col items-center">
            <img alt="SleepZzone Logo" className="h-12 md:h-16 w-auto object-contain mb-6" src="/logofinal.svg" />
            <h1 className="font-headline font-extrabold text-4xl tracking-tight mb-3 text-[#0f172a] text-halo">Bienvenido de nuevo</h1>
            <p className="text-[#334155] font-light text-sm uppercase tracking-widest font-label text-halo">THE SOMNOGRAPHIC AUTHORITY</p>
          </div>
          <div className="glass-card rounded-xl p-8 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="font-label text-[0.6875rem] uppercase tracking-[0.05em] font-semibold text-[#334155] ml-1">Email</label>
                <div className="relative">
                  <input className="w-full bg-white/60 border border-[rgba(200,200,200,0.5)] rounded-xl px-4 py-3.5 text-[#0f172a] placeholder:text-[#334155] focus:ring-1 focus:ring-primary/50 transition-all duration-300 outline-none font-body text-sm shadow-sm" placeholder="nombre@empresa.com" type="email" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-end ml-1">
                  <label className="font-label text-[0.6875rem] uppercase tracking-[0.05em] font-semibold text-[#334155]">Contraseña</label>
                  <a className="text-[0.6875rem] text-primary hover:text-primary-container transition-colors uppercase tracking-wider font-semibold" href="#">¿Olvidaste tu contraseña?</a>
                </div>
                <div className="relative">
                  <input className="w-full bg-white/60 border border-[rgba(200,200,200,0.5)] rounded-xl px-4 py-3.5 text-[#0f172a] placeholder:text-[#334155] focus:ring-1 focus:ring-primary/50 transition-all duration-300 outline-none font-body text-sm shadow-sm" placeholder="••••••••" type="password" />
                </div>
              </div>
              <button className="w-full py-4 px-6 primary-gradient rounded-xl font-bold uppercase tracking-[0.2em] text-xs shadow-sm border border-[rgba(200,200,200,0.5)] hover:brightness-110 active:scale-[0.98] transition-all duration-300" type="submit">
                Entrar
              </button>
            </form>
            <div className="relative my-10 flex items-center">
              <div className="flex-grow h-[1px] bg-[rgba(200,200,200,0.5)]"></div>
              <span className="mx-4 text-[0.625rem] font-label uppercase tracking-[0.2em] text-[#334155]">O continuar con</span>
              <div className="flex-grow h-[1px] bg-[rgba(200,200,200,0.5)]"></div>
            </div>
            <div className="grid grid-cols-1 gap-4">
              <button onClick={loginWithGoogle} className="flex items-center justify-center gap-3 w-full py-3.5 px-4 bg-white/60 hover:bg-white/80 border border-[rgba(200,200,200,0.5)] rounded-xl transition-all duration-300 group shadow-sm">
                <img alt="Google Logo" className="w-4 h-4 grayscale group-hover:grayscale-0 transition-all" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkHRqFM2GziCl4Fi3xQrdWDxOeSkyMrF6SypeVdxHCBL6uNA4zraeYfNOT5oFcm9ZJy-_u39pyZDEsrtEEyo5uG2ByNv0xeu9ub5Mh09LtDyOY0tcAgOUmKH-c2msnBPXglDeGUdGW0JdFLtPLYaT1gydGcfICXGO_qhp8qytCQp0gjk-GgC3ce9VZQ0wpnvfj_2rmtaqVFmRpHSBfnFxc3VvnXm8Qj2AocOSKeYiazHeEuUzccshPc_yubUCqfCEM6lfzUMBaWrI7" />
                <span className="text-sm font-medium text-[#0f172a]">Iniciar sesión con Google</span>
              </button>
              <button className="flex items-center justify-center gap-3 w-full py-3.5 px-4 bg-white/60 hover:bg-white/80 border border-[rgba(200,200,200,0.5)] rounded-xl transition-all duration-300 group shadow-sm">
                <img alt="Microsoft Logo" className="w-4 h-4 grayscale group-hover:grayscale-0 transition-all" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYzxhV_REgZjFBxMAme7k36mIUd-DiYBu-6uyDB5Q9smlOtGHyLlSg-GgbRGk74MojNwmaXL-76alYDBMJGBMgPXussWPlQHgV8r_b0maXFvlIvsRhlrV5l8B8WgRypL3Pp4sDTknS1ie5k95W5CB2-_Wf5y62zTt2EuuhQ_IfviaX4tdQ4F-0driclcDfZwStpuqMJwVBVe1-NecrXV6LfWj-9HEfFgNv7H8MTKHKELq4qR4yP78ik3Jc4OLPD5begyHDsnEwVnol" />
                <span className="text-sm font-medium text-[#0f172a]">Iniciar sesión con Microsoft</span>
              </button>
            </div>
          </div>
          <p className="mt-8 text-center text-[#334155] text-sm font-light">
            ¿No tienes una cuenta? <Link to="/contactanos" className="text-primary font-semibold hover:underline underline-offset-4">Contacta con tu empresa</Link>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
