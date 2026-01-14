import { Stethoscope, Smile, ShieldCheck, Award, Zap, Users, Activity, Sparkles, Scan } from 'lucide-react';
import { ServiceItem, DoctorProfile, NavItem, Testimonial, FAQItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/#home' },
  { label: 'About Us', href: '/#about' },
  { label: 'Our Team', href: '/#team' },
  { label: 'Treatments', href: '/#services' },
  { label: 'Contact', href: '/#contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    title: 'Dental Implants',
    description: 'Permanent solutions for missing teeth using the most modern implant surgeries.',
    icon: Zap
  },
  {
    title: 'Root Canal Treatment',
    description: 'Painless, single-sitting rotary instrument treatments for infected teeth.',
    icon: Activity
  },
  {
    title: 'Orthodontics',
    description: 'Alignment correction for children and adults using the latest braces and aligners.',
    icon: Users
  },
  {
    title: 'Cosmetic Dentistry',
    description: 'Zoom bleaching, veneers, and smile makeovers to help you win back your smile.',
    icon: Sparkles
  },
  {
    title: 'Child Dentistry',
    description: 'Specialized pedodontist care ensuring a comfortable experience for your little ones.',
    icon: Smile
  },
  {
    title: 'Gum Surgeries & Scaling',
    description: 'Ultrasonic scaling and advanced periodontal surgeries for gum health.',
    icon: ShieldCheck
  },
  {
    title: 'Dentures & Prosthetics',
    description: 'Complete and partial dentures to restore function and aesthetics.',
    icon: Smile
  },
  {
    title: 'Digital X-Rays',
    description: 'Low-radiation digital OPG and X-rays for precise diagnosis.',
    icon: Scan
  },
  {
    title: 'Oral Surgery',
    description: 'Extractions and surgical procedures handled by expert oral surgeons.',
    icon: Stethoscope
  }
];

export const DOCTOR: DoctorProfile = {
  name: 'Dr. Rajat Sethi',
  role: 'Principal Dentist & Implantologist',
  credentials: ['B.D.S.', 'FAGE', 'PGC (Implantology)'],
  image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=800&h=1000',
  bio: 'With over 20 years of experience, Dr. Sethi leads Smile \'n\' Shine with a commitment to excellence. Establish in 2003, the clinic has been awarded "Best Dental Clinic in Gurgaon" multiple times (2013, 2014, 2017).'
};

export const TEAM: DoctorProfile[] = [
  {
    name: 'Dr. Rajat Sethi',
    role: 'Principal Dentist & Implantologist',
    credentials: ['B.D.S.', 'FAGE', 'PGC (Implantology)'],
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400&h=400',
    bio: 'Founder of Smile \'n\' Shine. Specialist in oral implantology, general dentistry, and aesthetic dentistry. Fellow of the prestigious Academy of General Education.'
  },
  {
    name: 'Dr. Shilpa Goswami',
    role: 'Consultant Dental Surgeon',
    credentials: ['B.D.S.'],
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400&h=400',
    bio: 'Consultant dental surgeon with a special interest in cosmetic dentistry. Active participant in continuing education programs.'
  },
  {
    name: 'Dr. Isha Rastogi',
    role: 'Consultant Dental Surgeon',
    credentials: ['B.D.S.'],
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400&h=400',
    bio: 'Specialist in cosmetic dentistry, dedicated to creating beautiful smiles and maintaining high standards of dental care.'
  },
  {
    name: 'Dr. Shalini Grover',
    role: 'Specialist Periodontist',
    credentials: ['M.D.S.'],
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400&h=400',
    bio: 'Specializes in prevention of gum disease, bone regenerative materials, treatment of bleeding gums, and cosmetic gum improvement.'
  },
  {
    name: 'Dr. Varun Grover',
    role: 'Orthodontist',
    credentials: ['M.D.S.'],
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400&h=400',
    bio: 'Expert in self-ligation braces, lingual braces, and clear aligners. Has delivered world-class treatment across 25 clinics in Delhi NCR.'
  },
  {
    name: 'Dr. Supreet Sawhney',
    role: 'Oral Surgeon & Implantologist',
    credentials: ['M.D.S.'],
    image: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=400&h=400',
    bio: 'Specializes in managing complex dental implant cases, especially immediate loading implants and oral surgeries.'
  },
  {
    name: 'Dr. Monika Tandan',
    role: 'Visiting Consultant Endodontist',
    credentials: ['M.D.S.'],
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400&h=400',
    bio: 'Specializes in root canal treatments including single sitting RCTs, post cores, and advanced endodontic surgeries.'
  },
  {
    name: 'Dr. Ankita Wali',
    role: 'Endodontist',
    credentials: ['M.D.S.'],
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400&h=400',
    bio: 'Skilled in microscopic periapical surgeries and conservative dentistry. Has published multiple scientific articles in various journals.'
  },
  {
    name: 'Dr. Piyush Tandon',
    role: 'Consultant Prosthodontist',
    credentials: ['M.D.S.'],
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=400',
    bio: 'In charge of complete and removable partial dentures. Associated with leading colleges and clinics in N.C.R.'
  },
  {
    name: 'Dr. Payal Narula',
    role: 'Visiting Pedodontist',
    credentials: ['M.D.S.'],
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400&h=400',
    bio: 'Specializes in child dentistry, space loss management, and root canal treatment in children.'
  }
];

export const CORPORATE_PARTNERS = [
  // Empanelments / Panels
  "CGHS (Central Govt. Health Scheme)",
  "ECHS (Ex-Servicemen Contributory Health Scheme)",
  "DGEHS (Delhi Govt. Employees Health Scheme)",
  "BSNL",
  "Delhi University (W.U.S.)",
  "Power Grid Corporation of India",
  "NTPC",
  "BHEL",
  "NHPC",
  "ONGC",
  "MMTC",
  "STC",
  "RITES",
  "THDC",
  
  // Camps & Outreach
  "Sherwood Convent School, Gurgaon",
  "Summer Fields School, Gurgaon",
  "Nokia, Gurgaon",
  "Motorola",
  "Ciena India",
  "Nokia Siemens Network",
  "Accenture",
  "E-Funds",
  "Global Health Line 98.4",
  "Hughes Software",
  "Shine Foundation",
  "Samuel Foundation",
  "Hope Foundation",
  "Youth Reach",
  "Maruti Suzuki Powertrain"
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    text: "I'd like to sincerely thank you and your team for giving me the appropriate advice for my first implant and for an excellently executed procedure. I really appreciate the attention to detail, friendly culture at your clinic and a very smooth treatment. It's been 3 months since crown placement and it seems to be a perfect fit.",
    author: "Parul A",
    role: "Implant Patient"
  },
  {
    id: 2,
    text: "I couldn't be happier with the braces and retainer treatment for my son. The level of professionalism exhibited by the entire team was exceptional. Their transparent pricing and clear communication set them apart. My son's smile is transformed, and it's all thanks to this skilled and caring team led by Dr Rajat and Dr Varun.",
    author: "Adit Kohli",
    role: "Orthodontics Patient"
  },
  {
    id: 3,
    text: "I had visited smile and shine dental and was in a lot of pain. The way doctor took care of the root canal was almost pain less and she was very friendly to talk to. She understood that I was paranoid with tooth ache and treatment and she took utmost care of that. Thanks a lot !!!!!!",
    author: "Tushar Aggarwal",
    role: "Root Canal Patient"
  },
  {
    id: 4,
    text: "I have been visiting the clinic for the last 3 years. The clinic maintenance standard are extremely good, very hygienic and always spic-and-span. Dr Isha who was treating me is very professional and has very good hand and had no problems with the implant, capping and other treatments provided to me.",
    author: "Rajan Bakshi",
    role: "Regular Patient"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Do I need to book an appointment in advance?",
    answer: "Yes, we recommend booking an appointment to ensure minimal waiting time. However, we do accommodate walk-ins for emergencies depending on doctor availability."
  },
  {
    question: "Is the Root Canal Treatment painful?",
    answer: "Not at all. With modern rotary instruments and effective anesthesia, Root Canal Treatment is virtually painless. Most of our patients report little to no discomfort during the procedure."
  },
  {
    question: "Do you accept insurance or corporate panels?",
    answer: "Yes, we are empaneled with major organizations like CGHS, ECHS, and various corporate bodies. We also assist with insurance claims for covered procedures."
  },
  {
    question: "What are your sterilization protocols?",
    answer: "We follow strict international sterilization protocols. We use Class B Autoclaves, disposable consumables, and ensure all instruments are pouched and sterilized before every use to prevent cross-contamination."
  },
  {
    question: "How long does a dental implant procedure take?",
    answer: "The surgical placement of an implant usually takes 45-60 minutes. The total treatment time, including the healing period and final crown placement, typically ranges from 3 to 6 months depending on bone quality."
  },
  {
    question: "Do you treat children?",
    answer: "Yes, we have specialized Pedodontists (child dental specialists) who are trained to manage children with extra care and patience, making their dental visit comfortable and fear-free."
  }
];

// Mock Data for Dashboard
export const MOCK_APPOINTMENTS = [
    { id: 101, patient: "Amit Verma", doctor: "Dr. Rajat Sethi", treatment: "Dental Implant", date: "2023-11-20", time: "10:30 AM", status: "Confirmed" },
    { id: 102, patient: "Sarah Lee", doctor: "Dr. Varun Grover", treatment: "Orthodontics", date: "2023-11-20", time: "11:45 AM", status: "Pending" },
    { id: 103, patient: "Rahul Gupta", doctor: "Dr. Monika Tandan", treatment: "Root Canal", date: "2023-11-20", time: "02:15 PM", status: "Completed" },
    { id: 104, patient: "Priya Sharma", doctor: "Dr. Shalini Grover", treatment: "Scaling", date: "2023-11-21", time: "09:00 AM", status: "Confirmed" },
    { id: 105, patient: "John Doe", doctor: "Dr. Rajat Sethi", treatment: "Consultation", date: "2023-11-21", time: "04:30 PM", status: "Pending" },
];