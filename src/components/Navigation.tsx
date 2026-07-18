/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Terminal, Calendar, Video, Users, Ticket, HelpCircle, Menu, X, Radio } from "lucide-react";

interface NavigationProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  hasTicket: boolean;
}

export default function Navigation({ currentTab, setCurrentTab, hasTicket }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "America/New_York",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      setCurrentTime(new Intl.DateTimeFormat("en-US", options).format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { id: "home", label: "HOME", icon: Calendar },
    { id: "speakers", label: "SPEAKERS", icon: Users },
    { id: "schedule", label: "SCHEDULE", icon: Terminal },
    { id: "tickets", label: "TICKETS", icon: Ticket },
    { id: "stream", label: "LIVE STREAM", icon: Radio, highlight: true },
  ];

  const handleNavClick = (tabId: string) => {
    setCurrentTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-brand-darker/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo & NYC Meta */}
        <div className="flex items-center space-x-6">
          <button 
            id="nav-logo-btn"
            onClick={() => handleNavClick("home")} 
            className="flex items-center space-x-2 text-left focus:outline-none"
          >
            <span className="font-display text-xl font-black tracking-tighter text-white sm:text-2xl">
              PRIME<span className="text-brand-magenta">DEV</span>HUB
            </span>
          </button>
          
          <div className="hidden items-center space-x-2 border-l border-zinc-800 pl-6 md:flex">
            <span className="font-mono text-[10px] tracking-widest text-zinc-500">NY.EST //</span>
            <span className="font-mono text-xs font-semibold text-brand-neon">{currentTime}</span>
          </div>
        </div>

        {/* Live Indicator Desktop */}
        <div className="hidden lg:flex items-center space-x-4">
          <div className="flex items-center space-x-2 rounded-full border border-brand-neon/30 bg-brand-neon/5 px-3 h-7">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-neon opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-neon"></span>
            </span>
            <span className="font-mono text-[10px] font-bold tracking-widest text-brand-neon">OCT 29-30, 2026</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            
            return (
              <button
                id={`nav-tab-${item.id}`}
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative flex items-center space-x-1.5 px-3 py-2 rounded-md font-display text-xs font-bold tracking-wider transition-all duration-200 ${
                  isActive
                    ? "bg-zinc-900 text-white shadow-sm border border-zinc-800"
                    : item.highlight
                    ? hasTicket
                      ? "text-brand-neon hover:bg-zinc-900/40"
                      : "text-brand-magenta animate-pulse hover:bg-zinc-900/40"
                    : "text-zinc-400 hover:text-white hover:bg-zinc-900/30"
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${isActive ? "text-brand-magenta" : item.highlight ? "text-brand-neon" : "text-zinc-500"}`} />
                <span>{item.label}</span>
                {item.id === "stream" && (
                  <span className={`absolute -top-1 -right-1 flex h-2 w-2 ${hasTicket ? "hidden" : ""}`}>
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-magenta opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-magenta"></span>
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Mobile menu button */}
        <div className="flex md:hidden">
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex items-center justify-center rounded-md p-2 text-zinc-400 hover:bg-zinc-900 hover:text-white focus:outline-none"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-b border-zinc-800 bg-brand-dark md:hidden">
          <div className="space-y-1 px-2 pb-3 pt-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  id={`mobile-nav-tab-${item.id}`}
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex w-full items-center space-x-3 rounded-md px-3 py-3 text-left font-display text-sm font-bold tracking-wider ${
                    isActive
                      ? "bg-zinc-900 text-white border-l-2 border-brand-magenta"
                      : "text-zinc-400 hover:bg-zinc-900/50 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4 text-zinc-500" />
                  <span>{item.label}</span>
                  {item.id === "stream" && !hasTicket && (
                    <span className="rounded-full bg-brand-magenta/10 px-2 py-0.5 text-[9px] text-brand-magenta">
                      LOCKED
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          
          <div className="border-t border-zinc-800 px-4 py-3 flex items-center justify-between">
            <span className="font-mono text-xs text-zinc-500">NY TIME</span>
            <span className="font-mono text-sm text-brand-neon font-bold">{currentTime}</span>
          </div>
        </div>
      )}
    </header>
  );
}
