import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';

interface HeroMediaProps {
  defaultImageUrl: string;
}

export default function HeroMedia({ defaultImageUrl }: HeroMediaProps) {
  const [mediaUrl, setMediaUrl] = useState<string>(defaultImageUrl);
  const [isVideo, setIsVideo] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  useEffect(() => {
    if (isVideo && mediaUrl) {
      videoRef.current?.play().catch(err => console.log('Esperando interacción: ', err));
    }
  }, [isVideo, mediaUrl]);

  const handleGenerateVideo = async (file?: File) => {
    try {
      setIsGenerating(true);
      setLoadingMessage('Verificando API Key...');

      // @ts-ignore
      if (window.aistudio && !(await window.aistudio.hasSelectedApiKey())) {
        // @ts-ignore
        await window.aistudio.openSelectKey();
      }

      setLoadingMessage('Preparando imagen...');
      
      let base64EncodeString = '';
      let mimeType = 'image/jpeg';

      if (file) {
        mimeType = file.type;
        const buffer = await file.arrayBuffer();
        base64EncodeString = btoa(
          new Uint8Array(buffer).reduce((data, byte) => data + String.fromCharCode(byte), '')
        );
      } else {
        const response = await fetch(defaultImageUrl);
        const buffer = await response.arrayBuffer();
        base64EncodeString = btoa(
          new Uint8Array(buffer).reduce((data, byte) => data + String.fromCharCode(byte), '')
        );
      }

      setLoadingMessage('Iniciando motor Veo 3.1...');
      
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: 'A cinematic, subtle animation of the central blue and purple/pink waves. Create a slow, fluid, rhythmic ocean wave movement. It simulates a calm brain pulsation or deep thought signal pulsing gently from the center outwards. Liquid physics, not rigid. Seamless loop: the last frame must perfectly match the first frame. Zero camera movement, steady shot, no flickering.',
        image: {
          imageBytes: base64EncodeString,
          mimeType: mimeType,
        },
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '16:9'
        }
      });

      setLoadingMessage('Generando animación cinemática (esto puede tardar unos minutos)...');

      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({operation: operation});
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      
      if (downloadLink) {
        setLoadingMessage('Descargando video...');
        const videoResponse = await fetch(downloadLink, {
          method: 'GET',
          headers: {
            'x-goog-api-key': process.env.GEMINI_API_KEY || '',
          },
        });
        
        const videoBlob = await videoResponse.blob();
        const videoObjectUrl = URL.createObjectURL(videoBlob);
        
        setMediaUrl(videoObjectUrl);
        setIsVideo(true);
      }
    } catch (error) {
      console.error("Error generating video:", error);
      alert("Hubo un error al generar el video. Por favor, revisa la consola para más detalles.");
    } finally {
      setIsGenerating(false);
      setLoadingMessage('');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleGenerateVideo(file);
    }
  };

  return (
    <div className="relative w-full h-full group">
      {isVideo ? (
        <video 
          ref={videoRef}
          src={mediaUrl} 
          autoPlay 
          muted 
          loop 
          playsInline
          controls={false}
          preload="auto"
          onCanPlay={(e) => { e.currentTarget.muted = true; }} 
          className="w-full h-full object-cover mix-blend-screen brightness-110"
        >
          Tu navegador no soporta vídeos.
        </video>
      ) : (
        <img 
          alt="Scientific Dashboard" 
          className="w-full h-full object-cover mix-blend-lighten opacity-80" 
          src={mediaUrl} 
          referrerPolicy="no-referrer"
        />
      )}

      {isGenerating && (
        <div className="absolute inset-0 glass-card flex flex-col items-center justify-center z-20">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-[#0f172a] font-headline text-sm text-center px-4">{loadingMessage}</p>
        </div>
      )}

      {!isGenerating && (
        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30">
          <button 
            onClick={() => handleGenerateVideo()}
            className="glass-card hover:bg-white/40 text-[#0f172a] p-2 rounded-full transition-colors"
            title="Animar imagen actual con Veo AI"
          >
            <span className="material-symbols-outlined text-sm">movie</span>
          </button>
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="glass-card hover:bg-white/40 text-[#0f172a] p-2 rounded-full transition-colors"
            title="Subir foto y animar con Veo AI"
          >
            <span className="material-symbols-outlined text-sm">upload</span>
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileUpload} 
            accept="image/*" 
            className="hidden" 
          />
        </div>
      )}
    </div>
  );
}
