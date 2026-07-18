/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState, useEffect, useRef } from "react";
import { Ticket, ChatMessage, LivePoll } from "../types";
import { SPEAKERS, SESSIONS } from "../data";
import { Send, Lock, Radio, Tv, MessageSquare, HelpCircle, BarChart3, Users, Volume2, Maximize2, Sparkles, Check, ChevronRight } from "lucide-react";

interface LiveStreamSectionProps {
  activeTicket: Ticket | null;
  onGoToTickets: () => void;
  chatMessages: ChatMessage[];
  onAddChatMessage: (msg: Omit<ChatMessage, "id" | "timestamp">) => void;
  polls: LivePoll[];
  onVotePoll: (pollId: string, optionIndex: number) => void;
}

export default function LiveStreamSection({
  activeTicket,
  onGoToTickets,
  chatMessages,
  onAddChatMessage,
  polls,
  onVotePoll,
}: LiveStreamSectionProps) {
  const [activeStage, setActiveStage] = useState<"Empire Stage" | "Broadway Stage" | "Brooklyn Lounge">("Empire Stage");
  const [activeTab, setActiveTab] = useState<"chat" | "qa" | "polls">("chat");
  const [typedMessage, setTypedMessage] = useState("");
  const [typedQa, setTypedQa] = useState("");
  const [qaSubmitted, setQaSubmitted] = useState(false);
  const [userQuestions, setUserQuestions] = useState<string[]>([]);
  
  // Video player controls state
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll chat to bottom when message arrives
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  // Find active session for current stage
  // Day 1/2 is mocked, we will grab the first matching session for this stage
  const currentSession = SESSIONS.find((s) => s.stage === activeStage) || SESSIONS[0];
  const currentSpeaker = SPEAKERS.find((sp) => sp.id === currentSession.speakerId) || SPEAKERS[0];

  // List of simulated messages related to the active speaker/track
  const botCommentsByTrack: Record<string, string[]> = {
    "Frontend & UI": [
      "Wait, Tailwind v4 compiles with Rust? That is actually insane speed.",
      "Are we finally done with complex config files?",
      "React 19 server actions are a absolute game changer for our stack.",
      "The layout animations on these slides look incredible.",
      "CSS container queries are so well supported now. Love this!",
      "Anyone else tried edge rendering on production?",
      "Una Kravets is explaining this perfectly.",
      "Is fluid typography standard now in modern frameworks?",
    ],
    "Backend & Infra": [
      "Kelsey Hightower dropping absolute truth bombs as always.",
      "Kubernetes really has matured to the point where it is invisible.",
      "Edge DB replication latency is the real bottleneck right now.",
      "Are we talking about WebAssembly in edge node workers?",
      "Instant Edge compilation is perfect for hot-path services.",
      "WebAssembly vs JS in Node... JS is still so optimized though.",
      "This infrastructure layout is beautiful.",
      "I need to refactor our serverless functions immediately.",
    ],
    "AI & Agents": [
      "Autonomous coding agents? I am excited and terrified haha.",
      "Shawn Wang is completely right about agentic execution.",
      "The latency on LLM function-calls is the biggest problem.",
      "Are we using local models or hosted APIs for these agents?",
      "Prompt-engineering is evolving into full orchestration.",
      "Can't wait to try Smoly AI on our project repo.",
      "This panel discussion is getting spicy!",
      "Super-developer era is here.",
    ],
    "Dev Culture": [
      "This developer culture talk is hitting way too close to home.",
      "Building funny keyboards really is the ultimate tech therapy.",
      "Side projects keep the engineering spark alive.",
      "Empathy in tech teams makes better architectures. Period.",
      "Who else is joining from New York?",
      "PrimeDevHub virtual stage is beautiful, outstanding stream quality.",
      "Best conference of 2026 honestly.",
      "Cassidy Williams memes never disappoint.",
    ],
  };

  // Generate automated bot chat replies context-aware
  useEffect(() => {
    if (!activeTicket) return;

    const interval = setInterval(() => {
      const bots = [
        { name: "ReactNinja_99", type: "attendee" },
        { name: "SvelteWizard", type: "attendee" },
        { name: "WasmGuru", type: "vip" },
        { name: "NycCoder_26", type: "attendee" },
        { name: "CSS_Queen", type: "speaker" },
        { name: "EdgeArchitect", type: "vip" },
        { name: "Staff_Jamie", type: "staff" },
      ] as const;

      const randomBot = bots[Math.floor(Math.random() * bots.length)];
      const comments = botCommentsByTrack[currentSession.track] || botCommentsByTrack["Frontend & UI"];
      const randomComment = comments[Math.floor(Math.random() * comments.length)];

      onAddChatMessage({
        senderName: randomBot.name,
        senderType: randomBot.type,
        message: randomComment,
      });
    }, 5500); // Send bot message every 5.5 seconds

    return () => clearInterval(interval);
  }, [activeTicket, currentSession, onAddChatMessage]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim() || !activeTicket) return;

    onAddChatMessage({
      senderName: activeTicket.buyerName,
      senderType: activeTicket.type === "vip" ? "vip" : "attendee",
      message: typedMessage.trim(),
    });
    setTypedMessage("");
  };

  const handleSendQa = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedQa.trim() || !activeTicket) return;

    setUserQuestions((prev) => [...prev, typedQa.trim()]);
    setTypedQa("");
    setQaSubmitted(true);
    setTimeout(() => setQaSubmitted(false), 3000);
  };

  const avatars = [
    { id: "av-1", emoji: "⚡" },
    { id: "av-2", emoji: "👽" },
    { id: "av-3", emoji: "💅" },
    { id: "av-4", emoji: "🧙" },
  ];

  const getSenderColor = (type: string) => {
    switch (type) {
      case "staff": return "text-brand-neon bg-brand-neon/10 border-brand-neon/30";
      case "speaker": return "text-brand-cyan bg-brand-cyan/10 border-brand-cyan/30";
      case "vip": return "text-brand-magenta bg-brand-magenta/10 border-brand-magenta/30";
      default: return "text-zinc-400 bg-zinc-800/80 border-zinc-700/50";
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      
      {!activeTicket ? (
        /* ================= LOCKED ACCESS GATE OVERLAY ================= */
        <div className="rounded-2xl border border-zinc-800 bg-brand-dark/40 py-24 px-6 text-center max-w-3xl mx-auto backdrop-blur-md relative overflow-hidden scanline-effect shadow-[0_0_50px_rgba(255,0,127,0.06)]">
          
          <div className="absolute top-4 left-4 flex items-center space-x-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-magenta opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-magenta"></span>
            </span>
            <span className="font-mono text-[9px] font-bold tracking-widest text-zinc-500">FEED SECURE_NODE_1A</span>
          </div>

          <div className="rounded-full bg-brand-magenta/10 border border-brand-magenta/30 text-brand-magenta p-4.5 w-16 h-16 mx-auto flex items-center justify-center mb-6">
            <Lock className="h-7 w-7" />
          </div>

          <h3 className="font-display text-3xl font-black text-white uppercase tracking-wide">
            BROADCAST GATE CLOSED
          </h3>
          
          <p className="font-sans text-sm text-zinc-400 max-w-md mx-auto mt-3 leading-relaxed">
            The PrimeDevHub live stream nodes are protected by digital signatures. You must register an active badge pass to authorize live feeds and chat networks.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              id="unlock-claim-ticket-btn"
              onClick={onGoToTickets}
              className="inline-flex items-center space-x-2 rounded-md bg-brand-neon px-6 py-3.5 font-display text-xs font-bold tracking-wider text-black transition-transform hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(57,255,20,0.15)]"
            >
              <span>CLAIM FREE / VIP PASS NOW</span>
              <ChevronRight className="h-4 w-4" />
            </button>
            
            <button
              id="unlock-learn-more-btn"
              onClick={onGoToTickets}
              className="font-mono text-[10px] font-bold text-zinc-500 hover:text-white uppercase tracking-widest"
            >
              Have a reference code? Click tickets to login
            </button>
          </div>
        </div>
      ) : (
        /* ================= ACTIVE LIVE STREAM PORTAL ================= */
        <div className="space-y-6 text-left">
          
          {/* Stream Heading Meta Bar */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-zinc-850 pb-5">
            <div>
              <div className="flex items-center space-x-2">
                <span className="flex items-center space-x-1.5 rounded-full bg-brand-magenta/10 border border-brand-magenta/30 px-2.5 py-0.5 font-mono text-[9px] font-bold text-brand-magenta">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-magenta animate-pulse inline-block" />
                  <span>NYC MASTER_FEED LIVE</span>
                </span>
                
                <span className="font-mono text-[10px] text-zinc-500">// BROADCAST ACTIVE</span>
              </div>

              <h2 className="font-display text-2xl font-black text-white uppercase mt-1">
                {currentSession.title}
              </h2>
            </div>

            {/* Micro active count */}
            <div className="flex items-center space-x-3 text-zinc-400 font-mono text-xs bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-lg">
              <Users className="h-3.5 w-3.5 text-brand-neon" />
              <span>STREAMS VISITOR COUNT: <span className="text-white font-bold">1,482</span></span>
            </div>
          </div>

          {/* Interactive Multi-Stage Selection Buttons */}
          <div className="flex flex-wrap gap-2.5">
            {(["Empire Stage", "Broadway Stage", "Brooklyn Lounge"] as const).map((stage) => {
              const isSelected = activeStage === stage;
              const matchingSession = SESSIONS.find((s) => s.stage === stage);
              return (
                <button
                  id={`stage-select-${stage.replace(/\s+/g, '-').toLowerCase()}`}
                  key={stage}
                  onClick={() => setActiveStage(stage)}
                  className={`flex items-center space-x-2 rounded-lg border px-4 py-2.5 font-display text-xs font-bold tracking-wider transition-all duration-200 ${
                    isSelected
                      ? "bg-brand-neon text-black border-brand-neon font-extrabold shadow-[0_0_15px_rgba(57,255,20,0.12)]"
                      : "bg-zinc-900/60 border-zinc-850 text-zinc-400 hover:text-white hover:bg-zinc-900"
                  }`}
                >
                  <Tv className="h-3.5 w-3.5" />
                  <div className="text-left">
                    <span className="block text-[10px] leading-none uppercase tracking-widest text-zinc-500 font-mono">
                      {isSelected ? "CURRENTLY VIEWING" : "SWITCH TO"}
                    </span>
                    <span className="block mt-0.5 text-xs">{stage}</span>
                  </div>
                  {matchingSession && (
                    <span className="hidden lg:inline bg-black/10 px-2 py-0.5 rounded text-[8px] tracking-normal font-mono font-normal">
                      Talk: {matchingSession.startTime}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Grid Layout: Stream Video Player (8 Columns) & Interactive Panel (4 Columns) */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            
            {/* COLUMN 1: STREAM PLAYER FRAME (8 cols) */}
            <div className="lg:col-span-8 space-y-4">
              
              {/* Video Player Box */}
              <div className="relative aspect-video rounded-xl border border-zinc-800 bg-black overflow-hidden group">
                
                {isPlaying ? (
                  /* Animated Visual Stream Mockup */
                  <div className="absolute inset-0 flex items-center justify-center bg-zinc-950 scanline-effect">
                    
                    {/* Visual backdrop graphics */}
                    <div className="absolute inset-0 bg-radial-gradient from-brand-magenta/5 to-zinc-950 pointer-events-none" />
                    
                    {/* Holographic grid rotating */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160%] h-[160%] opacity-20 pointer-events-none bg-[radial-gradient(#39ff14_1px,transparent_1px)] [background-size:16px_16px] animate-[spin_100s_linear_infinite]" />

                    {/* Simulating speaker camera panel */}
                    <div className="relative z-10 w-full h-full p-6 flex flex-col justify-between">
                      
                      {/* Live corner watermark */}
                      <div className="flex justify-between items-start">
                        <div className="flex items-center space-x-2 bg-black/80 border border-zinc-800 rounded px-2.5 py-1">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-magenta opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-magenta"></span>
                          </span>
                          <span className="font-mono text-[9px] font-extrabold tracking-widest text-white uppercase">FEED_ACTIVE</span>
                        </div>

                        <div className="font-mono text-[9px] font-bold text-zinc-500 bg-black/60 px-2 py-1 rounded">
                          EST TIME // {new Date().toLocaleTimeString()}
                        </div>
                      </div>

                      {/* Video Center Stage Content */}
                      <div className="flex flex-col items-center justify-center text-center space-y-4 py-8">
                        {/* Mock Speaker Profile Photo Frame */}
                        <div className="relative">
                          <div className={`absolute inset-0 rounded-full blur-[20px] opacity-40 ${
                            activeStage === "Empire Stage" ? "bg-brand-neon" : activeStage === "Broadway Stage" ? "bg-brand-cyan" : "bg-brand-magenta"
                          }`} />
                          <img
                            src={currentSpeaker.avatar}
                            alt={currentSpeaker.name}
                            referrerPolicy="no-referrer"
                            className={`relative h-24 w-24 sm:h-32 sm:w-32 rounded-full object-cover border-4 ${
                              activeStage === "Empire Stage" ? "border-brand-neon" : activeStage === "Broadway Stage" ? "border-brand-cyan" : "border-brand-magenta"
                            }`}
                          />
                          <div className="absolute bottom-0 right-0 rounded-full bg-black border border-zinc-850 p-2 text-xl shadow">
                            {avatars.find((av) => av.id === activeTicket.buyerAvatarUrl)?.emoji || "⚡"}
                          </div>
                        </div>

                        <div>
                          <p className="font-mono text-zinc-500 text-[10px] tracking-widest uppercase">// STAGED BROADCASTER</p>
                          <h4 className="font-display text-lg sm:text-2xl font-black text-white">{currentSpeaker.name}</h4>
                          <p className="font-mono text-brand-cyan text-[11px] uppercase tracking-wider">{currentSpeaker.role} @ {currentSpeaker.company}</p>
                        </div>
                      </div>

                      {/* Bottom ticker inside feed */}
                      <div className="rounded bg-black/80 border border-zinc-850 p-3 flex items-center justify-between">
                        <div className="truncate max-w-[70%] text-left">
                          <span className="block font-mono text-[8px] text-zinc-500 uppercase tracking-widest">Active Presentation</span>
                          <span className="block font-display text-xs font-bold text-white truncate">{currentSession.title}</span>
                        </div>
                        <span className="font-mono text-[9px] font-semibold text-brand-neon border border-brand-neon/30 bg-brand-neon/5 px-2 py-0.5 rounded">
                          STAGE: {currentSession.stage}
                        </span>
                      </div>

                    </div>

                  </div>
                ) : (
                  /* Glitched Black Pause screen */
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-950 text-zinc-500 text-center space-y-3">
                    <Tv className="h-10 w-10 text-zinc-600 animate-pulse" />
                    <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">Stream Paused</p>
                    <p className="font-sans text-[10px] text-zinc-600">Click Play below to resume the live broadcast pipeline.</p>
                  </div>
                )}

                {/* Bottom Custom Overlay controls */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-between">
                  
                  {/* Left play pause */}
                  <div className="flex items-center space-x-4">
                    <button
                      id="video-play-toggle"
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="rounded bg-zinc-900 border border-zinc-850 px-2.5 py-1 font-mono text-[9px] font-bold text-white uppercase hover:text-brand-neon focus:outline-none"
                    >
                      {isPlaying ? "PAUSE" : "PLAY"}
                    </button>
                    
                    <button
                      id="video-mute-toggle"
                      onClick={() => setIsMuted(!isMuted)}
                      className="rounded bg-zinc-900 border border-zinc-850 px-2.5 py-1 font-mono text-[9px] font-bold text-white uppercase hover:text-brand-cyan focus:outline-none"
                    >
                      {isMuted ? "UNMUTE" : "MUTE"}
                    </button>
                  </div>

                  {/* Right feed status info */}
                  <div className="flex items-center space-x-2 text-[10px] font-mono text-zinc-500">
                    <Volume2 className="h-3 w-3" />
                    <span>AUDIO STAGES: 100% STEREO</span>
                    <span className="text-zinc-600">|</span>
                    <Maximize2 className="h-3 w-3" />
                    <span>HD 1080P</span>
                  </div>

                </div>

              </div>

              {/* Speaker & Session details card underneath player */}
              <div className="rounded-xl border border-zinc-850 bg-brand-dark p-5 flex flex-col sm:flex-row gap-5">
                <img
                  src={currentSpeaker.avatar}
                  alt={currentSpeaker.name}
                  referrerPolicy="no-referrer"
                  className="h-14 w-14 rounded-full object-cover border border-zinc-700"
                />
                <div className="space-y-1.5 flex-1 text-left">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h3 className="font-display font-bold text-white">{currentSpeaker.name}</h3>
                    <span className="font-mono text-[10px] font-bold text-brand-cyan uppercase bg-brand-cyan/5 px-2 py-0.5 rounded border border-brand-cyan/20">
                      Topic: {currentSession.track}
                    </span>
                  </div>
                  
                  <p className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">{currentSpeaker.role} @ {currentSpeaker.company}</p>
                  
                  <p className="font-sans text-xs text-zinc-400 leading-relaxed pt-2.5 border-t border-zinc-850/60 mt-2.5">
                    <strong>About Talk:</strong> {currentSession.description}
                  </p>
                </div>
              </div>

            </div>

            {/* COLUMN 2: INTERACTIVE SIDEBAR PANELS (4 cols) */}
            <div className="lg:col-span-4 flex flex-col h-[520px] lg:h-[610px] rounded-xl border border-zinc-850 bg-brand-dark overflow-hidden">
              
              {/* Interactive Panel Headers Tabs */}
              <div className="grid grid-cols-3 border-b border-zinc-850 bg-zinc-950 font-display text-[10px] font-bold tracking-widest text-center">
                
                {/* Chat tab */}
                <button
                  id="tab-select-chat"
                  onClick={() => setActiveTab("chat")}
                  className={`py-3.5 border-r border-zinc-850 transition-colors uppercase ${
                    activeTab === "chat" 
                      ? "text-brand-neon bg-brand-dark border-b-2 border-b-brand-neon" 
                      : "text-zinc-500 hover:text-white"
                  }`}
                >
                  <span className="flex items-center justify-center space-x-1">
                    <MessageSquare className="h-3 w-3" />
                    <span>CHAT</span>
                  </span>
                </button>

                {/* Q&A tab */}
                <button
                  id="tab-select-qa"
                  onClick={() => setActiveTab("qa")}
                  className={`py-3.5 border-r border-zinc-850 transition-colors uppercase ${
                    activeTab === "qa" 
                      ? "text-brand-cyan bg-brand-dark border-b-2 border-b-brand-cyan" 
                      : "text-zinc-500 hover:text-white"
                  }`}
                >
                  <span className="flex items-center justify-center space-x-1">
                    <HelpCircle className="h-3 w-3" />
                    <span>Q&A</span>
                  </span>
                </button>

                {/* Polls tab */}
                <button
                  id="tab-select-polls"
                  onClick={() => setActiveTab("polls")}
                  className={`py-3.5 transition-colors uppercase ${
                    activeTab === "polls" 
                      ? "text-brand-magenta bg-brand-dark border-b-2 border-b-brand-magenta" 
                      : "text-zinc-500 hover:text-white"
                  }`}
                >
                  <span className="flex items-center justify-center space-x-1">
                    <BarChart3 className="h-3 w-3" />
                    <span>POLLS</span>
                  </span>
                </button>

              </div>

              {/* Panel body container */}
              <div className="flex-1 overflow-y-auto p-4 bg-brand-dark/30">
                
                {activeTab === "chat" && (
                  /* ================= LIVE CHAT SUB-PANEL ================= */
                  <div className="space-y-3.5 h-full flex flex-col justify-between">
                    
                    {/* Chat log wrapper */}
                    <div className="flex-1 space-y-3.5 overflow-y-auto pr-1 max-h-[380px] lg:max-h-[460px]">
                      {chatMessages.length === 0 ? (
                        <div className="flex items-center justify-center py-20 text-center font-mono text-[9px] text-zinc-600">// CONNECTING SECURE CONSOLE CHAT NODE...</div>
                      ) : (
                        chatMessages.map((msg) => (
                          <div key={msg.id} className="text-left text-xs bg-zinc-950/40 border border-zinc-850/50 p-2.5 rounded-lg space-y-1">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <span className="font-display font-bold text-white">{msg.senderName}</span>
                                <span className={`px-1.5 py-0.2 rounded font-mono text-[8px] font-bold uppercase border ${getSenderColor(msg.senderType)}`}>
                                  {msg.senderType}
                                </span>
                              </div>
                              <span className="font-mono text-[8px] text-zinc-600">{msg.timestamp}</span>
                            </div>
                            <p className="font-sans text-zinc-400 mt-1 break-words">{msg.message}</p>
                          </div>
                        ))
                      )}
                      <div ref={chatEndRef} />
                    </div>

                    {/* Chat Form message sender */}
                    <form id="chat-sender-form" onSubmit={handleSendMessage} className="flex items-center space-x-2 border-t border-zinc-850 pt-3 mt-2 bg-brand-dark">
                      <input
                        type="text"
                        placeholder="Say something context-aware..."
                        value={typedMessage}
                        onChange={(e) => setTypedMessage(e.target.value)}
                        className="flex-1 rounded-md border border-zinc-800 bg-zinc-900/60 px-3 py-2 font-sans text-xs text-white placeholder-zinc-600 focus:border-brand-neon focus:outline-none"
                      />
                      <button
                        id="chat-send-submit-btn"
                        type="submit"
                        className="rounded-md bg-brand-neon p-2 text-black hover:scale-105 active:scale-95 transition-transform"
                      >
                        <Send className="h-3.5 w-3.5" />
                      </button>
                    </form>

                  </div>
                )}

                {activeTab === "qa" && (
                  /* ================= LIVE Q&A SUB-PANEL ================= */
                  <div className="space-y-4 text-left h-full flex flex-col justify-between">
                    
                    <div className="flex-1 overflow-y-auto pr-1 space-y-4 max-h-[380px] lg:max-h-[460px]">
                      
                      {/* Sub-header instruction */}
                      <div className="rounded bg-brand-cyan/5 border border-brand-cyan/20 p-3">
                        <span className="block font-mono text-[9px] font-bold text-brand-cyan uppercase tracking-widest">// SPEAKER ASK CONSOLE</span>
                        <p className="font-sans text-[10px] text-zinc-400 mt-1">Questions will be reviewed by New York stream hosts. Selected submissions will be read live to {currentSpeaker.name}!</p>
                      </div>

                      {/* Display active questions */}
                      <div className="space-y-2.5">
                        <span className="block font-mono text-[9px] text-zinc-500 uppercase tracking-widest font-bold">// QUEUED QUESTIONS</span>
                        
                        {userQuestions.length === 0 ? (
                          <div className="text-center py-12 border border-zinc-850/60 rounded-lg">
                            <p className="font-mono text-[9px] text-zinc-600">// CONSOLE EMPTY. BE THE FIRST TO ASK!</p>
                          </div>
                        ) : (
                          userQuestions.map((q, idx) => (
                            <div key={idx} className="rounded-lg bg-zinc-950 p-3 border border-zinc-850">
                              <p className="font-sans text-xs text-zinc-300 leading-relaxed font-medium">"{q}"</p>
                              <div className="mt-2 border-t border-zinc-900 pt-2 flex items-center justify-between text-[8px] font-mono text-zinc-500">
                                <span className="uppercase">Submitted By {activeTicket.buyerName}</span>
                                <span className="text-brand-cyan font-bold flex items-center space-x-1">
                                  <span className="h-1 w-1 bg-brand-cyan rounded-full animate-pulse inline-block" />
                                  <span>MODERATOR REVIEW</span>
                                </span>
                              </div>
                            </div>
                          ))
                        )}
                      </div>

                    </div>

                    {/* Q&A formulation form */}
                    <form id="qa-sender-form" onSubmit={handleSendQa} className="border-t border-zinc-850 pt-3 mt-2 bg-brand-dark">
                      
                      {qaSubmitted && (
                        <div className="mb-2 text-[10px] font-mono text-brand-cyan uppercase font-bold text-center animate-pulse">
                          ✓ QUESTION LOGGED ON NYC STAGES!
                        </div>
                      )}

                      <div className="flex items-center space-x-2">
                        <input
                          type="text"
                          required
                          placeholder="Ask speaker a question..."
                          value={typedQa}
                          onChange={(e) => setTypedQa(e.target.value)}
                          className="flex-1 rounded-md border border-zinc-800 bg-zinc-900/60 px-3 py-2 font-sans text-xs text-white placeholder-zinc-600 focus:border-brand-cyan focus:outline-none"
                        />
                        <button
                          id="qa-send-submit-btn"
                          type="submit"
                          className="rounded-md bg-brand-cyan p-2 text-black hover:scale-105 active:scale-95 transition-transform font-bold font-display text-xs"
                        >
                          ASK
                        </button>
                      </div>
                    </form>

                  </div>
                )}

                {activeTab === "polls" && (
                  /* ================= LIVE AUDIENCE POLLS SUB-PANEL ================= */
                  <div className="space-y-4 text-left">
                    <span className="block font-mono text-[9px] text-zinc-500 uppercase tracking-widest font-bold">// BROADCAST VOTE SESSION</span>
                    
                    {polls.map((poll) => {
                      const totalVotes = poll.options.reduce((sum, opt) => sum + opt.votes, 0) || 1;
                      const hasVoted = poll.userVotedIndex !== undefined;

                      return (
                        <div key={poll.id} className="rounded-xl border border-zinc-850 bg-zinc-950 p-4 space-y-3">
                          <h4 className="font-display font-bold text-white text-xs">{poll.question}</h4>
                          
                          <div className="space-y-2 pt-2">
                            {poll.options.map((opt, optIdx) => {
                              const votePercentage = Math.round((opt.votes / totalVotes) * 100);
                              const isUserVote = poll.userVotedIndex === optIdx;

                              return (
                                <div key={optIdx} className="relative">
                                  <button
                                    id={`poll-vote-btn-${poll.id}-${optIdx}`}
                                    onClick={() => onVotePoll(poll.id, optIdx)}
                                    disabled={hasVoted}
                                    className={`w-full text-left rounded-lg p-3 text-xs font-sans relative overflow-hidden transition-all ${
                                      hasVoted
                                        ? "bg-zinc-900/60 text-zinc-400"
                                        : "bg-zinc-900 border border-zinc-850 hover:bg-zinc-850 hover:text-white"
                                    }`}
                                  >
                                    {/* Vote percentage indicator bar */}
                                    {hasVoted && (
                                      <div
                                        className={`absolute top-0 bottom-0 left-0 transition-all duration-700 ease-out ${
                                          isUserVote ? "bg-brand-magenta/15" : "bg-zinc-800/40"
                                        }`}
                                        style={{ width: `${votePercentage}%` }}
                                      />
                                    )}

                                    {/* Option Text and vote metadata overlay */}
                                    <div className="relative z-10 flex items-center justify-between">
                                      <span className={`font-semibold ${isUserVote ? "text-brand-magenta font-bold" : ""}`}>
                                        {opt.text}
                                      </span>
                                      
                                      {hasVoted && (
                                        <span className="font-mono text-[10px] text-zinc-400 font-bold">
                                          {votePercentage}% ({opt.votes})
                                        </span>
                                      )}
                                    </div>
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                          
                          {hasVoted && (
                            <p className="font-mono text-[8px] text-zinc-600 text-center uppercase font-bold pt-1">
                              ✓ Vote registered. Thank you for participating!
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
