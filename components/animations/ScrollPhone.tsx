"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, initializeGSAP } from "../../lib/gsap";
import OrbitalBackground from "./OrbitalBackground";

export default function ScrollPhone() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simple initialization without complex ScrollTrigger for now
    const section = sectionRef.current;
    const video = videoRef.current;
    const phone = phoneRef.current;
    const leftCard = leftCardRef.current;
    const rightCard = rightCardRef.current;

    if (!section || !video || !phone || !leftCard || !rightCard) return;

    // Initialize GSAP if needed
    initializeGSAP();
    
    // Check if GSAP is available
    if (typeof window === 'undefined' || !gsap || !ScrollTrigger) {
      console.warn('GSAP not available, showing static content');
      return;
    }

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      // For reduced motion, just show static content
      gsap.set([leftCard, rightCard], { opacity: 1, x: 0, filter: "none", scale: 1 });
      gsap.set(phone, { scale: 1, rotate: 0 });
      return;
    }

    // Simple ScrollTrigger setup
    try {
      const duration = video.duration || 5; // fallback duration

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=2000", // pin for 4000px of scroll - longer duration
        scrub: 1,
        pin: true,
        onUpdate: (self) => {
          const progress = self.progress;
          const time = progress * duration;
          
          // Scrub video without playing (only if video is available)
          if (video.duration > 0 && Math.abs(video.currentTime - time) > 0.03) {
            video.currentTime = time;
          }
          
          // Keep phone completely fixed - no micro-animations
          gsap.set(phone, {
            scale: 1,
            rotate: 0
          });
          
          // Parallax left card - moves from far left to center
          gsap.set(leftCard, {
            x: -200 + 200 * progress,
            opacity: 0.1 + 0.9 * progress,
            filter: `blur(${8 * (1 - progress)}px)`,
            scale: 0.8 + 0.2 * progress
          });
          
          // Parallax right card - moves from far right to center
          gsap.set(rightCard, {
            x: 200 - 200 * progress,
            opacity: 0.1 + 0.9 * progress,
            filter: `blur(${8 * (1 - progress)}px)`,
            scale: 0.8 + 0.2 * progress
          });
        }
      });
    } catch (error) {
      console.error('ScrollTrigger setup failed:', error);
    }

    // Cleanup function
    return () => {
      try {
        ScrollTrigger.getAll().forEach(trigger => {
          if (trigger.trigger === section) {
            trigger.kill();
          }
        });
      } catch (error) {
        console.error('ScrollTrigger cleanup failed:', error);
      }
    };
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative h-[500vh] bg-[#0b0d10] text-white overflow-hidden"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Orbital Background */}
        <OrbitalBackground className="z-0" />

        {/* Side Cards (Parallax) - Left Side */}
        <div 
          ref={leftCardRef} 
          className="absolute left-[2vw] top-1/2 -translate-y-1/2 w-[16vw] max-w-[280px] opacity-0 will-change-transform"
          style={{ contain: "paint" }}
        >
          <div className="space-y-4">
            {/* Card 1 - Intel App */}
            <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden bg-gradient-to-br from-blue-900/30 to-blue-700/20 backdrop-blur-sm border border-white/10">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-6">
                  <div className="w-12 h-12 bg-blue-500/40 rounded-xl mx-auto mb-3 flex items-center justify-center">
                    <svg className="w-6 h-6 text-blue-200" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1V8zm8 0a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V8zm0 4a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1v-2z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-semibold text-white mb-1">Intel Dashboard</h3>
                  <p className="text-xs text-gray-300">Enterprise Analytics</p>
                </div>
              </div>
              {/* Brand Logo */}
              <div className="absolute top-2 right-2 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold text-white">I</span>
              </div>
            </div>

            {/* Card 2 - Health App */}
            <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden bg-gradient-to-br from-green-900/30 to-green-700/20 backdrop-blur-sm border border-white/10">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-6">
                  <div className="w-12 h-12 bg-green-500/40 rounded-xl mx-auto mb-3 flex items-center justify-center">
                    <svg className="w-6 h-6 text-green-200" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-semibold text-white mb-1">Health Tracker</h3>
                  <p className="text-xs text-gray-300">Wellness Monitor</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Side Cards (Parallax) - Right Side */}
        <div 
          ref={rightCardRef} 
          className="absolute right-[2vw] top-1/2 -translate-y-1/2 w-[16vw] max-w-[280px] opacity-0 will-change-transform"
          style={{ contain: "paint" }}
        >
          <div className="space-y-4">
            {/* Card 1 - New Balance App */}
            <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden bg-gradient-to-br from-orange-900/30 to-orange-700/20 backdrop-blur-sm border border-white/10">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-6">
                  <div className="w-12 h-12 bg-orange-500/40 rounded-xl mx-auto mb-3 flex items-center justify-center">
                    <svg className="w-6 h-6 text-orange-200" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-semibold text-white mb-1">Fitness App</h3>
                  <p className="text-xs text-gray-300">Workout Tracker</p>
                </div>
              </div>
              {/* Brand Logo */}
              <div className="absolute top-2 right-2 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold text-white">NB</span>
              </div>
            </div>

            {/* Card 2 - Uber App */}
            <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden bg-gradient-to-br from-purple-900/30 to-purple-700/20 backdrop-blur-sm border border-white/10">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-6">
                  <div className="w-12 h-12 bg-purple-500/40 rounded-xl mx-auto mb-3 flex items-center justify-center">
                    <svg className="w-6 h-6 text-purple-200" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-semibold text-white mb-1">Ride Share</h3>
                  <p className="text-xs text-gray-300">Transportation</p>
                </div>
              </div>
              {/* Brand Logo */}
              <div className="absolute top-2 right-2 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold text-white">U</span>
              </div>
            </div>
          </div>
        </div>

        {/* Phone Stack - Centered and Fixed */}
        <div 
          ref={phoneRef} 
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[25vw] max-w-[450px] will-change-transform z-10"
          style={{ contain: "paint" }}
        >
          Phone Screen Content (Video)
          <div className="relative w-full aspect-[9/19.5] rounded-[3rem] overflow-hidden bg-black">
          <video
            ref={videoRef}
            src="/media/showcase/phone-video.mp4"
            muted
            playsInline
            preload="metadata"
            className="absolute inset-0 h-full w-full object-cover opacity-0"
            style={{ willChange: "transform" }}
            onLoadedData={() => {
              if (videoRef.current) {
                videoRef.current.style.opacity = "1";
              }
            }}
            onError={(e) => {
              console.warn("Video failed to load, showing fallback content");
              if (videoRef.current) {
                videoRef.current.style.display = "none";
              }
            }}
          />
            
            {/* Fallback content if video doesn't load */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900 to-blue-900 flex items-center justify-center">
              <div className="text-center text-white p-8">
                <div className="w-20 h-20 bg-white/20 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                  </svg>
                </div>
                <p className="text-sm opacity-75">Video content will appear here</p>
              </div>
            </div>
          </div>

          {/* Hand + Phone Overlay (Transparent PNG) */}
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
             <Image
               src="/media/showcase/hand-phone-overlay.webp?w=1200"
               alt="Hand holding phone"
              width={600}
              height={1200}
              priority
              className="object-contain w-full h-full"
              onError={(e) => {
                console.warn("Hand-phone overlay failed to load");
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
        </div>

        {/* Section Title */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 text-center z-10">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">
            Experience the Future
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Scroll to see how our apps transform the way you interact with technology
          </p>
        </div>
      </div>
    </section>
  );
}
