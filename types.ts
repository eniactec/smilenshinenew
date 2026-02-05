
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

// --- Database Types ---

export type UserRole = 'admin' | 'doctor' | 'patient';

export interface DB_Dentist {
  id: string;
  name: string;
  specialization: string;
  phone?: string;
  email?: string;
  user_id?: string;
  employment_type?: 'regular' | 'visiting' | 'guest';
  available_days?: number[]; // 0=Sun, 6=Sat
  // New Fields for Profile Page
  bio?: string;
  image_url?: string;
  credentials?: string[];
  is_visible?: boolean;
}

export interface DB_Slot {
  id: string;
  dentist_id: string;
  slot_date: string;
  start_time: string;
  end_time: string;
  is_booked: boolean;
}

export interface DB_Patient {
  id: string;
  name: string;
  phone: string;
  email: string;
  created_at: string;
}

export interface DB_Appointment_Joined {
  id: string;
  status: 'booked' | 'confirmed' | 'completed' | 'cancelled';
  reason: string;
  dentist_id: string;
  dentists: { name: string } | null;
  patients: { name: string; phone: string; email?: string } | null;
  availability_slots: { slot_date: string; start_time: string } | null;
}

export interface DB_Enquiry {
  id: string;
  created_at: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  source_page: string;
  status: 'new' | 'follow_up' | 'converted' | 'general' | 'spam';
  ip_address?: string;
  user_agent?: string;
}

export interface DB_EnquiryNote {
  id: string;
  created_at: string;
  enquiry_id: string;
  note: string;
  created_by?: string;
}

export interface SiteSettings {
  id: number;
  site_title: string;
  site_tagline: string;
  logo_url: string | null;
  favicon_url: string | null;
  logo_width: number;
  logo_height: number;
  show_site_identity: boolean;
  show_branding_assets: boolean;
}

export interface DB_ServiceContent {
  id: number;
  page_slug: string;
  section_key: string;
  image_url: string;
  label: string;
}

export interface DB_GalleryImage {
  id: number;
  image_url: string;
  caption: string;
  sort_order: number;
  created_at: string;
}
