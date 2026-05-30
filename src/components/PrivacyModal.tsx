import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { gsap } from 'gsap';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      
      gsap.fromTo(
        modalRef.current,
        { opacity: 0, backdropFilter: 'blur(0px)' },
        { opacity: 1, backdropFilter: 'blur(40px)', duration: 0.8, ease: 'power3.out' }
      );

      gsap.fromTo(
        contentRef.current,
        { y: 30, opacity: 0, filter: 'blur(10px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.8, delay: 0.2, ease: 'power3.out' }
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

  if (!isOpen) return null;

  return createPortal(
    <div 
      ref={modalRef}
      className="fixed inset-0 z-[100] bg-slate-950/95 overflow-y-auto custom-scrollbar"
    >
      {/* Background Blobs */}
      <div className="fixed top-1/4 -left-20 w-96 h-96 bg-teal-500/20 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="fixed bottom-1/4 -right-20 w-96 h-96 bg-cyan-500/20 blur-[120px] rounded-full pointer-events-none"></div>

      <div 
        ref={contentRef}
        className="relative w-full min-h-full flex flex-col"
      >
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-center p-6 md:p-8 glass-card z-10">
          <div className="w-full max-w-4xl flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img alt="SleepZzone Logo" className="h-8 md:h-10 w-auto object-contain mix-blend-screen" src="/logofinal.svg" />
              <h2 className="text-2xl font-headline font-bold titanium-text-gradient tracking-wide">Política de Privacidad</h2>
            </div>
            <button 
              onClick={handleClose}
              className="w-10 h-10 rounded-full glass-card flex items-center justify-center transition-colors group"
            >
              <span className="material-symbols-outlined text-slate-400 group-hover:text-[#0f172a] transition-colors">close</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          <div className="max-w-4xl mx-auto space-y-12 text-[#334155] font-light leading-[1.6] pb-20">
            
            <section>
              <h3 className="text-xl font-medium titanium-text-gradient mb-4">Políticas de privacidad en SleepZzone</h3>
              <p className="mb-4">
                El usuario queda informado sobre el tratamiento de los datos suministrados durante la navegación en la página Web y los que se generen como consecuencia de la utilización de esta, incluidas, en su caso, las comunicaciones o las transferencias internacionales de los datos que pudieran realizarse, con las finalidades indicadas en el apartado En caso de que los datos facilitados se refieran a terceras personas físicas distintas del usuario, éste garantiza haber recabado y contar con el consentimiento previo de los mismos para la comunicación de sus datos y haberles informado, con carácter previo a facilitarlos, de las finalidades del tratamiento, comunicaciones y demás términos previstos en el apartado Información sobre Protección de Datos.
              </p>
              <p className="mb-4">
                Garantizas que eres mayor de 18 años y que todos los datos facilitados te corresponden. Si eres menor de 16 años antes de proceder a incluir tus datos personales en los formularios habilitados debes contar con la autorización previa de tus padres, tutores o representantes legales, quienes, según la legislación vigente, serán considerados responsables de todos los actos que realices.
              </p>
              <p>
                El usuario garantiza la exactitud y veracidad de los datos facilitados, adquiriendo el compromiso de comunicar a SLEEPZZONE LAND SL cualquier cambio en los mismos. La utilización de esta web está sujeta a las Condiciones de Uso (enlace) y a la Política de Privacidad y Tratamiento de Datos Personales, que se detallan a continuación, así como a la Política de Cookies (enlace). Le rogamos que lea atentamente.
              </p>
            </section>

            <section className="p-6 rounded-2xl glass-card">
              <h3 className="text-xl font-medium titanium-text-gradient mb-6">Información de protección de datos</h3>
              <h4 className="text-[#0f172a] font-medium mb-4">¿Quién es el responsable del tratamiento de tus datos personales?</h4>
              <ul className="space-y-2 text-sm">
                <li><strong className="text-[#0f172a] font-medium">Denominación social:</strong> SLEEPZZONE LAND SL</li>
                <li><strong className="text-[#0f172a] font-medium">Nombre comercial:</strong> SLEEPZZONE</li>
                <li><strong className="text-[#0f172a] font-medium">Número de Identificación Fiscal:</strong> B88586219</li>
                <li><strong className="text-[#0f172a] font-medium">Domicilio Social:</strong> CALLE ORFILA, 7 2 º. 28010, MADRID</li>
                <li><strong className="text-[#0f172a] font-medium">Email de contacto:</strong> <a href="mailto:consultas@sleepzzone.com" className="text-teal-400 hover:text-teal-300 transition-colors">consultas@sleepzzone.com</a></li>
                <li><strong className="text-[#0f172a] font-medium">Teléfono de contacto:</strong> <a href="tel:+34865660465" className="hover:text-[#0f172a] transition-colors">865 660 465</a> / <a href="tel:+34603367585" className="hover:text-[#0f172a] transition-colors">603 367 585</a></li>
                <li><strong className="text-[#0f172a] font-medium">Registro:</strong> Inscrita en el registro mercantil de Madrid, al tomo 40245, folio 37, hoja número M-715027, inscripción 1ª.</li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-medium text-teal-400 mb-4">¿Qué datos recabamos?</h3>
              <p className="mb-4">Los datos que SLEEPZZONE LAND SL conserva son los siguientes:</p>
              <ul className="list-disc pl-6 space-y-2 mb-4">
                <li>Datos identificativos: nombre, apellido, correo electrónico, email, teléfono.</li>
                <li>Datos de salud, como por ejemplo la información de tu perfil de salud.</li>
              </ul>
              <p>En caso de no suministrar al menos tales datos, considerados como necesarios, SLEEPZZONE LAND SL no podrá gestionar tu solicitud, consulta o contratación.</p>
            </section>

            <section>
              <h3 className="text-xl font-medium text-cyan-400 mb-4">¿Con qué finalidad tratamos tus datos personales?</h3>
              <p>
                El usuario queda informado sobre el tratamiento de los datos suministrados durante la navegación en la página Web y los que se generen como consecuencia de la utilización de esta, incluidas, en su caso, las comunicaciones o las transferencias internacionales de los datos que pudieran realizarse, con las finalidades indicadas en el apartado En caso de que los datos facilitados se refieran a terceras personas físicas distintas del usuario, éste garantiza haber recabado y contar con el consentimiento previo de los mismos para la comunicación de sus datos y haberles informado, con carácter previo a facilitarlos, de las finalidades del tratamiento, comunicaciones y demás términos previstos en el apartado Información sobre Protección de Datos. Garantizas que eres mayor de 18 años y que todos los datos facilitados te corresponden. Si eres menor de 16 años antes de proceder a incluir tus datos personales en los formularios habilitados debes contar con la autorización previa de tus padres, tutores o representantes legales, quienes, según la legislación vigente, serán considerados responsables de todos los actos que realices. El usuario garantiza la exactitud y veracidad de los datos facilitados, adquiriendo el compromiso de comunicar a SLEEPZZONE LAND SL cualquier cambio en los mismos. La utilización de esta web está sujeta a las Condiciones de Uso (enlace) y a la Política de Privacidad y Tratamiento de Datos Personales, que se detallan a continuación, así como a la Política de Cookies (enlace). Le rogamos que lea atentamente.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-medium text-teal-400 mb-4">¿Por cuánto tiempo conservaremos tus datos personales?</h3>
              <p>
                Trataremos tus datos hasta que decidas darte de baja de la aplicación. Una vez ocurrido esto, se conservarán bloqueados durante el plazo de prescripción de las acciones derivadas de las relaciones contractuales.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-medium text-cyan-400 mb-4">¿A qué destinatarios se comunicarán tus datos?</h3>
              <p className="mb-4">SLEEPZZONE LAND SL, podrá comunicar tus datos, exclusivamente para las finalidades indicadas en el apartado ¿Con qué finalidad tratamos tus datos personales? a los siguientes destinatarios:</p>
              <p className="mb-2 font-medium text-[#334155]">Posibles destinatarios:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Administraciones Públicas competentes, en los casos previstos en la Ley y para los fines en ella definidos.</li>
                <li>Entidades Financieras y/o Bancarias para la gestión de cobros y pagos.</li>
                <li>Compañías de seguros, reaseguros y corredurías de seguros, para la adecuada prestación del servicio contratado, la gestión y cobertura de riesgos.</li>
                <li>Entidades prestadoras de servicios de salud, en caso de que lo solicites.</li>
              </ul>
            </section>

            <section className="p-6 rounded-2xl bg-gradient-to-br from-teal-500/5 to-cyan-500/5 border border-teal-500/10">
              <h3 className="text-xl font-medium text-teal-400 mb-4">Gestión de tus datos a través de formularios</h3>
              <p className="mb-4">
                Al aceptar las condiciones usted está aceptando que nuestra organización utilice sus datos personales que ha indicado en el registro para formalizar y garantizar su asistencia al evento. Esto incluye gestión del código de acceso a las instalaciones que le llegará directamente el correo indicado.
              </p>
              <p className="mb-4">
                Asimismo da el consentimiento para que guardemos y utilicemos los datos con fines de investigación, divulgativos informativos, comerciales sobre eventos relacionados y actividad de SleepZzone.
              </p>
              <p>
                Sus datos de contactos no serán transferidos a terceros salvo requerimiento legal.
              </p>
            </section>

          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
