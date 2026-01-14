import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface DoctorProfile {
  name: string;
  role: string;
  credentials: string[];
  image: string;
  bio: string;
}

export interface Testimonial {
  id: number;
  text: string;
  author: string;
  role?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}