
import React from 'react';
import { Layout, Zap, Bot, Shield, Code, Globe, Rocket, Target, TrendingUp } from 'lucide-react';
import { Project, Service } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'AstroNivesh',
    category: 'Astrology Finance',
    image: 'https://i.ibb.co/HSXJdgH/Screenshot-2025-12-28-at-1-30-53-PM.png',
    link: 'https://www.astronivesh.com',
    description: 'India\'s most advanced astrology-driven market intelligence engine for traders.'
  },
  {
    id: '2',
    title: 'MEL Studio',
    category: 'SaaS Tool',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200',
    link: 'https://melstudio.replit.app',
    description: 'AI-powered project management tool designed to streamline creative workflows.'
  },
  {
    id: '3',
    title: 'HiBuddi',
    category: 'AI Chat',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200',
    link: 'https://hibuddi.online/',
    description: 'A next-gen AI-driven conversational assistant for human-like instant support.'
  },
  {
    id: '4',
    title: 'SustainRepo',
    category: 'ESG Dashboard',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200',
    link: 'https://sustainrepo.replit.app',
    description: 'Interactive dashboard for tracking sustainability and ESG metrics with real-time data.'
  }
];

export const SERVICES: Service[] = [
  {
    title: 'AI-Powered MVP',
    description: 'Leverage LLMs to generate content, structure, and basic code for rapid prototyping.',
    icon: <Bot className="w-8 h-8 text-purple-400" />
  },
  {
    title: 'Turbo Landing Pages',
    description: 'High-performance websites built in 24 hours. Optimized for speed and conversion.',
    icon: <Zap className="w-8 h-8 text-yellow-400" />
  },
  {
    title: 'Custom Web Apps',
    description: 'Scalable React/TypeScript applications tailored to your business needs.',
    icon: <Code className="w-8 h-8 text-blue-400" />
  },
  {
    title: 'SEO & Growth',
    description: 'Dominating search engines and ensuring your site reaches your target audience.',
    icon: <Globe className="w-8 h-8 text-green-400" />
  }
];

export const JOURNEY_STEPS = [
  {
    title: "Idea Phase",
    description: "AI-driven consultation to refine your vision into a concrete technical roadmap.",
    icon: <Target className="w-10 h-10 text-blue-400" />
  },
  {
    title: "MVP Launch",
    description: "High-speed development to get your product in front of users within days, not months.",
    icon: <Rocket className="w-10 h-10 text-purple-400" />
  },
  {
    title: "Scale Mode",
    description: "Robust, production-grade engineering to handle growth and complex integrations.",
    icon: <TrendingUp className="w-10 h-10 text-pink-400" />
  }
];

export const WHATSAPP_NUMBER = "918800209988";
export const DISPLAY_PHONE = "+91 8800209988";
export const WHATSAPP_MESSAGE = "Hello! I'm interested in building a website with Nexus. Can we chat?";
export const CONTACT_EMAIL = "climstripeshift@gmail.com";
