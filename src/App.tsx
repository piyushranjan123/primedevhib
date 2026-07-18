/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Navigation from "./components/Navigation";
import HeroSection from "./components/HeroSection";
import SpeakersSection from "./components/SpeakersSection";
import ScheduleSection from "./components/ScheduleSection";
import TicketsSection from "./components/TicketsSection";
import LiveStreamSection from "./components/LiveStreamSection";

import { FAQS } from "./data";
import { Ticket, SpeakerProposal, ChatMessage, LivePoll } from "./types";
import { Sparkles, ArrowUpRight, HelpCircle, ChevronDown, CheckCircle, Code, Shield, Layers, Users } from "lucide-react";

export default function App() {
  // Theme state
  const [themePreset, setThemePreset] = useState<"cyber" | "swiss" | "sunset">(() => {
    try {
      const saved = localStorage.getItem("pdh_theme_preset");
      return (saved as "cyber" | "swiss" | "sunset") || "cyber";
    } catch {
      return "cyber";
    }
  });

  // Current tab state: home, speakers, schedule, tickets, stream
  const [currentTab, setCurrentTab] = useState<string>("home");

  // Sync state write to localStorage
  useEffect(() => {
    localStorage.setItem("pdh_theme_preset", themePreset);
  }, [themePreset]);

  const getThemeVariables = () => {
    switch (themePreset) {
      case "swiss":
        return {
          "--color-brand-neon": "#a1a1aa", // Silver-Zinc 400
          "--color-brand-cyan": "#ffffff", // Pure White
          "--color-brand-magenta": "#f4f4f5", // Zinc 100
          "--color-brand-dark": "#09090b", // Zinc 950
          "--color-brand-darker": "#000000", // Full Black
          "--font-display": '"Inter", sans-serif',
        } as React.CSSProperties;
      case "sunset":
        return {
          "--color-brand-neon": "#f59e0b", // Warm Amber-500
          "--color-brand-cyan": "#ea580c", // Vibrant Orange-600
          "--color-brand-magenta": "#ec4899", // Sunset Pink-500
          "--color-brand-dark": "#1e1b4b", // Deep Indigo-950
          "--color-brand-darker": "#0c0a25", // Dark Midnight Sunset
          "--font-display": '"Space Grotesk", sans-serif',
        } as React.CSSProperties;
      case "cyber":
      default:
        return {
          "--color-brand-neon": "#39FF14",
          "--color-brand-cyan": "#00F5FF",
          "--color-brand-magenta": "#FF007F",
          "--color-brand-dark": "#0D0F12",
          "--color-brand-darker": "#050608",
          "--font-display": '"Space Grotesk", sans-serif',
        } as React.CSSProperties;
    }
  };

  // Load ticket state from localStorage
  const [activeTicket, setActiveTicket] = useState<Ticket | null>(() => {
    try {
      const saved = localStorage.getItem("pdh_active_ticket");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Load speaker proposals
  const [proposals, setProposals] = useState<SpeakerProposal[]>(() => {
    try {
      const saved = localStorage.getItem("pdh_proposals");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Load user custom bookmarked agenda session ids
  const [myAgenda, setMyAgenda] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("pdh_my_agenda");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Load/initialize live stream polls
  const [polls, setPolls] = useState<LivePoll[]>(() => {
    try {
      const saved = localStorage.getItem("pdh_polls");
      if (saved) return JSON.parse(saved);
    } catch {}

    // Fallback preset active polls
    return [
      {
        id: "poll-1",
        question: "Which PrimeDevHub tech track are you most excited to watch live?",
        options: [
          { text: "Frontend & UI (React 19 & Tailwind v4)", votes: 342 },
          { text: "Backend & Infra (Edge Workers & DBs)", votes: 219 },
          { text: "AI & Autonomous Developer Agents", votes: 418 },
          { text: "Dev Culture & Mental Wellness", votes: 165 },
        ],
      },
      {
        id: "poll-2",
        question: "What is your team's primary choice for edge data layers in 2026?",
        options: [
          { text: "Relational Cloud SQL (Drizzle / PostgreSQL)", votes: 294 },
          { text: "Local-First SQLite Sandboxes (CRDTs)", votes: 153 },
          { text: "Cloud NoSQL Stores (Firebase / Firestore)", votes: 382 },
          { text: "Serverless KV Cache layers (Redis)", votes: 98 },
        ],
      }
    ];
  });

  // Live stream chat messages
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    // Standard initial greeting comments in feed
    return [
      {
        id: "init-1",
        senderName: "NycBroadcast_Staff",
        senderType: "staff",
        message: "SYSTEM // Connected to NY-1 streaming servers. Active chat sandbox is ready.",
        timestamp: "09:00:15 AM",
      },
      {
        id: "init-2",
        senderName: "BrooklynDev_82",
        senderType: "attendee",
        message: "So hyped to be watching online from Brooklyn! Let's goooo!",
        timestamp: "09:05:42 AM",
      },
      {
        id: "init-3",
        senderName: "Sarah_E",
        senderType: "speaker",
        message: "Good morning everyone! Looking forward to discussing SVG animations on Day 2!",
        timestamp: "09:12:10 AM",
      },
      {
        id: "init-4",
        senderName: "VercelFanatic",
        senderType: "vip",
        message: "Anyone else here excited for the Rust compilation speedups in CSS templates?",
        timestamp: "09:20:01 AM",
      },
    ];
  });

  // FAQ Expand state
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null);

  // Sync state writes to localStorage
  useEffect(() => {
    if (activeTicket) {
      localStorage.setItem("pdh_active_ticket", JSON.stringify(activeTicket));
    } else {
      localStorage.removeItem("pdh_active_ticket");
    }
  }, [activeTicket]);

  useEffect(() => {
    localStorage.setItem("pdh_proposals", JSON.stringify(proposals));
  }, [proposals]);

  useEffect(() => {
    localStorage.setItem("pdh_my_agenda", JSON.stringify(myAgenda));
  }, [myAgenda]);

  useEffect(() => {
    localStorage.setItem("pdh_polls", JSON.stringify(polls));
  }, [polls]);

  // Methods
  const handleClaimTicket = (ticket: Ticket) => {
    setActiveTicket(ticket);
  };

  const handleResetTicket = () => {
    setActiveTicket(null);
  };

  const handleToggleAgenda = (sessionId: string) => {
    setMyAgenda((prev) =>
      prev.includes(sessionId)
        ? prev.filter((id) => id !== sessionId)
        : [...prev, sessionId]
    );
  };

  const handleAddProposal = (form: Omit<SpeakerProposal, "id" | "status" | "submittedAt">) => {
    const newProposal: SpeakerProposal = {
      ...form,
      id: "prop-" + Date.now(),
      status: "pending",
      submittedAt: new Date().toISOString(),
    };
    setProposals((prev) => [newProposal, ...prev]);
  };

  const handleVotePoll = (pollId: string, optionIndex: number) => {
    setPolls((prev) =>
      prev.map((poll) => {
        if (poll.id !== pollId) return poll;
        if (poll.userVotedIndex !== undefined) return poll; // already voted

        return {
          ...poll,
          userVotedIndex: optionIndex,
          options: poll.options.map((opt, idx) =>
            idx === optionIndex ? { ...opt, votes: opt.votes + 1 } : opt
          ),
        };
      })
    );
  };

  const handleAddChatMessage = (msg: Omit<ChatMessage, "id" | "timestamp">) => {
    const timestamp = new Date().toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });

    const newMsg: ChatMessage = {
      ...msg,
      id: "msg-" + Date.now() + Math.random().toString(36).substring(2, 5),
      timestamp,
    };

    setChatMessages((prev) => [...prev.slice(-40), newMsg]); // Keep last 40 comments
  };

  return (
    <div
      className={`min-h-screen bg-brand-darker text-white font-sans selection:bg-brand-magenta selection:text-white flex flex-col theme-${themePreset}`}
      style={getThemeVariables()}
    >
      <style>{`
        .theme-cyber {
          background-image: radial-gradient(rgba(0, 245, 255, 0.04) 1px, transparent 1px);
          background-size: 24px 24px;
        }
        .theme-swiss {
          background-image: linear-gradient(to right, rgba(255,255,255,0.012) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.012) 1px, transparent 1px);
          background-size: 40px 40px;
        }
        .theme-sunset {
          background-image: radial-gradient(circle at 50% 30%, rgba(236, 72, 153, 0.05) 0%, rgba(234, 88, 12, 0.02) 50%, transparent 100%);
        }
      `}</style>

      {/* Interactive Template Switcher Utility Bar */}
      <div className="bg-black/95 border-b border-zinc-900 text-xs py-2 px-4 flex flex-col sm:flex-row items-center justify-between gap-2.5 z-50 relative font-mono">
        <div className="flex items-center space-x-2 text-zinc-400">
          <span className="inline-flex h-1.5 w-1.5 rounded-full bg-brand-cyan animate-pulse"></span>
          <span className="uppercase text-[10px] tracking-widest font-bold">ACTIVE DESIGN TEMPLATE:</span>
          <span className="text-zinc-500 text-[10px] hidden md:inline">Select a world-class preset to instantly repaint summit visual system</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <button
            id="preset-cyber-btn"
            onClick={() => setThemePreset("cyber")}
            className={`px-3 py-1 text-[10px] rounded font-bold tracking-wider transition-all duration-150 ${
              themePreset === "cyber"
                ? "bg-brand-magenta text-white border border-brand-magenta shadow-[0_0_8px_rgba(255,0,127,0.4)] cursor-default"
                : "text-zinc-400 bg-zinc-900/60 border border-zinc-800 hover:text-white cursor-pointer"
            }`}
          >
            CYBER NEO (DEFAULT)
          </button>
          <button
            id="preset-swiss-btn"
            onClick={() => setThemePreset("swiss")}
            className={`px-3 py-1 text-[10px] rounded font-bold tracking-wider transition-all duration-150 ${
              themePreset === "swiss"
                ? "bg-white text-black border border-white cursor-default"
                : "text-zinc-400 bg-zinc-900/60 border border-zinc-800 hover:text-white cursor-pointer"
            }`}
          >
            SWISS MINIMAL
          </button>
          <button
            id="preset-sunset-btn"
            onClick={() => setThemePreset("sunset")}
            className={`px-3 py-1 text-[10px] rounded font-bold tracking-wider transition-all duration-150 ${
              themePreset === "sunset"
                ? "bg-gradient-to-r from-orange-500 to-pink-500 text-white border border-transparent cursor-default"
                : "text-zinc-400 bg-zinc-900/60 border border-zinc-800 hover:text-white cursor-pointer"
            }`}
          >
            SUNSET BRUTALIST
          </button>
        </div>
      </div>
      
      {/* Navigation */}
      <Navigation
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        hasTicket={!!activeTicket}
      />

      {/* Main Tab Render Switch */}
      <main className="flex-grow">
        {currentTab === "home" && (
          <div className="space-y-12 pb-16">
            
            {/* Hero Banner Section */}
            <HeroSection
              onRegisterClick={() => setCurrentTab("tickets")}
              onExploreSpeakers={() => setCurrentTab("speakers")}
              onAccessStream={() => setCurrentTab("stream")}
              hasTicket={!!activeTicket}
            />

            {/* NY Core Experience Bento Info Block */}
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                
                {/* Bento Card 1 */}
                <div className="rounded-xl border border-zinc-850 bg-brand-dark p-6 text-left relative overflow-hidden group">
                  <div className="absolute -top-10 -right-10 h-24 w-24 rounded-full bg-brand-cyan/5 blur-xl group-hover:scale-150 transition-transform duration-500" />
                  <Code className="h-6 w-6 text-brand-cyan mb-4" />
                  <h3 className="font-display text-lg font-bold text-white uppercase tracking-wider">CUTTING-EDGE STACKS</h3>
                  <p className="font-sans text-xs text-zinc-400 mt-2 leading-relaxed">
                    Explore browser graphics, WebAssembly speeds, edge routing topologies, and advanced CSS specifications shaping standard UI frameworks.
                  </p>
                </div>

                {/* Bento Card 2 */}
                <div className="rounded-xl border border-zinc-850 bg-brand-dark p-6 text-left relative overflow-hidden group">
                  <div className="absolute -top-10 -right-10 h-24 w-24 rounded-full bg-brand-magenta/5 blur-xl group-hover:scale-150 transition-transform duration-500" />
                  <Layers className="h-6 w-6 text-brand-magenta mb-4" />
                  <h3 className="font-display text-lg font-bold text-white uppercase tracking-wider">NYC VIRTUAL HUB</h3>
                  <p className="font-sans text-xs text-zinc-400 mt-2 leading-relaxed">
                    Broadcasting live from Manhattan, New York. Connect to multiple high-fidelity streaming servers, chat in real-time, and download slide assets.
                  </p>
                </div>

                {/* Bento Card 3 */}
                <div className="rounded-xl border border-zinc-850 bg-brand-dark p-6 text-left relative overflow-hidden group">
                  <div className="absolute -top-10 -right-10 h-24 w-24 rounded-full bg-brand-neon/5 blur-xl group-hover:scale-150 transition-transform duration-500" />
                  <Users className="h-6 w-6 text-brand-neon mb-4" />
                  <h3 className="font-display text-lg font-bold text-white uppercase tracking-wider">CRAFT & CULTURE</h3>
                  <p className="font-sans text-xs text-zinc-400 mt-2 leading-relaxed">
                    Inspired by the vibrant spirit of RenderATL, we highlight the developer. We bridge tech knowledge with music, humor, and digital community.
                  </p>
                </div>

              </div>
            </div>

            {/* Call For Papers Promo Banner */}
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="rounded-xl border border-zinc-800 bg-gradient-to-r from-zinc-900 via-brand-dark to-black p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 text-left relative overflow-hidden">
                <div className="space-y-2">
                  <div className="inline-flex items-center space-x-2 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 px-3 py-1 text-[10px] font-mono text-brand-cyan uppercase tracking-wider">
                    <Sparkles className="h-3 w-3" />
                    <span>Call For Speakers Open</span>
                  </div>
                  <h3 className="font-display text-2xl font-black text-white uppercase">WANT TO SHAPE THE CODES AT PRIMEDEVHUB?</h3>
                  <p className="font-sans text-xs text-zinc-400 max-w-2xl leading-relaxed">
                    Our Call for Papers is open for online sessions! Submit abstracts focusing on WebAssembly integrations, React Server paradigms, CSS design patterns, or engineering team wellness.
                  </p>
                </div>

                <button
                  id="home-apply-speaker-btn"
                  onClick={() => {
                    setCurrentTab("speakers");
                    // Wait a frame and simulate clicking the CFP toggle
                    setTimeout(() => {
                      const btn = document.getElementById("cfp-toggle-btn");
                      if (btn && btn.textContent?.includes("BE A SPEAKER")) {
                        btn.click();
                      }
                    }, 50);
                  }}
                  className="rounded bg-brand-cyan px-5 py-3 font-display text-xs font-bold tracking-wider text-black transition-transform hover:scale-105 active:scale-95 flex items-center space-x-1.5 whitespace-nowrap focus:outline-none"
                >
                  <span>APPLY TO SPEAK</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Expandable FAQs Block */}
            <div className="mx-auto max-w-3xl px-4 sm:px-6">
              <div className="text-center mb-8">
                <div className="flex items-center justify-center space-x-2 text-brand-magenta font-mono text-xs uppercase tracking-widest">
                  <HelpCircle className="h-4 w-4" />
                  <span>FAQ</span>
                </div>
                <h3 className="font-display text-3xl font-black text-white uppercase mt-2">QUESTIONS CONSOLE</h3>
              </div>

              <div className="space-y-4 text-left">
                {FAQS.map((faq, idx) => {
                  const isExpanded = expandedFaqIndex === idx;
                  return (
                    <div
                      key={idx}
                      className="rounded-lg border border-zinc-850 bg-brand-dark/50 overflow-hidden"
                    >
                      <button
                        id={`faq-toggle-${idx}`}
                        onClick={() => setExpandedFaqIndex(isExpanded ? null : idx)}
                        className="w-full flex items-center justify-between p-4 font-display text-sm font-bold text-white hover:text-brand-cyan transition-colors focus:outline-none text-left"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown className={`h-4 w-4 text-zinc-500 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`} />
                      </button>
                      
                      {isExpanded && (
                        <div className="p-4 border-t border-zinc-850 bg-zinc-950/40 text-xs text-zinc-400 leading-relaxed font-sans">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Simulated Premium Sponsors row */}
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">
              <div className="border-t border-zinc-850 pt-8 text-center space-y-4">
                <span className="font-mono text-[9px] font-bold tracking-widest text-zinc-600 uppercase">// PLATINUM WEB STEWARD PARTNERS</span>
                <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 opacity-40 hover:opacity-75 transition-opacity duration-300">
                  <span className="font-display font-black text-lg tracking-wider text-white">GOOGLE</span>
                  <span className="font-display font-black text-lg tracking-wider text-white">VERCEL</span>
                  <span className="font-display font-black text-lg tracking-wider text-white">STRIPE</span>
                  <span className="font-display font-black text-lg tracking-wider text-white">GITHUB</span>
                  <span className="font-display font-black text-lg tracking-wider text-white">CLERK</span>
                </div>
              </div>
            </div>

          </div>
        )}

        {currentTab === "speakers" && (
          <SpeakersSection
            proposals={proposals}
            onAddProposal={handleAddProposal}
          />
        )}

        {currentTab === "schedule" && (
          <ScheduleSection
            myAgenda={myAgenda}
            onToggleAgenda={handleToggleAgenda}
          />
        )}

        {currentTab === "tickets" && (
          <TicketsSection
            activeTicket={activeTicket}
            onClaimTicket={handleClaimTicket}
            onResetTicket={handleResetTicket}
            onGoToStream={() => setCurrentTab("stream")}
          />
        )}

        {currentTab === "stream" && (
          <LiveStreamSection
            activeTicket={activeTicket}
            onGoToTickets={() => setCurrentTab("tickets")}
            chatMessages={chatMessages}
            onAddChatMessage={handleAddChatMessage}
            polls={polls}
            onVotePoll={handleVotePoll}
          />
        )}
      </main>

      {/* Footer Area */}
      <footer className="border-t border-zinc-800 bg-zinc-950 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          
          <div className="space-y-1">
            <span className="font-display font-black text-sm text-white">PRIME<span className="text-brand-magenta">DEV</span>HUB</span>
            <p className="font-sans text-[11px] text-zinc-500">NY.USA based online summit. Delivering raw tech craft across standard edge networks.</p>
          </div>

          <div className="font-mono text-[10px] text-zinc-600 tracking-wider">
            © 2026 PRIMEDEVHUB. ALL REPOSITORIES INJECTED WITH DESIGN DEV CRAFT.
          </div>

        </div>
      </footer>

    </div>
  );
}
