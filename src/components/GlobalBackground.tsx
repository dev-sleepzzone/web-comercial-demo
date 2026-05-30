import React, { useRef, useEffect } from 'react';

export function GlobalBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);
  
  useEffect(() => {
    videoRef.current?.play().catch(err => console.log('Esperando interacción: ', err));
  }, []);
  return (
    <div className="fixed top-0 left-0 w-[100vw] h-[100vh] z-[-2] pointer-events-none overflow-hidden bg-transparent">
      <video
        ref={videoRef}
        src="https://res.cloudinary.com/dcqnvcqxm/video/upload/v1777197534/ondas_1_a5q3zh.mp4"
        autoPlay
        muted
        loop
        playsInline
        controls={false}
        preload="auto"
        onCanPlay={(e) => { e.currentTarget.muted = true; }}
        className="absolute top-0 left-0 w-full h-full object-cover"
        style={{ filter: 'blur(8px) brightness(1.2) contrast(1) saturate(0.9)' }}
      >
        Tu navegador no soporta vídeos.
      </video>
      {/* Dream Purple Overlay */}
      <div 
        className="absolute top-0 left-0 w-full h-full opacity-85 mix-blend-hard-light" 
        style={{ background: 'linear-gradient(135deg, rgba(215, 200, 235, 0.45) 0%, rgba(190, 175, 215, 0.6) 100%)' }}
      ></div>
    </div>
  );
}
