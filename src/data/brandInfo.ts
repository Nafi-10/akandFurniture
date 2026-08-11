import { Showroom } from '../types';

export const BRAND_INFO = {
  name: 'AKAND Furniture',
  tagline: 'Durability. Smart Design. Innovation.',
  slogan: 'Solving Real-Life Problems Across Bangladesh',
  hotline: '+880 9612-880088',
  whatsapp: '+880 1711-000111',
  email: 'info@akandfurniture.com',
  corporateOffice: 'Akand Tower, Level 7, Plot 14, Bir Uttam AK Khandakar Road, Gulshan-1, Dhaka 1212',
  foundingYear: '2018',
  brandColors: {
    terracottaOrange: '#D04A26', // Used sparingly for accent buttons, active dots, primary CTAs
    taupeCharcoal: '#4A4340',     // Logo text shade
    primaryText: '#1F2937',       // Dark slate body text
    backgroundLight: '#F9F8F6',   // Warm off-white canvas
    cardBg: '#FFFFFF',
    borderLight: '#E5E0D8'
  },
  visionSummary: `Unlike conventional furniture brands in Bangladesh that focus solely on aesthetics, Akand Furniture takes a sector-specific, problem-solving approach. Every category and combo package is designed to address the genuine needs of students, working professionals, newly married couples, senior citizens, healthcare workers, industrialists, and restaurateurs.`
};

export const SHOWROOMS: Showroom[] = [
  {
    id: 'gulshan-flagship',
    city: 'Dhaka',
    area: 'Gulshan 1',
    address: 'Akand Flagship Showroom, Plot 14, Bir Uttam AK Khandakar Road, Gulshan-1, Dhaka',
    phone: '+880 1711-000111',
    email: 'gulshan@akandfurniture.com',
    hours: '10:00 AM - 8:30 PM (7 Days Open)',
    managerName: 'Tanvir Hossain',
    isMainBranch: true,
    mapCoordinates: { lat: 23.7788, lng: 90.4182 }
  },
  {
    id: 'dhanmondi-branch',
    city: 'Dhaka',
    area: 'Dhanmondi',
    address: 'House 42, Road 11/A, Mirpur Road (Opposite Metro Shopping Mall), Dhanmondi, Dhaka',
    phone: '+880 1711-000222',
    email: 'dhanmondi@akandfurniture.com',
    hours: '10:00 AM - 8:00 PM (Fri closed)',
    managerName: 'Mahmudul Hasan',
    mapCoordinates: { lat: 23.7509, lng: 90.3753 }
  },
  {
    id: 'uttara-branch',
    city: 'Dhaka',
    area: 'Uttara',
    address: 'Level 2 & 3, Sector 7, Sonargaon Janapath Road, Uttara, Dhaka',
    phone: '+880 1711-000333',
    email: 'uttara@akandfurniture.com',
    hours: '10:00 AM - 8:30 PM (7 Days Open)',
    managerName: 'Nusrat Jahan',
    mapCoordinates: { lat: 23.8722, lng: 90.3857 }
  },
  {
    id: 'chittagong-gec',
    city: 'Chittagong',
    area: 'GEC Circle',
    address: 'CDA Avenue, Near GEC Convention Hall, GEC Circle, Chittagong',
    phone: '+880 1819-998877',
    email: 'chittagong@akandfurniture.com',
    hours: '10:00 AM - 8:00 PM (7 Days Open)',
    managerName: 'Rafiqul Islam',
    mapCoordinates: { lat: 22.3587, lng: 91.8215 }
  },
  {
    id: 'sylhet-zindabazar',
    city: 'Sylhet',
    area: 'Zindabazar',
    address: 'East Zindabazar Main Road, Near City Center, Sylhet',
    phone: '+880 1712-445566',
    email: 'sylhet@akandfurniture.com',
    hours: '10:00 AM - 8:00 PM',
    managerName: 'Syed Alim',
    mapCoordinates: { lat: 24.8949, lng: 91.8687 }
  }
];
