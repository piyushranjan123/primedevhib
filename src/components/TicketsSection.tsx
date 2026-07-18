/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Ticket } from "../types";
import { CreditCard, Sparkles, User, Mail, Building, ShieldCheck, QrCode, Download, RefreshCw, Check, ArrowRight } from "lucide-react";

interface TicketsSectionProps {
  activeTicket: Ticket | null;
  onClaimTicket: (ticket: Ticket) => void;
  onResetTicket: () => void;
  onGoToStream: () => void;
}

export default function TicketsSection({ activeTicket, onClaimTicket, onResetTicket, onGoToStream }: TicketsSectionProps) {
  const [selectedType, setSelectedType] = useState<"standard" | "vip" | "student">("standard");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    avatarId: "av-1",
  });
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [processStep, setProcessStep] = useState(0);

  const avatars = [
    { id: "av-1", emoji: "⚡", label: "Electro", bg: "bg-brand-neon/20 border-brand-neon" },
    { id: "av-2", emoji: "👽", label: "Cosmic", bg: "bg-brand-cyan/20 border-brand-cyan" },
    { id: "av-3", emoji: "💅", label: "Slay", bg: "bg-brand-magenta/20 border-brand-magenta" },
    { id: "av-4", emoji: "🧙", label: "Mage", bg: "bg-yellow-500/20 border-yellow-500" },
  ];

  const pricing = {
    student: { name: "STUDENT PASS", price: "$0", desc: "For actively enrolled students, researchers, or boot-camp learners. Requires .edu or verified email." },
    standard: { name: "STANDARD PASS", price: "$149", desc: "Full webcast stream access, resource slide desks, and entry to standard live chat sandboxes." },
    vip: { name: "VIP PASS", price: "$399", desc: "Priority streaming server, backstage Q&A channels, VIP chat badge, and custom digital profile cards." },
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      return;
    }

    setIsProcessing(true);
    setProcessStep(1); // Connecting to NYC broad cast systems...

    setTimeout(() => {
      setProcessStep(2); // Injecting attendee profile...
    }, 1000);

    setTimeout(() => {
      setProcessStep(3); // Generating secure barcode...
    }, 2000);

    setTimeout(() => {
      const reference = "PDH-" + Math.random().toString(36).substring(2, 9).toUpperCase();
      const newTicket: Ticket = {
        id: "tkt-" + Date.now(),
        type: selectedType,
        buyerName: formData.name,
        buyerEmail: formData.email,
        buyerCompany: formData.company || "Independent Craft",
        buyerAvatarUrl: formData.avatarId,
        purchaseDate: new Date().toLocaleDateString(),
        referenceCode: reference,
      };

      onClaimTicket(newTicket);
      setIsProcessing(false);
      setProcessStep(0);
    }, 3200);
  };

  const currentPricing = pricing[selectedType];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      
      {/* Tab Header */}
      <div className="border-b border-zinc-800 pb-8 mb-10 text-left">
        <h2 className="font-display text-4xl font-black text-white sm:text-5xl uppercase">
          TICKET <span className="text-brand-cyan">PORTAL</span>
        </h2>
        <p className="mt-2 text-sm text-zinc-400 max-w-md">
          Register for the conference, customize your virtual attendee badge, and instantly unlock stream access.
        </p>
      </div>

      {activeTicket ? (
        /* ================= RENDERING THE ISSUED BADGE ================= */
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Badge Display Block */}
          <div className="lg:col-span-6 flex justify-center">
            
            {/* The Badge Container */}
            <div className={`relative w-full max-w-sm rounded-2xl border-2 bg-gradient-to-b from-zinc-900 to-black p-6 shadow-2xl relative overflow-hidden ${
              activeTicket.type === "vip" 
                ? "border-brand-magenta shadow-[0_0_30px_rgba(255,0,127,0.15)]" 
                : activeTicket.type === "student"
                ? "border-brand-cyan shadow-[0_0_30px_rgba(0,245,255,0.15)]"
                : "border-brand-neon shadow-[0_0_30px_rgba(57,255,20,0.15)]"
            }`}>
              {/* Scanline element */}
              <div className="absolute inset-0 scanline-effect pointer-events-none opacity-25" />
              
              {/* Holographic glowing circle in bg */}
              <div className={`absolute -right-16 -top-16 h-36 w-36 rounded-full blur-[40px] opacity-40 pointer-events-none ${
                activeTicket.type === "vip" ? "bg-brand-magenta" : activeTicket.type === "student" ? "bg-brand-cyan" : "bg-brand-neon"
              }`} />

              {/* Ticket Top Header */}
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-6">
                <div>
                  <span className="font-display font-black tracking-tight text-white text-lg">
                    PRIME<span className="text-brand-magenta">DEV</span>HUB
                  </span>
                  <span className="block font-mono text-[8px] text-zinc-500 tracking-widest uppercase">BROADCAST ACCESS CARD</span>
                </div>

                <span className={`rounded-full px-3 py-1 font-mono text-[9px] font-bold tracking-widest uppercase ${
                  activeTicket.type === "vip" 
                    ? "bg-brand-magenta/10 border border-brand-magenta/30 text-brand-magenta" 
                    : activeTicket.type === "student"
                    ? "bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan"
                    : "bg-brand-neon/10 border border-brand-neon/30 text-brand-neon"
                }`}>
                  {activeTicket.type} PASS
                </span>
              </div>

              {/* Badge User Info Area */}
              <div className="flex items-center space-x-4 mb-6">
                {/* Avatar Display */}
                <div className={`h-16 w-16 rounded-xl border flex items-center justify-center text-3xl shadow-inner ${
                  avatars.find((av) => av.id === activeTicket.buyerAvatarUrl)?.bg || "bg-zinc-850"
                }`}>
                  {avatars.find((av) => av.id === activeTicket.buyerAvatarUrl)?.emoji || "⚡"}
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-white tracking-wide truncate max-w-[200px]">{activeTicket.buyerName}</h3>
                  <p className="font-mono text-[10px] text-zinc-400 mt-0.5 truncate max-w-[180px]">{activeTicket.buyerCompany}</p>
                  <p className="font-sans text-[10px] text-zinc-500 mt-0.5 truncate max-w-[180px]">{activeTicket.buyerEmail}</p>
                </div>
              </div>

              {/* Event Metadata */}
              <div className="grid grid-cols-2 gap-4 rounded-lg bg-zinc-950 p-4 border border-zinc-850 text-left mb-6 font-mono text-[10px]">
                <div>
                  <span className="block text-zinc-600 uppercase tracking-widest font-bold">DATE //</span>
                  <span className="text-zinc-200">OCT 29-30, 2026</span>
                </div>
                <div>
                  <span className="block text-zinc-600 uppercase tracking-widest font-bold">LOC //</span>
                  <span className="text-zinc-200">NEW YORK (ONLINE)</span>
                </div>
                <div>
                  <span className="block text-zinc-600 uppercase tracking-widest font-bold">KEY CODE //</span>
                  <span className="text-brand-cyan font-bold">{activeTicket.referenceCode}</span>
                </div>
                <div>
                  <span className="block text-zinc-600 uppercase tracking-widest font-bold">TIME ZONE //</span>
                  <span className="text-zinc-200">US EASTERN TIME</span>
                </div>
              </div>

              {/* Barcode & QR Area */}
              <div className="flex items-center justify-between border-t border-dashed border-zinc-800 pt-5 mt-4">
                <div>
                  <div className="font-mono text-[8px] text-zinc-600 font-bold uppercase tracking-widest">DIGITAL WALLET SIGN</div>
                  <div className="font-mono text-[11px] font-semibold text-zinc-400 tracking-[0.2em] mt-1">PDH-2026-OK</div>
                </div>

                <div className={`rounded-lg bg-white p-2 border ${
                  activeTicket.type === "vip" ? "border-brand-magenta" : activeTicket.type === "student" ? "border-brand-cyan" : "border-brand-neon"
                }`}>
                  <QrCode className="h-10 w-10 text-black" />
                </div>
              </div>

            </div>

          </div>

          {/* Claim Success Info Column */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center space-x-2 rounded-full bg-brand-neon/10 border border-brand-neon/30 px-3 py-1 text-xs text-brand-neon font-mono">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>BADGE STATUS: SECURE & VERIFIED</span>
            </div>

            <h3 className="font-display text-3xl font-black text-white uppercase tracking-wide leading-tight">
              WELCOME TO THE <br />
              <span className="text-brand-neon">PRIME DEVS</span> IN-CROWD!
            </h3>

            <p className="font-sans text-sm text-zinc-400 leading-relaxed">
              Your pass has been generated and stored locally in your client environment. The conference streaming gate is now <strong>fully unlocked</strong>! 
            </p>

            <ul className="space-y-2 font-sans text-xs text-zinc-400 pt-2 border-t border-zinc-850">
              <li className="flex items-center space-x-2.5">
                <Check className="h-4 w-4 text-brand-neon" />
                <span>Streaming channels unlocked under the "Live Stream" tab.</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Check className="h-4 w-4 text-brand-neon" />
                <span>Simulated live sandbox chat & audience Q&A activated.</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Check className="h-4 w-4 text-brand-neon" />
                <span>Access to personalized agenda scheduling capabilities.</span>
              </li>
            </ul>

            <div className="pt-4 flex flex-wrap gap-4">
              <button
                id="badge-stream-redirect-btn"
                onClick={onGoToStream}
                className="inline-flex items-center space-x-2 rounded-md bg-brand-neon px-5 py-3.5 font-display text-xs font-bold tracking-wider text-black transition-transform hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(57,255,20,0.15)]"
              >
                <span>ENTER LIVE STREAM PLATFORM</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>

              <button
                id="badge-reset-btn"
                onClick={onResetTicket}
                className="inline-flex items-center space-x-2 rounded-md border border-zinc-800 bg-zinc-900/40 px-5 py-3.5 font-display text-xs font-bold tracking-wider text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>CANCEL & REGISTER NEW BADGE</span>
              </button>
            </div>
          </div>

        </div>
      ) : (
        /* ================= TICKET REGISTRATION FORM ================= */
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start text-left">
          
          {/* Ticket Tier Selections */}
          <div className="lg:col-span-7 space-y-4">
            <span className="block font-mono text-[9px] font-bold tracking-widest text-zinc-500 uppercase mb-2">// SELECT ADMISSION TIER</span>
            
            {/* Standard Tier */}
            <button
              id="ticket-select-standard"
              onClick={() => setSelectedType("standard")}
              className={`w-full text-left rounded-xl border p-5 transition-all duration-200 relative overflow-hidden ${
                selectedType === "standard"
                  ? "bg-brand-dark border-brand-neon shadow-[0_0_15px_rgba(57,255,20,0.06)]"
                  : "bg-zinc-900/30 border-zinc-850 hover:bg-zinc-900/60 hover:border-zinc-800"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-sm text-white tracking-wider">STANDARD WEBCAST ACCESS</span>
                <span className="font-display font-black text-xl text-brand-neon">{pricing.standard.price}</span>
              </div>
              <p className="font-sans text-[11px] text-zinc-400 mt-2 leading-relaxed">{pricing.standard.desc}</p>
              
              {selectedType === "standard" && (
                <div className="absolute top-0 right-0 h-2 w-2 bg-brand-neon" />
              )}
            </button>

            {/* VIP Tier */}
            <button
              id="ticket-select-vip"
              onClick={() => setSelectedType("vip")}
              className={`w-full text-left rounded-xl border p-5 transition-all duration-200 relative overflow-hidden ${
                selectedType === "vip"
                  ? "bg-brand-dark border-brand-magenta shadow-[0_0_15px_rgba(255,0,127,0.06)]"
                  : "bg-zinc-900/30 border-zinc-850 hover:bg-zinc-900/60 hover:border-zinc-800"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-sm text-white tracking-wider">VIP BACKSTAGE PASS</span>
                <span className="font-display font-black text-xl text-brand-magenta">{pricing.vip.price}</span>
              </div>
              <p className="font-sans text-[11px] text-zinc-400 mt-2 leading-relaxed">{pricing.vip.desc}</p>
              
              {selectedType === "vip" && (
                <div className="absolute top-0 right-0 h-2 w-2 bg-brand-magenta" />
              )}
            </button>

            {/* Student Tier */}
            <button
              id="ticket-select-student"
              onClick={() => setSelectedType("student")}
              className={`w-full text-left rounded-xl border p-5 transition-all duration-200 relative overflow-hidden ${
                selectedType === "student"
                  ? "bg-brand-dark border-brand-cyan shadow-[0_0_15px_rgba(0,245,255,0.06)]"
                  : "bg-zinc-900/30 border-zinc-850 hover:bg-zinc-900/60 hover:border-zinc-800"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-sm text-white tracking-wider">STUDENT SCHOLARSHIP</span>
                <span className="font-display font-black text-xl text-brand-cyan">{pricing.student.price}</span>
              </div>
              <p className="font-sans text-[11px] text-zinc-400 mt-2 leading-relaxed">{pricing.student.desc}</p>
              
              {selectedType === "student" && (
                <div className="absolute top-0 right-0 h-2 w-2 bg-brand-cyan" />
              )}
            </button>

            {/* Note about free admission simulation */}
            <div className="rounded-lg bg-zinc-900/45 border border-zinc-850 p-4 font-mono text-[10px] text-zinc-500 leading-relaxed">
              * NOTE: For testing purposes in this environment, all admission packages are **fully simulated**. Clicking checkout immediately issues an authenticated digital credential card without requiring any actual bank transaction.
            </div>
          </div>

          {/* Badge Builder Details Form */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-zinc-850 bg-brand-dark p-6">
              
              <div className="border-b border-zinc-800 pb-4 mb-5">
                <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider">BADGE BUILDER</h3>
                <p className="font-sans text-[11px] text-zinc-400">Design your digital ticket card.</p>
              </div>

              {isProcessing ? (
                /* Interactive ticketing loader */
                <div className="flex flex-col items-center justify-center py-16 text-center space-y-4">
                  <div className="relative flex h-10 w-10">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-neon opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-10 w-10 bg-brand-neon/20 border border-brand-neon flex items-center justify-center text-brand-neon">
                      <CreditCard className="h-5 w-5 animate-spin" />
                    </span>
                  </div>

                  <p className="font-mono text-xs font-bold tracking-widest text-white uppercase animate-pulse mt-4">
                    {processStep === 1 && "DOCKING TICKET FEED..."}
                    {processStep === 2 && "INJECTING PROFILE DATA..."}
                    {processStep === 3 && "ISSUING DIGITAL SECURITY KEY..."}
                  </p>
                  <p className="font-sans text-[10px] text-zinc-500">Connecting to NY streaming servers...</p>
                </div>
              ) : (
                <form id="badge-builder-form" onSubmit={handleCheckout} className="space-y-4">
                  
                  {/* Name field */}
                  <div>
                    <label className="block font-mono text-[9px] font-bold tracking-widest text-zinc-400 uppercase mb-1.5">Your Name *</label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-zinc-500" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Jean Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-md border border-zinc-800 bg-zinc-900 pl-10 pr-4 py-2.5 font-sans text-xs text-white placeholder-zinc-600 focus:border-brand-cyan focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Email field */}
                  <div>
                    <label className="block font-mono text-[9px] font-bold tracking-widest text-zinc-400 uppercase mb-1.5">Email Address *</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-zinc-500" />
                      <input
                        type="email"
                        required
                        placeholder="e.g. jean@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full rounded-md border border-zinc-800 bg-zinc-900 pl-10 pr-4 py-2.5 font-sans text-xs text-white placeholder-zinc-600 focus:border-brand-cyan focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Company field */}
                  <div>
                    <label className="block font-mono text-[9px] font-bold tracking-widest text-zinc-400 uppercase mb-1.5">Company / Affiliation</label>
                    <div className="relative">
                      <Building className="absolute left-3 top-3 h-4 w-4 text-zinc-500" />
                      <input
                        type="text"
                        placeholder="e.g. Acme Labs or Student"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full rounded-md border border-zinc-800 bg-zinc-900 pl-10 pr-4 py-2.5 font-sans text-xs text-white placeholder-zinc-600 focus:border-brand-cyan focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Avatar Selector */}
                  <div>
                    <label className="block font-mono text-[9px] font-bold tracking-widest text-zinc-400 uppercase mb-2">Select Badge Icon</label>
                    <div className="grid grid-cols-4 gap-2">
                      {avatars.map((av) => (
                        <button
                          id={`avatar-select-btn-${av.id}`}
                          type="button"
                          key={av.id}
                          onClick={() => setFormData({ ...formData, avatarId: av.id })}
                          className={`rounded-lg border p-2 flex flex-col items-center justify-center transition-all ${
                            formData.avatarId === av.id
                              ? "bg-zinc-800/80 border-brand-neon text-white"
                              : "bg-zinc-900 border-zinc-850 hover:bg-zinc-850/50 text-zinc-400"
                          }`}
                        >
                          <span className="text-xl">{av.emoji}</span>
                          <span className="font-mono text-[8px] tracking-wider mt-1">{av.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Checkout Submit */}
                  <div className="pt-4 border-t border-zinc-800">
                    <div className="flex items-center justify-between text-xs mb-4 font-sans font-bold">
                      <span className="text-zinc-400">Total Admission Charge:</span>
                      <span className={`text-sm ${selectedType === "vip" ? "text-brand-magenta" : selectedType === "student" ? "text-brand-cyan" : "text-brand-neon"}`}>
                        {pricing[selectedType].price} (Simulated Free)
                      </span>
                    </div>

                    <button
                      id="ticket-checkout-submit-btn"
                      type="submit"
                      className={`w-full flex items-center justify-center space-x-2 rounded-md py-3 font-display text-xs font-bold tracking-wider text-black transition-transform hover:scale-[1.02] active:scale-95 focus:outline-none ${
                        selectedType === "vip" 
                          ? "bg-brand-magenta text-white hover:bg-opacity-90 shadow-[0_0_15px_rgba(255,0,127,0.15)]" 
                          : selectedType === "student"
                          ? "bg-brand-cyan text-black hover:bg-opacity-90 shadow-[0_0_15px_rgba(0,245,255,0.15)]"
                          : "bg-brand-neon text-black hover:bg-opacity-90 shadow-[0_0_15px_rgba(57,255,20,0.15)]"
                      }`}
                    >
                      <Sparkles className="h-4 w-4" />
                      <span>CLAIM AND GENERATE BADGE</span>
                    </button>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>
      )}

    </div>
  );
}
