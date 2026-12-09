/*
 * Crimson Ember - Hero Section
 * Full-viewport hero with bold typography, morphing 3D geometry,
 * and minimalist magnetic particle background.
 * Color: Coral (#FF4D4F) + Amber (#FF8C42) accents
 */
import { useEffect, useState } from "react";
import { Marquee } from "./Marquee";

const SOCIAL_LINKS = [
  { label: "GH", url: "https://github.com/aditya-majhi" },
  { label: "IN", url: "https://in.linkedin.com/in/aditya-majhi-936674220" },
  { label: "EM", url: "mailto:majhi2723@gmail.com" },
];

export function HeroSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      setMousePos({ x, y });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Subtle gradient orbs for depth */}
      <div
        className="absolute right-[15%] top-[15%] w-125 h-125 rounded-full blur-[180px] opacity-6 pointer-events-none"
        style={{
          transform: `translate(${mousePos.x * 1.2}px, ${mousePos.y * 1.2}px)`,
          transition: "transform 0.5s ease-out",
          background: "radial-gradient(circle, #FF4D4F 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute left-[25%] bottom-[15%] w-87.5 h-87.5 rounded-full blur-[150px] opacity-5 pointer-events-none"
        style={{
          transform: `translate(${-mousePos.x * 0.8}px, ${-mousePos.y * 0.8}px)`,
          transition: "transform 0.6s ease-out",
          background: "radial-gradient(circle, #FF8C42 0%, transparent 70%)",
        }}
      />
      {/* Hero content */}
      <div className="relative z-10 px-6 sm:px-8 md:px-12 lg:px-20 pt-28 pb-16 lg:pr-[52%]">
        <div className="max-w-2xl">
          {/* Small label */}
          <div
            className="font-mono text-[11px] uppercase tracking-[0.3em] mb-8 opacity-0"
            style={{
              color: "rgba(255,255,255,0.4)",
              animation: "fadeUp 0.8s ease-out 0.8s forwards",
            }}
          >
            Frontend / Fullstack Developer
          </div>

          {/* Main heading */}
          <h1 className="font-display font-bold leading-[0.9] tracking-[-0.03em]">
            <span
              className="block text-[clamp(3.5rem,10vw,9rem)] text-white opacity-0"
              style={{ animation: "fadeUp 0.8s ease-out 1s forwards" }}
            >
              ADITYA
            </span>
            <span
              className="block text-[clamp(3.5rem,10vw,9rem)] text-white opacity-0"
              style={{ animation: "fadeUp 0.8s ease-out 1.15s forwards" }}
            >
              MA<span style={{ color: "#FF4D4F" }}>J</span>HI.
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="mt-10 text-base lg:text-lg max-w-xl leading-relaxed opacity-0"
            style={{
              color: "rgba(255,255,255,0.5)",
              animation: "fadeUp 0.8s ease-out 1.4s forwards",
            }}
          >
            Frontend/Fullstack developer with 2+ years shipping production React
            applications — from independent 0-to-1 builds to team-based product
            development across startups.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-wrap gap-4 mt-12 opacity-0"
            style={{ animation: "fadeUp 0.8s ease-out 1.6s forwards" }}
          >
            <a
              href="#projects"
              onClick={e => {
                e.preventDefault();
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-full text-sm font-display uppercase tracking-widest transition-all duration-300 hover:gap-5"
              style={{ backgroundColor: "#FF4D4F", color: "#ffffff" }}
            >
              See My Work
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="transition-transform group-hover:translate-x-1"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="#contact"
              onClick={e => {
                e.preventDefault();
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-sm font-display uppercase tracking-widest border transition-all duration-300 hover:border-coral hover:text-coral"
              style={{
                borderColor: "rgba(255,255,255,0.15)",
                color: "rgba(255,255,255,0.7)",
              }}
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
      {/* Social sidebar */}
      <div className="fixed left-6 bottom-8 z-40 hidden md:flex flex-col gap-5">
        {SOCIAL_LINKS.map(social => (
          <a
            key={social.label}
            href={social.url}
            className="font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 hover:text-coral"
            style={{ color: "rgba(255,255,255,0.3)" }}
          >
            {social.label}
          </a>
        ))}
      </div>
      {/* Marquee at bottom */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden py-4 border-t border-white/5">
        <Marquee
          text="REACT  •  TYPESCRIPT  •  NEXT.JS  •  NODE.JS  •  FLASK  •  REDUX  •  MONGODB  •  POSTGRESQL  •  TAILWIND CSS"
          className="font-display text-[11px] uppercase tracking-[0.3em] opacity-40"
          speed={40}
        />
      </div>
      {/* Scroll indicator */}
      <div
        className="absolute bottom-20 right-8 z-30 flex flex-col items-center gap-2 opacity-0"
        style={{ animation: "fadeUp 0.8s ease-out 2s forwards" }}
      >
        <span
          className="font-mono text-[9px] uppercase tracking-[0.3em]"
          style={{ color: "rgba(255,255,255,0.3)" }}
        >
          Scroll
        </span>
        <div
          className="w-px h-8 relative overflow-hidden"
          style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
        >
          <div
            className="absolute top-0 left-0 w-full h-1/2"
            style={{
              backgroundColor: "#FF4D4F",
              animation: "marquee 1.5s ease-in-out infinite",
            }}
          />
        </div>
      </div>
    </section>
  );
}
