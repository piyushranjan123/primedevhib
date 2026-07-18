/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Speaker {
  id: string;
  name: string;
  role: string;
  company: string;
  bio: string;
  avatar: string;
  topics: string[];
  socials: {
    twitter?: string;
    github?: string;
    linkedin?: string;
    website?: string;
  };
  isKeynote?: boolean;
}

export interface Session {
  id: string;
  title: string;
  description: string;
  speakerId: string;
  startTime: string; // e.g., "09:30 AM"
  endTime: string; // e.g., "10:15 AM"
  date: "Oct 29" | "Oct 30";
  track: "Frontend & UI" | "Backend & Infra" | "AI & Agents" | "Dev Culture";
  stage: "Empire Stage" | "Broadway Stage" | "Brooklyn Lounge";
}

export interface Ticket {
  id: string;
  type: "standard" | "vip" | "student";
  buyerName: string;
  buyerEmail: string;
  buyerCompany: string;
  buyerAvatarUrl?: string;
  purchaseDate: string;
  referenceCode: string;
}

export interface ChatMessage {
  id: string;
  senderName: string;
  senderType: "attendee" | "speaker" | "staff" | "vip";
  message: string;
  timestamp: string; // HH:MM:SS
}

export interface SpeakerProposal {
  id: string;
  fullName: string;
  email: string;
  title: string;
  track: string;
  abstract: string;
  bio: string;
  status: "pending" | "accepted" | "declined";
  submittedAt: string;
}

export interface LivePoll {
  id: string;
  question: string;
  options: {
    text: string;
    votes: number;
  }[];
  userVotedIndex?: number;
}
