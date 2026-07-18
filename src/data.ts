/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Speaker, Session } from "./types";

export const SPEAKERS: Speaker[] = [
  {
    id: "kelsey-hightower",
    name: "Kelsey Hightower",
    role: "Principal Tech Advocate & Mentor",
    company: "Independent (ex-Google)",
    bio: "Minimalist, open-source pioneer, and keynote speaker. Kelsey is known for simplifying complex cloud-native architectures and teaching the world about empathy in tech.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&h=300&q=80",
    topics: ["Cloud Native", "Kubernetes", "Simplification", "Tech Careers"],
    socials: {
      twitter: "https://twitter.com/kelseyhightower",
      github: "https://github.com/kelseyhightower",
      linkedin: "https://linkedin.com"
    },
    isKeynote: true
  },
  {
    id: "sarah-drasner",
    name: "Sarah Drasner",
    role: "VP of Engineering, Web Platforms",
    company: "Google",
    bio: "Author, speaker, and web engineering leader. Sarah has spent over a decade building high-performance web products, creating standard UI animations frameworks, and leading core framework teams.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&h=300&q=80",
    topics: ["Web Performance", "SVG", "Engineering Management", "UI/UX"],
    socials: {
      twitter: "https://twitter.com/sarah_edo",
      github: "https://github.com/sdras",
      linkedin: "https://linkedin.com"
    },
    isKeynote: true
  },
  {
    id: "guillermo-rauch",
    name: "Guillermo Rauch",
    role: "CEO & Founder",
    company: "Vercel",
    bio: "Creator of Next.js and Socket.io. Guillermo is a web development visionary focusing on developer experience, edge computing, and making the web faster for everyone.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&h=300&q=80",
    topics: ["Edge Computing", "Next.js", "Serverless", "React"],
    socials: {
      twitter: "https://twitter.com/rauchg",
      github: "https://github.com/rauchg",
      linkedin: "https://linkedin.com"
    },
    isKeynote: false
  },
  {
    id: "una-kravets",
    name: "Una Kravets",
    role: "Developer Relations Lead, Chrome",
    company: "Google",
    bio: "CSS and web design advocate. Una co-hosts the CSS Podcast and spends her days exploring advanced layout specs, responsive design primitives, and browser standardizations.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&h=300&q=80",
    topics: ["CSS", "Web Design", "Chrome", "UI Architecture"],
    socials: {
      twitter: "https://twitter.com/unakravets",
      github: "https://github.com/una",
      linkedin: "https://linkedin.com"
    },
    isKeynote: false
  },
  {
    id: "tejas-kumar",
    name: "Tejas Kumar",
    role: "International Speaker & Host",
    company: "Developer Alchemist",
    bio: "Global speaker, educator, and full-stack developer. Tejas is famous for high-energy talks that dissect complex technical concepts into accessible, fun stories with live music and comedy.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&h=300&q=80",
    topics: ["WebAssembly", "TypeScript", "Public Speaking", "React"],
    socials: {
      twitter: "https://twitter.com TejasKumar_",
      github: "https://github.com/tejas-kumar",
      linkedin: "https://linkedin.com"
    },
    isKeynote: false
  },
  {
    id: "cassidy-williams",
    name: "Cassidy Williams",
    role: "CTO & Developer Experience Leader",
    company: "Contenda",
    bio: "Software engineer, dynamic content creator, and meme architect. Cassidy loves building keyboards, building web apps, and making tech content highly engaging and accessible.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&h=300&q=80",
    topics: ["React", "Developer Experience", "Content Creation", "Remote Work"],
    socials: {
      twitter: "https://twitter.com/cassidoo",
      github: "https://github.com/cassidoo",
      linkedin: "https://linkedin.com"
    },
    isKeynote: false
  },
  {
    id: "shawn-wang",
    name: "Shawn 'Swyx' Wang",
    role: "AI Engineer & Author",
    company: "Latent Space AI",
    bio: "Editor of Latent Space and founder of Smol AI. Swyx is a leading voice in AI Engineering, focusing on autonomous agents, LLM orchestration, and developer education.",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&h=300&q=80",
    topics: ["AI Engineering", "LLMs", "Autonomous Agents", "Svelte"],
    socials: {
      twitter: "https://twitter.com/swyx",
      github: "https://github.com/swyx",
      linkedin: "https://linkedin.com"
    },
    isKeynote: false
  },
  {
    id: "salma-alam-naylor",
    name: "Salma Alam-Naylor",
    role: "Dev Experience Engineer",
    company: "Sentry",
    bio: "Live coder, music composer, and web builder. Salma streams active software development, focusing on live WebSockets, performance debugging, and making tech education interactive.",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&h=300&q=80",
    topics: ["Live Coding", "Sentry", "JavaScript", "Developer Tooling"],
    socials: {
      twitter: "https://twitter.com/whitep4nth3r",
      github: "https://github.com/whitep4nth3r",
      linkedin: "https://linkedin.com"
    },
    isKeynote: false
  }
];

export const SESSIONS: Session[] = [
  // DAY 1 - OCT 29
  {
    id: "d1-keynote-kelsey",
    title: "Kubernetes is Done. What's Next for the Platform?",
    description: "Cloud technologies have matured, and Kubernetes has successfully run the infrastructure of the world. But as we transition into an era dominated by distributed AI workloads and developer-first clouds, what does the next generation of application platforms look like?",
    speakerId: "kelsey-hightower",
    startTime: "09:30 AM",
    endTime: "10:30 AM",
    date: "Oct 29",
    track: "Backend & Infra",
    stage: "Empire Stage"
  },
  {
    id: "d1-rauch-velocity",
    title: "The Velocity Era: Edge Runtimes & Instant Comps",
    description: "Speed is the only feature that never goes out of style. Learn how we are building global edge runtimes that compile and distribute web pages in milliseconds, and why static rendering is evolving into dynamic server-side speed natively.",
    speakerId: "guillermo-rauch",
    startTime: "11:00 AM",
    endTime: "11:45 AM",
    date: "Oct 29",
    track: "Frontend & UI",
    stage: "Empire Stage"
  },
  {
    id: "d1-una-css",
    title: "Tailwind CSS v4 & The Future of Dynamic Fluid Interfaces",
    description: "Dive deep into Tailwind v4's native Rust compilation engine, standardizing style tokens, container queries, and how CSS has progressed to support fluid, high-fidelity responsive UI without a single line of JavaScript.",
    speakerId: "una-kravets",
    startTime: "01:30 PM",
    endTime: "02:15 PM",
    date: "Oct 29",
    track: "Frontend & UI",
    stage: "Broadway Stage"
  },
  {
    id: "d1-swyx-agents",
    title: "From Prompt to Action: Building Autonomous Developer Agents",
    description: "AI is moving past passive chatting and into active execution. Explore the architectures of autonomous developer agents that read, edit, compile, and debug real repositories, and how engineers can safely manage AI-driven workflows.",
    speakerId: "shawn-wang",
    startTime: "02:30 PM",
    endTime: "03:15 PM",
    date: "Oct 29",
    track: "AI & Agents",
    stage: "Empire Stage"
  },
  {
    id: "d1-cassidy-fun",
    title: "Developer Culture: Why Fun Projects Make You Better",
    description: "In an industry hyper-focused on productivity metrics and enterprise roadmaps, we often forget why we loved coding in the first place. This talk breaks down the science of playful experimentation, custom keyboards, and why side projects prevent burnout.",
    speakerId: "cassidy-williams",
    startTime: "03:45 PM",
    endTime: "04:30 PM",
    date: "Oct 29",
    track: "Dev Culture",
    stage: "Brooklyn Lounge"
  },

  // DAY 2 - OCT 30
  {
    id: "d2-keynote-sarah",
    title: "Crafting High-Performance Web Graphics in the AI Era",
    description: "Web graphics are expanding beyond flat static layouts. Sarah explores how WebGL, SVGs, and browser graphics pipelines are being utilized in high-energy layouts, and how to maintain premium visual craft without degrading loading metrics.",
    speakerId: "sarah-drasner",
    startTime: "09:30 AM",
    endTime: "10:30 AM",
    date: "Oct 30",
    track: "Frontend & UI",
    stage: "Empire Stage"
  },
  {
    id: "d2-tejas-wasm",
    title: "WebAssembly vs JS in 2026: The Ultimate Showdown",
    description: "Is WebAssembly actually taking over web development, or is it a specialized sandbox? This high-energy session compares native runtimes, WASM modules in React components, and how to compile heavy algorithms for smooth client execution.",
    speakerId: "tejas-kumar",
    startTime: "11:00 AM",
    endTime: "11:45 AM",
    date: "Oct 30",
    track: "Backend & Infra",
    stage: "Broadway Stage"
  },
  {
    id: "d2-salma-websockets",
    title: "Going Live! Real-time WebSockets & Edge DBs at Scale",
    description: "Building collaborative applications requires instant message pipelines and zero-latency state synchronization. Salma covers standard socket topologies, conflict-free replicated data types (CRDTs), and debugging live production errors.",
    speakerId: "salma-alam-naylor",
    startTime: "01:30 PM",
    endTime: "02:15 PM",
    date: "Oct 30",
    track: "Backend & Infra",
    stage: "Empire Stage"
  },
  {
    id: "d2-panel-ai",
    title: "Panel Discussion: Will AI Replace the Junior Dev or Create Super-Devs?",
    description: "Join Shawn Wang, Kelsey Hightower, and Cassidy Williams as they debate the current trajectory of software development under the influence of generative agents. A candid, unscripted discussion with audience Q&A.",
    speakerId: "shawn-wang", // primary moderator
    startTime: "03:00 PM",
    endTime: "04:00 PM",
    date: "Oct 30",
    track: "AI & Agents",
    stage: "Empire Stage"
  }
];

export const FAQS = [
  {
    question: "What is PrimeDevHub?",
    answer: "PrimeDevHub is a premium developer-focused online conference based in New York, USA. Inspired by the visual energy and cultural spirit of RenderATL, we bring together elite engineering talent, web visionaries, and cloud leaders for a two-day virtual experience of absolute tech craft."
  },
  {
    question: "When and where does the conference take place?",
    answer: "PrimeDevHub will stream live on October 29 & 30, 2026. Because it is a fully digital online experience, you can join and participate from anywhere in the world! All live events operate on US Eastern Standard Time (EST)."
  },
  {
    question: "How do I claim a ticket?",
    answer: "You can register for a ticket in our Tickets tab! We offer free Student tickets, fully-featured Standard tickets, and VIP passes which unlock access to the interactive live-stream feed, direct Q&A, and live community chat."
  },
  {
    question: "How do I access the live stream?",
    answer: "Once you register for a ticket in the Tickets tab, your ticket will be saved to your local device. The 'Live Stream' tab will instantly unlock! Inside, you'll be able to view high-fidelity stream stages, vote in real-time interactive polls, submit Q&A questions, and chat live with other attendees."
  },
  {
    question: "Can I apply to speak at PrimeDevHub?",
    answer: "Yes! We have an active Call for Speakers. Head over to the 'Apply as Speaker' section inside the Speakers tab to submit your abstract. Our selection committee evaluates proposals on a rolling basis."
  }
];
