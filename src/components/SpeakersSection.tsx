/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { SPEAKERS } from "../data";
import { Speaker, SpeakerProposal } from "../types";
import { Search, Twitter, Github, Linkedin, Calendar, Sparkles, Send, CheckCircle, FileText, UserPlus } from "lucide-react";

interface SpeakersSectionProps {
  proposals: SpeakerProposal[];
  onAddProposal: (proposal: Omit<SpeakerProposal, "id" | "status" | "submittedAt">) => void;
}

export default function SpeakersSection({ proposals, onAddProposal }: SpeakersSectionProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [isApplying, setIsApplying] = useState(false);
  
  // Speaker Proposal Form State
  const [proposalForm, setProposalForm] = useState({
    fullName: "",
    email: "",
    title: "",
    track: "Frontend & UI",
    abstract: "",
    bio: "",
  });
  const [formSuccess, setFormSuccess] = useState(false);

  // Extract all unique topics
  const allTopics = Array.from(new Set(SPEAKERS.flatMap((s) => s.topics)));

  // Filter Speakers
  const filteredSpeakers = SPEAKERS.filter((speaker) => {
    const matchesSearch =
      speaker.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      speaker.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      speaker.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      speaker.bio.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesTopic = selectedTopic ? speaker.topics.includes(selectedTopic) : true;
    
    return matchesSearch && matchesTopic;
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!proposalForm.fullName || !proposalForm.email || !proposalForm.title || !proposalForm.abstract) {
      return;
    }

    onAddProposal(proposalForm);
    setFormSuccess(true);
    setProposalForm({
      fullName: "",
      email: "",
      title: "",
      track: "Frontend & UI",
      abstract: "",
      bio: "",
    });

    setTimeout(() => {
      setFormSuccess(false);
      setIsApplying(false);
    }, 4000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      
      {/* Tab Header Banner */}
      <div className="flex flex-col justify-between border-b border-zinc-800 pb-8 md:flex-row md:items-end">
        <div>
          <h2 className="font-display text-4xl font-black text-white sm:text-5xl uppercase">
            SPEAKER <span className="text-brand-neon">ROSTER</span>
          </h2>
          <p className="mt-2 text-sm text-zinc-400 max-w-md">
            Meet the web engineers, browser architects, and tech visionaries heading our broadcast panels.
          </p>
        </div>
        
        {/* Call to Speaker Button */}
        <div className="mt-4 md:mt-0">
          <button
            id="cfp-toggle-btn"
            onClick={() => setIsApplying(!isApplying)}
            className={`inline-flex items-center space-x-2.5 rounded-md px-4 py-3 font-display text-xs font-bold tracking-wider transition-all duration-200 ${
              isApplying 
                ? "bg-zinc-800 text-white border border-zinc-700"
                : "bg-brand-neon text-black font-extrabold hover:scale-105 shadow-[0_0_15px_rgba(57,255,20,0.15)]"
            }`}
          >
            <UserPlus className="h-4 w-4" />
            <span>{isApplying ? "VIEW SPEAKER DIRECTORY" : "BE A SPEAKER (SUBMIT CFP)"}</span>
          </button>
        </div>
      </div>

      {isApplying ? (
        /* ================= SPEAKER PROPOSAL WORKFLOW ================= */
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          
          {/* CFP Guideline Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-6 backdrop-blur-sm">
              <span className="font-mono text-[10px] font-bold tracking-widest text-brand-magenta">CALL FOR PAPERS</span>
              <h3 className="font-display text-xl font-bold text-white mt-2 mb-3">INVITATION & GUIDELINES</h3>
              <p className="font-sans text-xs text-zinc-400 leading-relaxed mb-4">
                We are looking for cutting-edge topics covering web fundamentals, client performance, AI developer tooling, and engineering mental health.
              </p>
              
              <ul className="space-y-3 font-sans text-xs text-zinc-400 border-t border-zinc-800 pt-4">
                <li className="flex items-start space-x-2.5">
                  <span className="text-brand-neon font-mono mt-0.5">//</span>
                  <span><strong>Duration:</strong> Standard sessions are 35-45 minutes.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <span className="text-brand-cyan font-mono mt-0.5">//</span>
                  <span><strong>Format:</strong> Streamed live via pre-recorded high-fidelity feed or live virtual terminal.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <span className="text-brand-magenta font-mono mt-0.5">//</span>
                  <span><strong>Compensation:</strong> Selected speakers receive standard honors, exclusive swags, and promotion in New York tech boards.</span>
                </li>
              </ul>
            </div>

            {/* Submitted Proposals Registry */}
            {proposals.length > 0 && (
              <div className="rounded-xl border border-zinc-800 bg-brand-dark p-6">
                <div className="flex items-center space-x-2 border-b border-zinc-800 pb-3 mb-4">
                  <FileText className="h-4 w-4 text-brand-neon" />
                  <h4 className="font-display text-xs font-bold tracking-wider text-white uppercase">YOUR PROPOSALS ({proposals.length})</h4>
                </div>
                
                <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                  {proposals.map((prop) => (
                    <div key={prop.id} className="rounded-lg bg-zinc-900/60 p-3 border border-zinc-800/60 text-xs">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-mono text-[9px] font-bold text-brand-cyan uppercase bg-brand-cyan/5 px-2 py-0.5 rounded border border-brand-cyan/20">{prop.track}</span>
                        <span className="font-mono text-[9px] text-zinc-500">{prop.submittedAt.split("T")[0]}</span>
                      </div>
                      <h5 className="font-display font-bold text-white truncate">{prop.title}</h5>
                      <div className="mt-2 flex items-center justify-between text-[10px]">
                        <span className="text-zinc-400">By {prop.fullName}</span>
                        <span className="font-mono font-bold text-yellow-500 uppercase flex items-center space-x-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-yellow-500 animate-pulse inline-block" />
                          <span>PENDING REVIEW</span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* CFP Submission Form */}
          <div className="lg:col-span-8">
            <div className="rounded-xl border border-zinc-800 bg-brand-dark p-6 md:p-8 relative">
              {formSuccess ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="rounded-full bg-brand-neon/10 p-4 border border-brand-neon/30 text-brand-neon mb-6">
                    <CheckCircle className="h-12 w-12" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white mb-2">PROPOSAL REGISTERED!</h3>
                  <p className="font-sans text-sm text-zinc-400 max-w-md">
                    Thank you! Your abstract has been logged into our review engine. The selection committee will email you updates on your proposal status.
                  </p>
                  <div className="mt-6 font-mono text-[11px] text-brand-neon border border-brand-neon/20 bg-brand-neon/5 px-3 py-1.5 rounded">
                    PROPOSAL ID: CFP-{Math.random().toString(36).substring(2, 8).toUpperCase()}
                  </div>
                </div>
              ) : (
                <form id="cfp-form" onSubmit={handleFormSubmit} className="space-y-6">
                  <div className="border-b border-zinc-800 pb-4 mb-6">
                    <h3 className="font-display text-lg font-bold text-white">SUBMIT TALK PROPOSAL</h3>
                    <p className="font-sans text-xs text-zinc-400">Fill in your talk title and specifications to register as a potential speaker.</p>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                      <label className="block font-mono text-[10px] font-bold tracking-widest text-zinc-400 uppercase mb-2">FULL NAME *</label>
                      <input
                        type="text"
                        required
                        value={proposalForm.fullName}
                        onChange={(e) => setProposalForm({ ...proposalForm, fullName: e.target.value })}
                        placeholder="e.g. Jean Doe"
                        className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-4 py-3 font-sans text-sm text-white placeholder-zinc-600 focus:border-brand-neon focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[10px] font-bold tracking-widest text-zinc-400 uppercase mb-2">EMAIL ADDRESS *</label>
                      <input
                        type="email"
                        required
                        value={proposalForm.email}
                        onChange={(e) => setProposalForm({ ...proposalForm, email: e.target.value })}
                        placeholder="e.g. jean@company.com"
                        className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-4 py-3 font-sans text-sm text-white placeholder-zinc-600 focus:border-brand-neon focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                      <label className="block font-mono text-[10px] font-bold tracking-widest text-zinc-400 uppercase mb-2">TALK TITLE *</label>
                      <input
                        type="text"
                        required
                        value={proposalForm.title}
                        onChange={(e) => setProposalForm({ ...proposalForm, title: e.target.value })}
                        placeholder="e.g. Building Edge APIs with WASM modules"
                        className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-4 py-3 font-sans text-sm text-white placeholder-zinc-600 focus:border-brand-neon focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[10px] font-bold tracking-widest text-zinc-400 uppercase mb-2">TOPIC TRACK *</label>
                      <select
                        value={proposalForm.track}
                        onChange={(e) => setProposalForm({ ...proposalForm, track: e.target.value })}
                        className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-4 py-3 font-sans text-sm text-white focus:border-brand-neon focus:outline-none appearance-none"
                      >
                        <option value="Frontend & UI">Frontend & UI</option>
                        <option value="Backend & Infra">Backend & Infra</option>
                        <option value="AI & Agents">AI & Agents</option>
                        <option value="Dev Culture">Dev Culture</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] font-bold tracking-widest text-zinc-400 uppercase mb-2">ABSTRACT / DESCRIPTION *</label>
                    <textarea
                      required
                      rows={4}
                      value={proposalForm.abstract}
                      onChange={(e) => setProposalForm({ ...proposalForm, abstract: e.target.value })}
                      placeholder="Detail what attendees will learn in your talk, specific tech used, and expected pre-requisites..."
                      className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-4 py-3 font-sans text-sm text-white placeholder-zinc-600 focus:border-brand-neon focus:outline-none resize-none"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] font-bold tracking-widest text-zinc-400 uppercase mb-2">SHORT BIOGRAPHY</label>
                    <textarea
                      rows={3}
                      value={proposalForm.bio}
                      onChange={(e) => setProposalForm({ ...proposalForm, bio: e.target.value })}
                      placeholder="Tell us about yourself, current role, or past speaking experiences..."
                      className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-4 py-3 font-sans text-sm text-white placeholder-zinc-600 focus:border-brand-neon focus:outline-none resize-none"
                    />
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      id="cfp-submit-btn"
                      type="submit"
                      className="inline-flex items-center space-x-2 rounded-md bg-brand-neon px-6 py-3 font-display text-sm font-bold tracking-wider text-black transition-transform hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(57,255,20,0.15)]"
                    >
                      <Send className="h-4 w-4" />
                      <span>SUBMIT PROPOSAL</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>
      ) : (
        /* ================= SPEAKERS DIRECTORY ================= */
        <div className="mt-8 space-y-8">
          
          {/* Filters & Topic Badges Row */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-y border-zinc-850 py-4">
            
            {/* Search Input */}
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-3 top-3.5 h-4 w-4 text-zinc-500" />
              <input
                id="speaker-search-input"
                type="text"
                placeholder="Search speakers or topics..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-md border border-zinc-850 bg-zinc-900/60 pl-10 pr-4 py-2.5 font-sans text-xs text-white placeholder-zinc-600 focus:border-brand-cyan focus:outline-none"
              />
            </div>

            {/* Filter tags */}
            <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
              <button
                id="filter-topic-all"
                onClick={() => setSelectedTopic(null)}
                className={`rounded-full px-3 py-1 font-mono text-[10px] font-bold tracking-widest uppercase transition-colors ${
                  selectedTopic === null
                    ? "bg-brand-neon text-black"
                    : "bg-zinc-900 text-zinc-400 hover:text-white"
                }`}
              >
                ALL TOPICS
              </button>
              
              {allTopics.map((topic) => (
                <button
                  id={`filter-topic-${topic.replace(/\s+/g, '-').toLowerCase()}`}
                  key={topic}
                  onClick={() => setSelectedTopic(topic)}
                  className={`rounded-full px-3 py-1 font-mono text-[10px] font-bold tracking-widest uppercase transition-colors whitespace-nowrap ${
                    selectedTopic === topic
                      ? "bg-brand-neon text-black"
                      : "bg-zinc-900 text-zinc-400 hover:text-white"
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>

          {/* Speakers Grid */}
          {filteredSpeakers.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center border border-dashed border-zinc-800 rounded-xl">
              <p className="font-mono text-zinc-500 text-xs">// NO SPEAKERS MATCHING FILTER CRITERIA</p>
              <button
                id="reset-filters-btn"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedTopic(null);
                }}
                className="mt-4 font-display text-xs text-brand-cyan font-bold underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filteredSpeakers.map((speaker) => (
                <div
                  key={speaker.id}
                  className="group rounded-xl border border-zinc-850 bg-brand-dark/45 hover:bg-brand-dark overflow-hidden transition-all duration-300 hover:border-zinc-700 hover:translate-y-[-4px]"
                >
                  {/* Avatar wrapper */}
                  <div className="relative aspect-square overflow-hidden bg-zinc-900">
                    <img
                      src={speaker.avatar}
                      alt={speaker.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    
                    {speaker.isKeynote && (
                      <div className="absolute top-3 left-3 rounded bg-brand-magenta px-2 py-0.5 border border-brand-magenta/30 shadow">
                        <span className="font-mono text-[9px] font-extrabold tracking-wider text-white">KEYNOTE</span>
                      </div>
                    )}
                    
                    {/* Social links hover overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3.5">
                      {speaker.socials.twitter && (
                        <a href={speaker.socials.twitter} target="_blank" rel="noreferrer" className="rounded-full bg-zinc-900 p-2 text-white hover:bg-brand-magenta hover:text-white transition-colors">
                          <Twitter className="h-4 w-4" />
                        </a>
                      )}
                      {speaker.socials.github && (
                        <a href={speaker.socials.github} target="_blank" rel="noreferrer" className="rounded-full bg-zinc-900 p-2 text-white hover:bg-brand-cyan hover:text-black transition-colors">
                          <Github className="h-4 w-4" />
                        </a>
                      )}
                      {speaker.socials.linkedin && (
                        <a href={speaker.socials.linkedin} target="_blank" rel="noreferrer" className="rounded-full bg-zinc-900 p-2 text-white hover:bg-brand-neon hover:text-black transition-colors">
                          <Linkedin className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Content area */}
                  <div className="p-4.5">
                    <span className="font-mono text-[9px] font-bold text-zinc-500 uppercase tracking-widest">{speaker.company}</span>
                    <h3 className="font-display text-lg font-bold text-white mt-1 group-hover:text-brand-neon transition-colors truncate">
                      {speaker.name}
                    </h3>
                    <p className="font-sans text-[11px] text-zinc-400 mt-1 line-clamp-2 h-8">
                      {speaker.role}
                    </p>

                    {/* Speaker topics */}
                    <div className="mt-4.5 pt-4.5 border-t border-zinc-850 flex flex-wrap gap-1">
                      {speaker.topics.slice(0, 3).map((topic) => (
                        <span key={topic} className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-zinc-400">
                          #{topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
}
