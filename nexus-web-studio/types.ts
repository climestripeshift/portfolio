
import React from 'react';

export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  link: string;
  description: string;
}

export interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface AIPlanResult {
  title: string;
  pages: string[];
  features: string[];
  techStack: string;
  estimatedTime: string;
}
