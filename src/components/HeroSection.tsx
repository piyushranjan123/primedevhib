/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { ArrowRight, Play, Calendar, ShieldCheck, Cpu, MessageSquare } from "lucide-react";

interface HeroSectionProps {
  onRegisterClick: () => void;
  onExploreSpeakers: () => void;
  onAccessStream: () => void;
  hasTicket: boolean;
}

export default function HeroSection({ onRegisterClick, onExploreSpeakers, onAccessStream, hasTicket }: HeroSectionProps) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // Conference target: October 29, 2026 at 09:00:00 AM EST (America/New_York)
    const targetDate = new Date("2026-10-29T09:00:00-04:00").getTime();

    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const highlights = [
    { text: "REACT v19 & TAILWIND v4", color: "text-brand-cyan" },
    { text: "8+ WORLD-CLASS SPEAKERS", color: "text-brand-neon" },
    { text: "LIVE STAGED BROADCASTS", color: "text-brand-magenta" },
    { text: "INTERACTIVE POLLS & CHAT", color: "text-white" },
    { text: "CALL FOR PROPOSALS OPEN", color: "text-brand-neon" },
  ];

  return (
    <section className="relative overflow-hidden bg-brand-darker py-16 lg:py-24">
      {/* Visual background grids & neon glows */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-magenta/10 via-brand-dark/20 to-brand-darker pointer-events-none" />
      <div className="absolute -top-40 -left-40 h-[400px] w-[400px] rounded-full bg-brand-cyan/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 -right-40 h-[400px] w-[400px] rounded-full bg-brand-magenta/5 blur-[120px] pointer-events-none" />
      
      {/* Decorative NY skyline graphic pattern or retro lines */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Ticker Row */}
        <div className="mb-10 overflow-hidden py-3 border-y border-zinc-800 bg-zinc-900/40 backdrop-blur-sm relative">
          <div className="flex whitespace-nowrap animate-[marquee_25s_linear_infinite] space-x-12">
            {[...highlights, ...highlights, ...highlights].map((hl, index) => (
              <span key={index} className="inline-flex items-center space-x-2 font-mono text-[11px] font-bold tracking-widest">
                <span className="text-zinc-600">//</span>
                <span className={hl.color}>{hl.text}</span>
              </span>
            ))}
          </div>
          {/* Custom style to inject keyframes inside page */}
          <style dangerouslySetInnerHTML={{__html: `
            @keyframes marquee {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-33.33%); }
            }
          `}} />
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Main Copy Area */}
          <div className="text-left lg:col-span-7">
            <div className="inline-flex items-center space-x-2.5 rounded-full border border-brand-magenta/40 bg-brand-magenta/5 px-4 py-1.5 mb-6">
              <span className="h-2 w-2 rounded-full bg-brand-magenta animate-ping" />
              <span className="font-mono text-xs font-semibold tracking-widest text-brand-magenta">NEW YORK, NY // ONLINE WEBCAST</span>
            </div>

            <h1 className="font-display text-5xl font-black tracking-tight text-white sm:text-7xl lg:text-8xl uppercase leading-[0.9]">
              THE FUTURE <br />
              OF WEB <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-brand-magenta to-brand-neon">
                DEV CRAFT
              </span>
            </h1>

            <p className="mt-6 max-w-lg font-sans text-base text-zinc-400 sm:text-lg leading-relaxed">
              PrimeDevHub is a high-octane virtual developer summit broadcasting live from New York City. Gather with elite web practitioners, AI engineers, and UI artisans for deep-dives into edge-native stacks.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              {hasTicket ? (
                <button
                  id="hero-stream-btn"
                  onClick={onAccessStream}
                  className="inline-flex items-center justify-center space-x-2.5 rounded-md bg-brand-neon px-6 py-4.5 font-display text-sm font-bold tracking-wider text-black transition-transform hover:scale-105 active:scale-95 focus:outline-none shadow-[0_0_20px_rgba(57,255,20,0.2)]"
                >
                  <Play className="h-4.5 w-4.5 fill-black" />
                  <span>ACCESS LIVE STREAM</span>
                </button>
              ) : (
                <button
                  id="hero-register-btn"
                  onClick={onRegisterClick}
                  className="inline-flex items-center justify-center space-x-2.5 rounded-md bg-brand-magenta px-6 py-4.5 font-display text-sm font-bold tracking-wider text-white transition-transform hover:scale-105 active:scale-95 focus:outline-none shadow-[0_0_20px_rgba(255,0,127,0.2)]"
                >
                  <span>CLAIM YOUR TICKET</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
              
              <button
                id="hero-speakers-btn"
                onClick={onExploreSpeakers}
                className="inline-flex items-center justify-center space-x-2.5 rounded-md border border-zinc-700 bg-zinc-900/50 hover:bg-zinc-900 px-6 py-4.5 font-display text-sm font-bold tracking-wider text-white transition-colors duration-200"
              >
                <span>EXPLORE SPEAKERS</span>
              </button>
            </div>
          </div>

          {/* Countdown & Bento Column */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Live Countdown Card */}
            <div className="rounded-xl border border-zinc-800 bg-brand-dark p-6 shadow-2xl relative overflow-hidden scanline-effect">
              <div className="absolute top-0 right-0 rounded-bl bg-zinc-900 border-l border-b border-zinc-800 px-3 py-1">
                <span className="font-mono text-[9px] tracking-widest text-brand-neon">SECURE FEED</span>
              </div>
              
              <p className="font-mono text-[10px] font-bold tracking-widest text-zinc-500 mb-4 uppercase">
                // TRANSMISSION COUNTDOWN
              </p>

              <div className="grid grid-cols-4 gap-2 text-center">
                <div className="rounded-lg bg-zinc-900/90 p-3 border border-zinc-800/80">
                  <div className="font-display text-3xl font-bold text-white sm:text-4xl">
                    {String(timeLeft.days).padStart(2, "0")}
                  </div>
                  <div className="font-mono text-[9px] tracking-wider text-zinc-500 uppercase mt-1">DAYS</div>
                </div>
                <div className="rounded-lg bg-zinc-900/90 p-3 border border-zinc-800/80">
                  <div className="font-display text-3xl font-bold text-brand-magenta sm:text-4xl">
                    {String(timeLeft.hours).padStart(2, "0")}
                  </div>
                  <div className="font-mono text-[9px] tracking-wider text-zinc-500 uppercase mt-1">HOURS</div>
                </div>
                <div className="rounded-lg bg-zinc-900/90 p-3 border border-zinc-800/80">
                  <div className="font-display text-3xl font-bold text-brand-cyan sm:text-4xl">
                    {String(timeLeft.minutes).padStart(2, "0")}
                  </div>
                  <div className="font-mono text-[9px] tracking-wider text-zinc-500 uppercase mt-1">MINS</div>
                </div>
                <div className="rounded-lg bg-zinc-900/90 p-3 border border-zinc-800/80">
                  <div className="font-display text-3xl font-bold text-brand-neon sm:text-4xl animate-pulse">
                    {String(timeLeft.seconds).padStart(2, "0")}
                  </div>
                  <div className="font-mono text-[9px] tracking-wider text-zinc-500 uppercase mt-1">SECS</div>
                </div>
              </div>
              
              <div className="mt-4 border-t border-zinc-800/80 pt-4 flex items-center justify-between font-mono text-[11px] text-zinc-400">
                <span>STAGE STATUS: <span className="text-brand-neon font-semibold">STANDBY</span></span>
                <span>NYC TIME ZONE: <span className="text-white">EST (UTC-4)</span></span>
              </div>
            </div>

            {/* Quick Feature Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-4 backdrop-blur-sm">
                <Cpu className="h-5 w-5 text-brand-cyan mb-2" />
                <h4 className="font-display text-xs font-bold tracking-wider text-white uppercase">8+ Tech Sessions</h4>
                <p className="font-sans text-[11px] text-zinc-500 mt-1">Serverless, React 19, agents orchestrations, and web performance pipelines.</p>
              </div>

              <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-4 backdrop-blur-sm">
                <MessageSquare className="h-5 w-5 text-brand-magenta mb-2" />
                <h4 className="font-display text-xs font-bold tracking-wider text-white uppercase">Live Chat Sandbox</h4>
                <p className="font-sans text-[11px] text-zinc-500 mt-1">Chat live with global developers, speaker Q&A, and community-wide polls.</p>
              </div>

              <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-4 backdrop-blur-sm">
                <Calendar className="h-5 w-5 text-brand-neon mb-2" />
                <h4 className="font-display text-xs font-bold tracking-wider text-white uppercase">Oct 29 & 30</h4>
                <p className="font-sans text-[11px] text-zinc-500 mt-1">Two full days of streaming content with live playback and resource decks.</p>
              </div>

              <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-4 backdrop-blur-sm">
                <ShieldCheck className="h-5 w-5 text-white mb-2" />
                <h4 className="font-display text-xs font-bold tracking-wider text-white uppercase">Interactive Tickets</h4>
                <p className="font-sans text-[11px] text-zinc-500 mt-1">Custom pass generator with wallet integration and stream auth keys.</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
