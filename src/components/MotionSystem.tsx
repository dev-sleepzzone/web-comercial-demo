import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export default function MotionSystem() {
  const location = useLocation();

  useEffect(() => {
    // 1. CINEMATIC SMOOTH SCROLL (LENIS)
    const lenis = new Lenis({
      lerp: 0.05,
      wheelMultiplier: 1.2,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Check if mobile (touch device)
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    // Wait a tick for DOM to be fully rendered
    const ctx = gsap.context(() => {
      // 1. Scroll-Driven Reveals (Crystal Reveal)
      const revealElements = document.querySelectorAll('.glass-card, section');
      
      revealElements.forEach((el) => {
        // Set initial state
        gsap.set(el, {
          opacity: 0,
          scale: 0.92,
          y: 60,
          filter: 'blur(15px)',
        });

        // Create ScrollTrigger
        ScrollTrigger.create({
          trigger: el,
          start: 'top 80%', // 20% visible
          onEnter: () => {
            gsap.to(el, {
              opacity: 1,
              scale: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 1.2,
              ease: 'power3.out',
              stagger: 0.15,
              overwrite: 'auto'
            });
          },
          once: true,
        });
      });

      // 3. AMBIENT LIVING SYSTEM
      // Organic Levitation
      const floatingElements = document.querySelectorAll('.floating-element, .glass-card');
      floatingElements.forEach((el) => {
        gsap.to(el, {
          y: '+=15',
          duration: gsap.utils.random(3, 5),
          delay: gsap.utils.random(0, 2),
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      // Fluid Backdrop (Blobs)
      const blobs = document.querySelectorAll('.blob, [class*="bg-primary/"], [class*="bg-indigo-"]');
      blobs.forEach((blob) => {
        // Only target absolute/fixed background elements
        const style = window.getComputedStyle(blob);
        if (style.position === 'absolute' || style.position === 'fixed') {
          gsap.to(blob, {
            borderRadius: () => `${gsap.utils.random(30, 70)}% ${gsap.utils.random(30, 70)}% ${gsap.utils.random(30, 70)}% ${gsap.utils.random(30, 70)}%`,
            x: () => gsap.utils.random(-30, 30),
            y: () => gsap.utils.random(-30, 30),
            duration: gsap.utils.random(5, 10),
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        }
      });

      if (!isTouchDevice) {
        // 2. MICRO-INTERACCIONES FÍSICAS (MOUSE TRACKING)
        
        // 3D Parallax Tilt for Cards
        const cards = document.querySelectorAll('.glass-card');
        cards.forEach((card) => {
          const htmlCard = card as HTMLElement;
          htmlCard.style.transformStyle = 'preserve-3d';
          htmlCard.style.perspective = '1200px';

          const handleMouseMove = (e: MouseEvent) => {
            const rect = htmlCard.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -8; // Max 8deg
            const rotateY = ((x - centerX) / centerX) * 8;

            gsap.to(htmlCard, {
              rotateX,
              rotateY,
              duration: 0.5,
              ease: 'power2.out',
              transformPerspective: 1200,
            });

            // Refraction effect (if there's a specific inner element, we could target it, 
            // but we can also use background-position if it's a gradient)
            gsap.to(htmlCard, {
              '--mouse-x': `${x}px`,
              '--mouse-y': `${y}px`,
              duration: 0.1
            });
          };

          const handleMouseLeave = () => {
            gsap.to(htmlCard, {
              rotateX: 0,
              rotateY: 0,
              duration: 1,
              ease: 'elastic.out(1, 0.3)',
            });
          };

          htmlCard.addEventListener('mousemove', handleMouseMove);
          htmlCard.addEventListener('mouseleave', handleMouseLeave);
        });

        // Magnetic Cursor & Buttons
        const magneticElements = document.querySelectorAll('button, a, .magnetic');
        const magneticData = Array.from(magneticElements).map((el) => {
          return {
            el: el as HTMLElement,
            isHovered: false
          };
        });

        // Glowing Fluid Follow
        let glowEl = document.getElementById('cursor-glow');
        if (!glowEl) {
          glowEl = document.createElement('div');
          glowEl.id = 'cursor-glow';
          glowEl.style.position = 'fixed';
          glowEl.style.width = '400px';
          glowEl.style.height = '400px';
          glowEl.style.borderRadius = '50%';
          glowEl.style.background = 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, rgba(0,0,0,0) 70%)';
          glowEl.style.pointerEvents = 'none';
          glowEl.style.zIndex = '0';
          glowEl.style.top = '-200px';
          glowEl.style.left = '-200px';
          document.body.appendChild(glowEl);
        }

        const handleGlobalMouseMove = (e: MouseEvent) => {
          // Glow follow
          gsap.to(glowEl, {
            x: e.clientX,
            y: e.clientY,
            duration: 1.5,
            ease: 'power3.out',
          });

          // Magnetic elements
          magneticData.forEach((data) => {
            const rect = data.el.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            const distanceX = e.clientX - centerX;
            const distanceY = e.clientY - centerY;
            const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
            
            if (distance < 50) {
              data.isHovered = true;
              gsap.to(data.el, {
                x: distanceX * 0.4,
                y: distanceY * 0.4,
                duration: 0.4,
                ease: 'power2.out',
              });
            } else if (data.isHovered) {
              data.isHovered = false;
              gsap.to(data.el, {
                x: 0,
                y: 0,
                duration: 0.8,
                ease: 'elastic.out(1, 0.3)',
              });
            }
          });
        };

        window.addEventListener('mousemove', handleGlobalMouseMove);
      }
    });

    return () => {
      lenis.destroy();
      ctx.revert(); // Cleans up all GSAP animations and ScrollTriggers
      const glow = document.getElementById('cursor-glow');
      if (glow) glow.remove();
    };
  }, [location.pathname]); // Re-run when route changes

  return null;
}
