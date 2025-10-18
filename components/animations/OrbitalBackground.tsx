"use client";

import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";

interface OrbitalBackgroundProps {
  className?: string;
}

export default function OrbitalBackground({ className = "" }: OrbitalBackgroundProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const particlesRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const particlesContainer = particlesRef.current;
    
    if (!svg || !particlesContainer) return;

    // Check if GSAP is available
    if (typeof window === 'undefined' || !gsap) {
      console.warn('GSAP not available for OrbitalBackground, showing static content');
      // Show static orbital paths
      const orbitalPaths = [
        { radius: 120, strokeWidth: 1, opacity: 0.1, dashArray: "5,10" },
        { radius: 200, strokeWidth: 1, opacity: 0.15, dashArray: "8,15" },
        { radius: 300, strokeWidth: 1, opacity: 0.2, dashArray: "10,20" },
        { radius: 400, strokeWidth: 1, opacity: 0.1, dashArray: "12,25" },
      ];

      orbitalPaths.forEach((orbit) => {
        const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        circle.setAttribute("cx", "50%");
        circle.setAttribute("cy", "50%");
        circle.setAttribute("r", orbit.radius.toString());
        circle.setAttribute("fill", "none");
        circle.setAttribute("stroke", "#3b82f6");
        circle.setAttribute("stroke-width", orbit.strokeWidth.toString());
        circle.setAttribute("stroke-dasharray", orbit.dashArray);
        circle.setAttribute("opacity", orbit.opacity.toString());
        svg.appendChild(circle);
      });
      return;
    }

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      // For reduced motion, show static orbital paths without animation
      const orbitalPaths = [
        { radius: 120, strokeWidth: 1, opacity: 0.1, dashArray: "5,10" },
        { radius: 200, strokeWidth: 1, opacity: 0.15, dashArray: "8,15" },
        { radius: 300, strokeWidth: 1, opacity: 0.2, dashArray: "10,20" },
        { radius: 400, strokeWidth: 1, opacity: 0.1, dashArray: "12,25" },
      ];

      orbitalPaths.forEach((orbit) => {
        const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        circle.setAttribute("cx", "50%");
        circle.setAttribute("cy", "50%");
        circle.setAttribute("r", orbit.radius.toString());
        circle.setAttribute("fill", "none");
        circle.setAttribute("stroke", "#3b82f6");
        circle.setAttribute("stroke-width", orbit.strokeWidth.toString());
        circle.setAttribute("stroke-dasharray", orbit.dashArray);
        circle.setAttribute("opacity", orbit.opacity.toString());
        svg.appendChild(circle);
      });
      return;
    }

    // Create orbital paths
    const orbitalPaths = [
      { radius: 120, strokeWidth: 1, opacity: 0.1, dashArray: "5,10" },
      { radius: 200, strokeWidth: 1, opacity: 0.15, dashArray: "8,15" },
      { radius: 300, strokeWidth: 1, opacity: 0.2, dashArray: "10,20" },
      { radius: 400, strokeWidth: 1, opacity: 0.1, dashArray: "12,25" },
    ];

    // Create orbital circles
    orbitalPaths.forEach((orbit, index) => {
      const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      circle.setAttribute("cx", "50%");
      circle.setAttribute("cy", "50%");
      circle.setAttribute("r", orbit.radius.toString());
      circle.setAttribute("fill", "none");
      circle.setAttribute("stroke", "#3b82f6");
      circle.setAttribute("stroke-width", orbit.strokeWidth.toString());
      circle.setAttribute("stroke-dasharray", orbit.dashArray);
      circle.setAttribute("opacity", orbit.opacity.toString());
      circle.setAttribute("class", "orbital-path");
      svg.appendChild(circle);
    });

    // Create particles
    const particleCounts = [3, 4, 5, 4]; // particles per orbit
    const particles: SVGCircleElement[] = [];

    orbitalPaths.forEach((orbit, orbitIndex) => {
      for (let i = 0; i < particleCounts[orbitIndex]; i++) {
        const particle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        particle.setAttribute("r", "3");
        particle.setAttribute("fill", "#60a5fa");
        particle.setAttribute("opacity", "0.6");
        particle.setAttribute("class", "orbital-particle");
        
        // Calculate initial position
        const angle = (i / particleCounts[orbitIndex]) * Math.PI * 2;
        const x = 50 + (orbit.radius / 4) * Math.cos(angle);
        const y = 50 + (orbit.radius / 4) * Math.sin(angle);
        
        particle.setAttribute("cx", `${x}%`);
        particle.setAttribute("cy", `${y}%`);
        
        particles.push(particle);
        particlesContainer.appendChild(particle);
      }
    });

    // Animate orbital paths rotation
    try {
      const orbitalPathsElements = svg.querySelectorAll(".orbital-path");
      orbitalPathsElements.forEach((path, index) => {
        const rotationSpeed = 0.5 + (index * 0.2); // Slower for outer rings
        gsap.to(path, {
          rotation: 360,
          duration: 20 / rotationSpeed,
          ease: "none",
          repeat: -1,
          transformOrigin: "50% 50%"
        });
      });

      // Animate particles
      particles.forEach((particle, index) => {
        const orbitIndex = Math.floor(index / 4); // Determine which orbit
        const particleIndex = index % 4;
        const orbit = orbitalPaths[orbitIndex];
        const rotationSpeed = 0.5 + (orbitIndex * 0.2);
        
        gsap.to(particle, {
          rotation: 360,
          duration: 20 / rotationSpeed,
          ease: "none",
          repeat: -1,
          transformOrigin: "50% 50%",
          delay: (particleIndex / 4) * (20 / rotationSpeed) // Stagger particles
        });
      });

      // Subtle glow animation
      gsap.to(particles, {
        opacity: 0.3,
        duration: 2,
        ease: "power2.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.1
      });
    } catch (error) {
      console.error('OrbitalBackground animation failed:', error);
    }

    return () => {
      // Cleanup
      try {
        if (gsap) {
          gsap.killTweensOf([".orbital-path", ".orbital-particle"]);
        }
      } catch (error) {
        console.error('OrbitalBackground cleanup failed:', error);
      }
    };
  }, []);

  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`}>
      <svg
        ref={svgRef}
        className="w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <g ref={particlesRef} filter="url(#glow)" />
      </svg>
    </div>
  );
}
