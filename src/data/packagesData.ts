import { ComboPackage } from '../types';

export const COMBO_PACKAGES: ComboPackage[] = [
  {
    id: 'pkg-student',
    title: 'Student & Dorm Furniture Package',
    categoryTag: 'Students',
    targetAudience: 'University & Mess Students in Dhaka, Chittagong, Sylhet, etc.',
    iconName: 'GraduationCap',
    description: 'Complete room setup tailored for students living away from home in rented rooms or dorms. Affordable, durable, and space-optimized.',
    problemSolved: 'Eliminates buying mismatched low-quality items from multiple shops; gives students a dedicated study space & posture support.',
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80',
    tiers: [
      {
        tierName: 'Essential',
        priceBDT: 18500,
        items: [
          { name: 'Ergonomic Student Study Table (Cable Grommet)', quantity: 1 },
          { name: 'Breathable Mesh Study Chair', quantity: 1 },
          { name: 'Single Metal-Frame Bed (3x6.5 ft)', quantity: 1 }
        ],
        keyBenefits: ['Affordable entry tier', 'Compact footprint for small rooms', 'Durable powder-coated steel']
      },
      {
        tierName: 'Comfort',
        priceBDT: 29500,
        popularChoice: true,
        items: [
          { name: 'Study Table with Bookcase Shelf', quantity: 1 },
          { name: 'Ergonomic Mid-Back Mesh Chair', quantity: 1 },
          { name: 'Single Bed with Under-Bed Storage Drawer', quantity: 1 },
          { name: '2-Door Compact Almirah/Wardrobe', quantity: 1 },
          { name: 'LED Desk Lamp Holder', quantity: 1 }
        ],
        keyBenefits: ['Includes clothing storage', 'Extra shelf space for textbooks', 'High posture comfort']
      },
      {
        tierName: 'Premium',
        priceBDT: 44500,
        items: [
          { name: 'Executive Large Study Desk', quantity: 1 },
          { name: 'AF-ErgoPro High Back Chair with Headrest', quantity: 1 },
          { name: 'Single Bed with Hydraulic Storage Chamber', quantity: 1 },
          { name: '3-Tier Bookshelf Column', quantity: 1 },
          { name: 'Spacious Sliding Wardrobe', quantity: 1 },
          { name: 'Bedside Table + Desk Organizer Kit', quantity: 1 }
        ],
        keyBenefits: ['Maximum storage capacity', 'Premium orthopedic chair', 'Hydraulic mattress lift']
      }
    ]
  },
  {
    id: 'pkg-couple',
    title: 'Newly Married Couple Home Package',
    categoryTag: 'Newly Married',
    targetAudience: 'Newly wedded couples setting up their first home',
    iconName: 'HeartHandshake',
    description: 'A thoughtfully curated total home solution that removes the stress and decision fatigue of buying room by room.',
    problemSolved: 'Prevents budget overruns and mismatched furniture for young couples starting a new chapter together.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
    tiers: [
      {
        tierName: 'Starter',
        priceBDT: 78000,
        items: [
          { name: 'Master King Bed (Solid Wood Veneer)', quantity: 1 },
          { name: '3-Door Lockable Wardrobe/Almirah', quantity: 1 },
          { name: 'Dressing Table with Mirror & Stool', quantity: 1 }
        ],
        keyBenefits: ['Covers bedroom essentials', 'High durability wood veneer', 'Spacious storage']
      },
      {
        tierName: 'Comfort',
        priceBDT: 145000,
        popularChoice: true,
        items: [
          { name: 'King Size Hydraulic Storage Bed', quantity: 1 },
          { name: '4-Door Sliding Mirror Wardrobe', quantity: 1 },
          { name: 'Luxury Dressing Table Set', quantity: 1 },
          { name: 'Bedside Nightstands', quantity: 2 },
          { name: '4-Seater Dining Table Set with Cushioned Chairs', quantity: 1 }
        ],
        keyBenefits: ['Complete Bedroom + Dining solution', 'Hydraulic bed lift', 'Coordinated modern style']
      },
      {
        tierName: 'Premium',
        priceBDT: 265000,
        items: [
          { name: 'King Hydraulic Storage Bed Set', quantity: 1 },
          { name: '4-Door Sliding Wardrobe with Interior Sensor Light', quantity: 1 },
          { name: 'Dressing Table + 2 Bedside Tables', quantity: 1 },
          { name: 'L-Shape Fabric Sofa Set + Coffee Table', quantity: 1 },
          { name: 'TV / Entertainment Console Unit', quantity: 1 },
          { name: '6-Seater Solid Wood Dining Table Set', quantity: 1 },
          { name: 'Base & Wall Modular Kitchen Cabinet Setup', quantity: 1 },
          { name: 'Entryway Shoe Storage Cabinet', quantity: 1 }
        ],
        keyBenefits: ['Full Home transformation', 'Includes living room & modular kitchen', '100% turn-key installation']
      }
    ]
  },
  {
    id: 'pkg-startup',
    title: 'Startup & Office Launch Package',
    categoryTag: 'Startups',
    targetAudience: 'Entrepreneurs, IT agencies, corporate branches in Dhaka/Chittagong',
    iconName: 'Building2',
    description: 'Fast-track office setup with high-density workstations, manager desks, conference tables, and reception furniture.',
    problemSolved: 'Allows new companies to launch their physical office in 48 hours without spending time sourcing from multiple vendors.',
    image: 'https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?auto=format&fit=crop&w=800&q=80',
    tiers: [
      {
        tierName: 'Bootstrap',
        priceBDT: 48000,
        items: [
          { name: 'Linear Dual Workstation with Wire Management', quantity: 1 },
          { name: 'AF Mesh Ergonomic Staff Chairs', quantity: 2 },
          { name: '2-Drawer Lockable File Cabinet', quantity: 1 }
        ],
        keyBenefits: ['Ideal for 2-person co-founders', 'Scalable modular framework', 'Budget friendly']
      },
      {
        tierName: 'Growing Team',
        priceBDT: 125000,
        popularChoice: true,
        items: [
          { name: '4-Seater Cluster Workstation with Privacy Screens', quantity: 1 },
          { name: 'AF Mesh Ergonomic Staff Chairs', quantity: 4 },
          { name: 'Manager Executive Desk with Credenza', quantity: 1 },
          { name: 'Manager High-Back Chair', quantity: 1 },
          { name: '6-Seater Conference Table', quantity: 1 },
          { name: 'Conference Visitor Chairs', quantity: 6 },
          { name: '4-Drawer File Storage Almirah', quantity: 1 }
        ],
        keyBenefits: ['Furnishes team of 5 + meeting room', 'Professional client meeting image', 'Full cable routing']
      },
      {
        tierName: 'Established',
        priceBDT: 280000,
        items: [
          { name: '8-Seater Modular Open Plan Workstation', quantity: 1 },
          { name: 'AF-ErgoPro Mesh Chairs', quantity: 8 },
          { name: 'Manager Desks with Side Cabinets', quantity: 2 },
          { name: 'Director Executive Suite Desk', quantity: 1 },
          { name: '10-Seater Conference Room Setup', quantity: 1 },
          { name: 'Reception Counter Desk + Waiting Sofa Set', quantity: 1 },
          { name: 'Full Wall Lockable Storage Credenza', quantity: 1 }
        ],
        keyBenefits: ['Complete floor workspace', 'Director suite + reception counter', 'Turn-key office design']
      }
    ]
  },
  {
    id: 'pkg-elderly',
    title: 'Senior Citizen & Elderly Care Package',
    categoryTag: 'Senior Citizens',
    targetAudience: 'Families with elderly parents & senior citizens needing safe, dignified living',
    iconName: 'ShieldPlus',
    description: 'Designed specifically for the physical and spiritual needs of elderly Bangladeshis with easy-access heights and orthopedic support.',
    problemSolved: 'Solves difficulty standing up from low sofas, painful knees during Namaz prayer, and bath/bedroom accessibility issues.',
    image: 'https://images.unsplash.com/photo-1580481072645-022f9a6d1270?auto=format&fit=crop&w=800&q=80',
    tiers: [
      {
        tierName: 'Standard',
        priceBDT: 38500,
        popularChoice: true,
        items: [
          { name: 'Senior Easy-Access Firm Mattress Bed (Optimal 22" height)', quantity: 1 },
          { name: 'Akand Senior Comfort Namaz / Prayer Chair with Sajdah Pad', quantity: 1 },
          { name: 'Firm Armrest Easy Lounge Chair (Easy stand up)', quantity: 1 },
          { name: 'Bedside Safety Table with Grab Rail & Night Light', quantity: 1 },
          { name: 'Childproof Corner Guards & Non-Slip Pads', quantity: 1 }
        ],
        keyBenefits: ['Optimal height for arthritis/knee pain', 'Includes dedicated Namaz prayer chair', 'Safety grab rails & anti-slip']
      }
    ]
  },
  {
    id: 'pkg-doctor',
    title: "Doctor's Consultation Chamber Package",
    categoryTag: 'Healthcare',
    targetAudience: 'Doctors & physicians establishing private chambers across Bangladesh',
    iconName: 'Stethoscope',
    description: 'Complete professional medical chamber setup with doctor desk, examination couch, patient chairs, and medicine display shelf.',
    problemSolved: 'Enables doctors to launch a clean, professional consultation room in a single transaction.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
    tiers: [
      {
        tierName: 'Standard',
        priceBDT: 52000,
        items: [
          { name: 'Doctor Consultation Desk with Drawer Lock', quantity: 1 },
          { name: 'Doctor High-Back Executive Chair', quantity: 1 },
          { name: 'Visitor/Patient Chairs', quantity: 2 },
          { name: 'Medical Examination Couch with Step Stool', quantity: 1 },
          { name: 'Glass Door Medicine Display Cabinet', quantity: 1 },
          { name: 'Patient Privacy Screen Curtain Panel', quantity: 1 }
        ],
        keyBenefits: ['Hygiene certified vinyl surfaces', 'Patient exam couch included', 'Professional clinical appearance']
      }
    ]
  },
  {
    id: 'pkg-restaurant',
    title: 'Restaurant & Cafe Startup Package',
    categoryTag: 'Restaurants',
    targetAudience: 'Café owners, food court stalls & dining restaurant startups',
    iconName: 'Utensils',
    description: 'Heavy duty, spill-proof dining tables, stackable chairs, booth seating, and cash counter.',
    problemSolved: 'Ensures furniture withstands heavy commercial cleaning while providing comfortable dining experiences.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    tiers: [
      {
        tierName: 'Starter',
        priceBDT: 65000,
        items: [
          { name: '4-Seater Commercial Scratch-Resistant Dining Tables', quantity: 3 },
          { name: 'Heavy-Duty Stackable Metal/Polymer Chairs', quantity: 10 },
          { name: 'Cash Counter Desk with Billing Shelf', quantity: 1 },
          { name: 'Display Menu Rack', quantity: 1 }
        ],
        keyBenefits: ['10-seat café setup', 'Easy spill cleanup', 'Stackable for floor washing']
      },
      {
        tierName: 'Comfort',
        priceBDT: 185000,
        popularChoice: true,
        items: [
          { name: 'Dining Tables (4-Seater & 2-Seater Mix)', quantity: 8 },
          { name: 'Ergonomic Restaurant Chairs', quantity: 24 },
          { name: 'Upholstered Booth Sofas (L-Shape & Double Side)', quantity: 2 },
          { name: 'Billing & Cash Counter Desk', quantity: 1 },
          { name: 'Crockery & Condiment Storage Unit', quantity: 1 }
        ],
        keyBenefits: ['30-seat restaurant capacity', 'Includes comfortable booth sofas', 'High revenue return per sq ft']
      }
    ]
  }
];
