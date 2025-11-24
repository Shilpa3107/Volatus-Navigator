import {
  Rocket,
  GraduationCap,
  Building2,
  Wrench,
  Linkedin,
  Twitter,
  Facebook,
  Youtube,
  Instagram,
} from 'lucide-react';

export const DIVISIONS = [
  {
    slug: 'drones-equipment',
    title: 'Drones & Equipment',
    description:
      'Cutting-edge UAV technology and hardware for various applications.',
    icon: Rocket,
  },
  {
    slug: 'training-education',
    title: 'Training & Education',
    description:
      'Comprehensive pilot training and certification programs.',
    icon: GraduationCap,
  },
  {
    slug: 'infrastructure-inspection',
    title: 'Infrastructure & Inspection',
    description:
      'Advanced aerial inspection services for critical infrastructure.',
    icon: Building2,
  },
  {
    slug: 'specialized-services',
    title: 'Specialized Services',
    description: 'Customized drone solutions for unique industry challenges.',
    icon: Wrench,
  },
];

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const SOCIAL_LINKS = [
  { name: 'LinkedIn', href: '#', icon: Linkedin },
  { name: 'Twitter', href: '#', icon: Twitter },
  { name: 'Facebook', href: '#', icon: Facebook },
  { name: 'YouTube', href: '#', icon: Youtube },
  { name: 'Instagram', href: '#', icon: Instagram },
];
