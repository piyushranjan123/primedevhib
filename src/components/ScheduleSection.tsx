/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { SESSIONS, SPEAKERS } from "../data";
import { Session } from "../types";
import { Calendar, Clock, MapPin, Tag, Plus, Check, Search, Filter, BookOpen } from "lucide-react";

interface ScheduleSectionProps {
  myAgenda: string[]; // list of session ids
  onToggleAgenda: (sessionId: string) => void;
}

export default function ScheduleSection({ myAgenda, onToggleAgenda }: ScheduleSectionProps) {
  const [selectedDate, setSelectedDate] = useState<"Oct 29" | "Oct 30">("Oct 29");
  const [selectedTrack, setSelectedTrack] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showOnlyMyAgenda, setShowOnlyMyAgenda] = useState(false);
  const [expandedSessionId, setExpandedSessionId] = useState<string | null>(null);

  const tracks = ["Frontend & UI", "Backend & Infra", "AI & Agents", "Dev Culture"];

  // Filter sessions
  const filteredSessions = SESSIONS.filter((session) => {
    const matchesDate = session.date === selectedDate;
    const matchesTrack = selectedTrack ? session.track === selectedTrack : true;
    const matchesSearch =
      session.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      session.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      SPEAKERS.find((s) => s.id === session.speakerId)?.name.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesMyAgenda = showOnlyMyAgenda ? myAgenda.includes(session.id) : true;

    return matchesDate && matchesTrack && matchesSearch && matchesMyAgenda;
  });

  const getSpeakerDetails = (speakerId: string) => {
    return SPEAKERS.find((s) => s.id === speakerId);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      
      {/* Schedule Header */}
      <div className="border-b border-zinc-800 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-4xl font-black text-white sm:text-5xl uppercase">
            CONFERENCE <span className="text-brand-magenta">SCHEDULE</span>
          </h2>
          <p className="mt-2 text-sm text-zinc-400 max-w-md">
            Design your custom learning journey. Add sessions to your personal agenda to track schedules.
          </p>
        </div>

        {/* Date Switcher Tabs */}
        <div className="flex bg-zinc-900 border border-zinc-800 p-1.5 rounded-lg">
          <button
            id="schedule-date-oct29"
            onClick={() => setSelectedDate("Oct 29")}
            className={`flex items-center space-x-2 rounded-md px-4 py-2 font-display text-xs font-bold tracking-widest uppercase transition-colors ${
              selectedDate === "Oct 29"
                ? "bg-brand-magenta text-white shadow"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>DAY 1: OCT 29</span>
          </button>
          
          <button
            id="schedule-date-oct30"
            onClick={() => setSelectedDate("Oct 30")}
            className={`flex items-center space-x-2 rounded-md px-4 py-2 font-display text-xs font-bold tracking-widest uppercase transition-colors ${
              selectedDate === "Oct 30"
                ? "bg-brand-magenta text-white shadow"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>DAY 2: OCT 30</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 mt-8">
        
        {/* Left Side: Filter Options Column */}
        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-xl border border-zinc-850 bg-brand-dark p-5">
            <div className="flex items-center space-x-2 text-white font-display text-sm font-bold tracking-wider mb-4 uppercase">
              <Filter className="h-4 w-4 text-brand-cyan" />
              <span>Filter Agendas</span>
            </div>

            {/* Live Search */}
            <div className="relative mb-5">
              <Search className="absolute left-3 top-3 h-4 w-4 text-zinc-500" />
              <input
                id="schedule-search-input"
                type="text"
                placeholder="Search talks, speakers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-md border border-zinc-800 bg-zinc-900 pl-10 pr-4 py-2.5 font-sans text-xs text-white placeholder-zinc-600 focus:border-brand-magenta focus:outline-none"
              />
            </div>

            {/* Agenda Toggle */}
            <div className="border-t border-zinc-800 pt-4 mb-4">
              <button
                id="schedule-agenda-only-toggle"
                onClick={() => setShowOnlyMyAgenda(!showOnlyMyAgenda)}
                className={`flex w-full items-center justify-between rounded-lg p-3 border font-sans text-xs transition-colors ${
                  showOnlyMyAgenda
                    ? "bg-brand-neon/5 border-brand-neon/40 text-brand-neon"
                    : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700"
                }`}
              >
                <div className="flex items-center space-x-2 font-semibold">
                  <BookOpen className="h-4 w-4" />
                  <span>SHOW MY AGENDA ONLY</span>
                </div>
                <span className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                  showOnlyMyAgenda ? "bg-brand-neon text-black" : "bg-zinc-800 text-zinc-400"
                }`}>
                  {myAgenda.length}
                </span>
              </button>
            </div>

            {/* Track Filter */}
            <div className="border-t border-zinc-800 pt-4">
              <span className="block font-mono text-[9px] font-bold tracking-widest text-zinc-500 uppercase mb-3">// TOPICAL TRACKS</span>
              <div className="space-y-2">
                <button
                  id="filter-track-all"
                  onClick={() => setSelectedTrack(null)}
                  className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left font-sans text-xs transition-colors ${
                    selectedTrack === null
                      ? "bg-zinc-800 text-white font-semibold"
                      : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                  }`}
                >
                  <span>All Tracks</span>
                </button>
                
                {tracks.map((track) => (
                  <button
                    id={`filter-track-${track.replace(/[^a-zA-Z0-9]+/g, '-').toLowerCase()}`}
                    key={track}
                    onClick={() => setSelectedTrack(track)}
                    className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left font-sans text-xs transition-colors ${
                      selectedTrack === track
                        ? "bg-zinc-800 text-brand-cyan font-semibold border-l-2 border-brand-cyan"
                        : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                    }`}
                  >
                    <span>{track}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Timeline Sessions List */}
        <div className="lg:col-span-8">
          {filteredSessions.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center border border-dashed border-zinc-800 rounded-xl bg-zinc-900/10">
              <p className="font-mono text-zinc-500 text-xs">// NO SESSIONS REGISTERED FOR THIS FILTER</p>
              <p className="font-sans text-xs text-zinc-600 mt-2">Try resetting your filters or adding some sessions to your agenda.</p>
              {showOnlyMyAgenda && (
                <button
                  id="schedule-reset-agenda-view"
                  onClick={() => setShowOnlyMyAgenda(false)}
                  className="mt-4 rounded bg-zinc-900 border border-zinc-800 hover:bg-zinc-850 text-white font-display text-xs font-semibold px-4 py-2"
                >
                  View All Sessions
                </button>
              )}
            </div>
          ) : (
            <div className="relative border-l border-zinc-800 pl-4 sm:pl-6 space-y-6">
              {filteredSessions.map((session) => {
                const isBookmarked = myAgenda.includes(session.id);
                const speaker = getSpeakerDetails(session.speakerId);
                const isExpanded = expandedSessionId === session.id;

                return (
                  <div key={session.id} className="relative group">
                    {/* Time Dot node on left timeline */}
                    <div className="absolute -left-[21px] sm:-left-[29px] top-4.5 h-3.5 w-3.5 rounded-full bg-zinc-900 border-2 border-zinc-700 group-hover:border-brand-magenta transition-colors" />

                    <div className="rounded-xl border border-zinc-850 bg-zinc-900/40 hover:bg-brand-dark hover:border-zinc-750 p-5 transition-all duration-200">
                      
                      {/* Top Tag Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/60 pb-3.5 mb-3.5">
                        <div className="flex flex-wrap items-center gap-2">
                          {/* Time */}
                          <span className="flex items-center space-x-1 font-mono text-[10px] font-bold text-zinc-400 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
                            <Clock className="h-3 w-3 text-brand-neon" />
                            <span>{session.startTime} - {session.endTime}</span>
                          </span>

                          {/* Stage */}
                          <span className="flex items-center space-x-1 font-mono text-[10px] font-bold text-zinc-400 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
                            <MapPin className="h-3 w-3 text-brand-cyan" />
                            <span>{session.stage}</span>
                          </span>

                          {/* Track */}
                          <span className="rounded bg-brand-cyan/5 border border-brand-cyan/20 px-2 py-0.5 font-mono text-[9px] font-bold tracking-wide text-brand-cyan uppercase">
                            {session.track}
                          </span>
                        </div>

                        {/* Add to Agenda Button */}
                        <button
                          id={`bookmark-btn-${session.id}`}
                          onClick={() => onToggleAgenda(session.id)}
                          className={`flex items-center space-x-1 rounded px-2.5 py-1 font-mono text-[10px] font-bold transition-all duration-200 focus:outline-none ${
                            isBookmarked
                              ? "bg-brand-neon/10 border border-brand-neon/30 text-brand-neon"
                              : "bg-zinc-850 border border-zinc-800 text-zinc-400 hover:bg-zinc-800 hover:text-white"
                          }`}
                        >
                          {isBookmarked ? (
                            <>
                              <Check className="h-3 w-3" />
                              <span className="hidden sm:inline">SAVED</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-3 w-3 text-zinc-500" />
                              <span className="hidden sm:inline">ADD AGENDA</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Main Info */}
                      <div className="text-left">
                        <button
                          id={`expand-session-${session.id}`}
                          onClick={() => setExpandedSessionId(isExpanded ? null : session.id)}
                          className="w-full text-left font-display text-lg font-bold text-white hover:text-brand-magenta transition-colors focus:outline-none"
                        >
                          {session.title}
                        </button>
                        
                        <p className={`font-sans text-xs text-zinc-400 mt-2 leading-relaxed ${isExpanded ? "" : "line-clamp-2"}`}>
                          {session.description}
                        </p>

                        {/* Expand Toggle Link */}
                        <button
                          id={`toggle-text-${session.id}`}
                          onClick={() => setExpandedSessionId(isExpanded ? null : session.id)}
                          className="mt-2 text-left font-mono text-[10px] font-bold text-brand-cyan uppercase tracking-widest hover:underline"
                        >
                          {isExpanded ? "[ Read Less - ]" : "[ Read Abstract + ]"}
                        </button>

                        {/* Speaker Profile info below */}
                        {speaker && (
                          <div className="mt-4 flex items-center space-x-3.5 border-t border-zinc-800/40 pt-4">
                            <img
                              src={speaker.avatar}
                              alt={speaker.name}
                              referrerPolicy="no-referrer"
                              className="h-9 w-9 rounded-full object-cover border border-zinc-700"
                            />
                            <div>
                              <span className="block font-display text-xs font-bold text-white">{speaker.name}</span>
                              <span className="block font-mono text-[9px] text-zinc-500 uppercase">{speaker.role} @ {speaker.company}</span>
                            </div>
                          </div>
                        )}
                        
                        {/* Expanded Speaker Bio Block */}
                        {isExpanded && speaker && (
                          <div className="mt-4 bg-zinc-950 p-4.5 rounded-lg border border-zinc-800/60 text-xs">
                            <span className="block font-mono text-[9px] font-bold text-brand-magenta uppercase tracking-widest mb-1.5">// SPEAKER BIOS</span>
                            <p className="font-sans text-zinc-400 leading-relaxed text-[11px]">{speaker.bio}</p>
                          </div>
                        )}
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
