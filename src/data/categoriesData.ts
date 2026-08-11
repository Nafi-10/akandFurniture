import { Category, Product } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: 'office',
    name: 'Office Furniture',
    shortDesc: 'Ergonomic chairs, desks, workstations, and storage engineered for 8-10 hour workday health & productivity.',
    iconName: 'Briefcase',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80',
    problemSolved: 'Solves worker back/neck pain, unorganized office layouts, and startup budget constraints.',
    subcategories: [
      { id: 'off-chair', categoryId: 'office', name: 'Chairs (Executive, Mesh, Manager, Visitor)', description: 'Ergonomic lumbar support & mesh breathable backrest chairs.', itemCount: 18 },
      { id: 'off-desk', categoryId: 'office', name: 'Office Desks (Executive, Manager, Standing)', description: 'Cable-managed, scratch-resistant desks for leaders & staff.', itemCount: 14 },
      { id: 'off-workstation', categoryId: 'office', name: 'Workstations (Linear, Cluster, Cubicles)', description: 'Space-optimizing multi-seater workstations with privacy partitions.', itemCount: 12 },
      { id: 'off-lounge', categoryId: 'office', name: 'Sofa & Lounge (1, 2, 3 Seater & Reception)', description: 'Professional reception & breakroom seating solutions.', itemCount: 10 },
      { id: 'off-storage', categoryId: 'office', name: 'Office Storage (File Cabinets, Credenza, Lockers)', description: 'Heavy lockable document & personal locker storage.', itemCount: 11 },
      { id: 'off-partition', categoryId: 'office', name: 'Partitions & Panels (Fabric, Glass, Desk Screen)', description: 'Acoustic and visual privacy dividers.', itemCount: 8 }
    ]
  },
  {
    id: 'industrial',
    name: 'Industrial Furniture',
    shortDesc: 'Heavy-duty racks, workbenches, lockers & material handling trolleys for factories & garments floors.',
    iconName: 'Factory',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
    problemSolved: 'Eliminates dangerous factory floor clutter, tool loss, static damage in electronics & worker fatigue.',
    subcategories: [
      { id: 'ind-rack', categoryId: 'industrial', name: 'Industrial Racks (Heavy, Pallet, Cantilever)', description: 'Multi-ton load capacity steel rack systems.', itemCount: 15 },
      { id: 'ind-storage', categoryId: 'industrial', name: 'Storage Systems (Tool Cabinet, Bin Cabinet)', description: 'Organized tool & hazardous material cabinets.', itemCount: 10 },
      { id: 'ind-bench', categoryId: 'industrial', name: 'Workbenches (Standard, ESD Anti-Static, Assembly)', description: 'Sturdy production & packing tables.', itemCount: 12 },
      { id: 'ind-locker', categoryId: 'industrial', name: 'Lockers (Multi-Tier, Changing Room)', description: 'Secure multi-compartment personal lockers.', itemCount: 9 },
      { id: 'ind-handling', categoryId: 'industrial', name: 'Material Handling (Trolleys, Pallet Trucks)', description: 'Heavy goods movement trolleys & bin carts.', itemCount: 8 }
    ]
  },
  {
    id: 'hospital',
    name: 'Hospital & Medical Furniture',
    shortDesc: 'Adjustable Fowler hospital beds, patient room furniture, tandem waiting chairs & doctor consultation setups.',
    iconName: 'Stethoscope',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
    problemSolved: 'Improves patient recovery comfort, caregiver efficiency, and waiting area dignity for families.',
    subcategories: [
      { id: 'hosp-bed', categoryId: 'hospital', name: 'Hospital Beds (Manual, Electric, ICU, Fowler)', description: 'Multi-crank and motorized medical positioning beds.', itemCount: 12 },
      { id: 'hosp-patient', categoryId: 'hospital', name: 'Patient Room (Bedside Lockers, Overbed Tables, IV)', description: 'Hygiene-certified room accessories.', itemCount: 11 },
      { id: 'hosp-waiting', categoryId: 'hospital', name: 'Waiting Area (Tandem Beam Chairs, Benches)', description: 'High-density heavy duty visitor seating.', itemCount: 8 },
      { id: 'hosp-doctor', categoryId: 'hospital', name: 'Doctor Chamber (Desks, Exam Couches)', description: 'Professional clinical consultation setups.', itemCount: 7 },
      { id: 'hosp-lab', categoryId: 'hospital', name: 'OT & Lab Furniture (Operating Tables, Mayo)', description: 'Sterilized medical grade equipment.', itemCount: 10 }
    ]
  },
  {
    id: 'kitchen',
    name: 'Modular Kitchen',
    shortDesc: 'Space-maximizing base/wall cabinets, tall pantry units, durable countertops & soft-close organizers.',
    iconName: 'UtensilsCrossed',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    problemSolved: 'Transforms small apartment kitchens into hygienic, organized, strain-free cooking spaces.',
    subcategories: [
      { id: 'kit-base', categoryId: 'kitchen', name: 'Base Cabinets (Standard, Corner, Sink, Pull-out)', description: 'Moisture-proof base storage modules.', itemCount: 12 },
      { id: 'kit-wall', categoryId: 'kitchen', name: 'Wall Cabinets (Lift-Up, Glass Door, Open Shelf)', description: 'Eye-level overhead cabinets.', itemCount: 10 },
      { id: 'kit-tall', categoryId: 'kitchen', name: 'Tall Units (Pantry Larder, Oven Housing)', description: 'Floor-to-ceiling storage pullouts.', itemCount: 6 },
      { id: 'kit-counter', categoryId: 'kitchen', name: 'Countertops (Granite, Quartz, Marble, Solid Surface)', description: 'Stain & scratch resistant surface tops.', itemCount: 8 },
      { id: 'kit-access', categoryId: 'kitchen', name: 'Accessories (Spice Racks, Magic Corner, Cutlery)', description: 'Smooth soft-close drawer organizers.', itemCount: 15 }
    ]
  },
  {
    id: 'kids',
    name: "Kids' Room Furniture",
    shortDesc: 'Growth-adjustable study tables, space-saving loft/bunk beds, rounded safety corners & toy storage.',
    iconName: 'Baby',
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80',
    problemSolved: 'Protects child spinal posture, optimizes small bedroom spaces, and builds tidiness habits early.',
    subcategories: [
      { id: 'kids-bed', categoryId: 'kids', name: "Beds (Bunk Bed, Loft Bed with Desk, Trundle)", description: 'Space-saving beds with safety guardrails.', itemCount: 10 },
      { id: 'kids-study', categoryId: 'kids', name: "Study (Growth Tables, Ergonomic Study Chairs)", description: 'Adjustable desk & chair sets that grow with child.', itemCount: 9 },
      { id: 'kids-storage', categoryId: 'kids', name: "Storage (Wardrobe, Toy Organizer Bins)", description: 'Child-accessible low height organizers.', itemCount: 8 }
    ]
  },
  {
    id: 'institutional',
    name: 'Institutional Furniture',
    shortDesc: 'Durable school student desks, lecture hall chairs with writing pads, lab benches & library tables.',
    iconName: 'GraduationCap',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
    problemSolved: 'Eliminates overcrowded, damaged classroom benches and supports focused learning across schools & colleges.',
    subcategories: [
      { id: 'inst-school', categoryId: 'institutional', name: 'School Furniture (Student Desks, Bench Combo)', description: 'Heavy steel frame student desk & bench sets.', itemCount: 12 },
      { id: 'inst-college', categoryId: 'institutional', name: 'College & University (Lecture Pads, Seminar)', description: 'Lecture chairs with integrated writing tablets.', itemCount: 10 },
      { id: 'inst-coaching', categoryId: 'institutional', name: 'Coaching Center (Foldable Tables, Stackable)', description: 'Flexible seating for high density training centers.', itemCount: 8 }
    ]
  },
  {
    id: 'chair',
    name: 'Chairs (Standalone)',
    shortDesc: 'Dedicated chair category covering ergonomic office mesh, home accent, gaming & Namaz/Prayer chairs.',
    iconName: 'Armchair',
    image: 'https://images.unsplash.com/photo-1580481072645-022f9a6d1270?auto=format&fit=crop&w=800&q=80',
    problemSolved: 'Offers specialized seating including Namaz prayer chairs for elderly Muslims and ergonomic gaming chairs.',
    subcategories: [
      { id: 'ch-office', categoryId: 'chair', name: 'Office Chairs (Executive, Mesh, AF-Premium)', description: 'Adjustable headrest & lumbar office chairs.', itemCount: 16 },
      { id: 'ch-specialty', categoryId: 'chair', name: 'Specialty (Namaz Prayer Chair, Gaming, Easy Chair)', description: 'Tailored for spiritual prayer comfort & elderly back support.', itemCount: 12 },
      { id: 'ch-home', categoryId: 'chair', name: 'Home & Dining (Dining Chairs, Accent, Balcony)', description: 'Elegant wooden & upholstered home seating.', itemCount: 14 }
    ]
  },
  {
    id: 'restaurant',
    name: 'Restaurant & Cafe Furniture',
    shortDesc: 'Heavy-traffic dining tables, stackable cafe chairs, custom booth sofas & cash counters.',
    iconName: 'Coffee',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    problemSolved: 'Solves commercial durability issues, easy spill cleaning, and complete restaurant startup setups.',
    subcategories: [
      { id: 'rest-table', categoryId: 'restaurant', name: 'Restaurant Tables (2/4/6 Seater, Round, Bar)', description: 'Spill-resistant commercial dining tables.', itemCount: 11 },
      { id: 'rest-chair', categoryId: 'restaurant', name: 'Restaurant Chairs (Stackable, Bar Stools)', description: 'High durability stackable dining chairs.', itemCount: 14 },
      { id: 'rest-booth', categoryId: 'restaurant', name: 'Booths & Sofas (Single Side, L-Shape)', description: 'Upholstered high comfort dining booths.', itemCount: 7 }
    ]
  },
  {
    id: 'home',
    name: 'Home Furniture',
    shortDesc: 'Living room sofa sets, dining tables, hydraulic storage beds, prayer room units & balcony swing chairs.',
    iconName: 'Home',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
    problemSolved: 'Optimizes small apartment living spaces, solves prayer room needs, and provides elderly-friendly beds.',
    subcategories: [
      { id: 'home-living', categoryId: 'home', name: 'Living Room (Sofa Sets, TV Units, Coffee Tables)', description: 'Modular L-shape sofas and TV consoles.', itemCount: 18 },
      { id: 'home-dining', categoryId: 'home', name: 'Dining Room (4, 6, 8 Seater Dining Sets, Sideboards)', description: 'Solid wood dining tables and crockery cabinets.', itemCount: 12 },
      { id: 'home-bedroom', categoryId: 'home', name: 'Bedroom (Beds with Hydraulic Storage, Wardrobes)', description: 'Beds with hidden lift storage & sliding almirah.', itemCount: 16 },
      { id: 'home-prayer', categoryId: 'home', name: 'Prayer Room / Pooja Unit (Quran Stand, Mat Rack)', description: 'Dedicated Islamic prayer accessories & Namaz setup.', itemCount: 8 },
      { id: 'home-balcony', categoryId: 'home', name: 'Balcony & Outdoor (Rattan Chairs, Swing Chairs)', description: 'Weatherproof balcony relaxation sets.', itemCount: 9 }
    ]
  },
  {
    id: 'interior',
    name: 'Interior Solutions',
    shortDesc: 'WPC wall paneling, false ceilings, SPC flooring, glass partitions, custom doors & profile lighting.',
    iconName: 'Layers',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    problemSolved: 'Eliminates multiple vendor nightmares by providing complete wall, floor, door & lighting under one roof.',
    subcategories: [
      { id: 'int-wall', categoryId: 'interior', name: 'Wall Paneling (WPC, Fluted, Acoustic, PVC)', description: 'Damp-proof decorative wall panels.', itemCount: 10 },
      { id: 'int-ceiling', categoryId: 'interior', name: 'False Ceiling (Gypsum, Wooden, Metal Grid)', description: 'Modern cove lighting false ceilings.', itemCount: 8 },
      { id: 'int-floor', categoryId: 'interior', name: 'Flooring (Laminate, SPC Vinyl, Wooden)', description: 'Waterproof luxury vinyl & hardwood flooring.', itemCount: 9 },
      { id: 'int-doors', categoryId: 'interior', name: 'Door Solutions (WPC Waterproof Doors, Veneer)', description: 'Termite & moisture resistant internal doors.', itemCount: 7 }
    ]
  },
  {
    id: 'accessories',
    name: 'Accessories & Hardware',
    shortDesc: 'Monitor risers, soft-close hinges, ergonomic lumbar cushions, childproofing guards & maintenance kits.',
    iconName: 'Sliders',
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&q=80',
    problemSolved: 'Improves daily desk ergonomics, protects child safety against sharp corners, and maintains furniture life.',
    subcategories: [
      { id: 'acc-desk', categoryId: 'accessories', name: 'Desk Accessories (Monitor Stand, Cable Tray)', description: 'Tidy workspace cable & screen organizers.', itemCount: 12 },
      { id: 'acc-ergo', categoryId: 'accessories', name: 'Ergonomic Support (Lumbar Cushion, Footrest)', description: 'Medical memory foam back & foot rests.', itemCount: 8 },
      { id: 'acc-child', categoryId: 'accessories', name: 'Safety & Childproofing (Corner Guards, Straps)', description: 'Protect kids from sharp furniture edges.', itemCount: 6 },
      { id: 'acc-care', categoryId: 'accessories', name: 'Maintenance & Care (Polish, Scratch Repair)', description: 'Extend furniture shine & scratch protection.', itemCount: 7 }
    ]
  },
  {
    id: 'packages',
    name: 'Combo Solutions (Packages)',
    shortDesc: 'All-in-one curated packages for Students, Couples, Startups, Hospitals, Restaurants & Senior Citizens.',
    iconName: 'PackageCheck',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
    problemSolved: 'The biggest differentiator in Bangladesh: removes decision fatigue and saves money with hassle-free combo sets.',
    subcategories: [
      { id: 'pkg-student', categoryId: 'packages', name: 'Student Packages', description: 'Study desk + Ergonomic chair + Bed set.', itemCount: 3 },
      { id: 'pkg-couple', categoryId: 'packages', name: 'Newly Married Couple Packages', description: 'Complete Master Bedroom + Dining setup.', itemCount: 3 },
      { id: 'pkg-startup', categoryId: 'packages', name: 'Startup / Office Packages', description: 'Workstations + Manager desk + Meeting table.', itemCount: 3 },
      { id: 'pkg-elderly', categoryId: 'packages', name: 'Senior Citizen / Elderly Package', description: 'Easy-access Bed + Namaz Chair + Easy Chair + Commode.', itemCount: 2 }
    ]
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'af-exec-01',
    categoryId: 'office',
    subcategoryId: 'off-chair',
    name: 'AF-ErgoPro Executive Mesh Chair',
    tagline: 'High-back ergonomic lumbar support with 3D armrests',
    description: 'Engineered specifically for Bangladesh’s warm climate, featuring Korean breathable high-tension mesh, 3D adjustable armrests, synchronized tilt mechanism, and pneumatic height adjustment.',
    priceBDT: 18500,
    dimensions: 'W: 68cm x D: 65cm x H: 118-128cm',
    material: 'High-density Korean Mesh, Nylon Fiberglass Frame, Heavy Steel Base',
    features: ['Adjustable Lumbar Pad', 'Breathable Mesh Back', 'Multi-Lock Synchro Tilt', '3D Soft PU Armrests', 'Heavy Duty Gas Lift (Class 4)'],
    problemSolved: 'Prevents lower back pain and chronic neck fatigue during 8-10 hour corporate desk shifts.',
    sectorTarget: 'Offices & Remote Work',
    images: ['https://images.unsplash.com/photo-1580481072645-022f9a6d1270?auto=format&fit=crop&w=800&q=80'],
    isPopular: true,
    inStock: true,
    warrantyYears: 3,
    rating: 4.9,
    reviewCount: 142
  },
  {
    id: 'af-desk-exec-02',
    categoryId: 'office',
    subcategoryId: 'off-desk',
    name: 'Director Executive Desk with Side Storage',
    tagline: 'Spacious L-shape desk with built-in cable grommets and lockable drawers',
    description: 'Premium melamine-laminated anti-scratch desk featuring wire routing trays, soft-close drawers, and a sleek modern accent fascia.',
    priceBDT: 34500,
    dimensions: 'W: 180cm x D: 160cm x H: 75cm',
    material: 'E1 Grade MDF with German Melamine Finish & Powder Coated Steel Frame',
    features: ['Integrated Side Credenza', 'Hidden Cable Routing Channel', 'Central Locking System', 'Leveling Foot Pads'],
    problemSolved: 'Eliminates cluttered desk cords and provides senior managers with an organized, authoritative workspace.',
    sectorTarget: 'Corporate & Senior Management',
    images: ['https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&q=80'],
    isPopular: true,
    inStock: true,
    warrantyYears: 2,
    rating: 4.8,
    reviewCount: 98
  },
  {
    id: 'af-workstation-4p',
    categoryId: 'office',
    subcategoryId: 'off-workstation',
    name: 'Cluster 4-Seater Open Workstation with Fabric Divider',
    tagline: 'Collaborative team desk setup with privacy screens & mobile pedestals',
    description: 'Modular 4-seater open plan cluster designed to maximize office floor efficiency while maintaining individual acoustic privacy.',
    priceBDT: 58000,
    dimensions: 'W: 240cm x D: 120cm x H: 105cm',
    material: 'Cold Rolled Steel Base, Acoustic Fabric Partition, High Impact Edge Banding',
    features: ['Includes 4 Mobile Lockable Pedestals', 'Fabric Sound-Dampening Screens', 'Dual Power Cable Raceway'],
    problemSolved: 'Solves chaotic open office layouts by giving each employee structured privacy and organized power outlets.',
    sectorTarget: 'Startups & Corporate Offices',
    images: ['https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?auto=format&fit=crop&w=800&q=80'],
    inStock: true,
    warrantyYears: 3,
    rating: 4.9,
    reviewCount: 64
  },
  {
    id: 'af-ind-rack-01',
    categoryId: 'industrial',
    subcategoryId: 'ind-rack',
    name: 'Heavy-Duty Industrial Storage Rack (1000kg/Shelf)',
    tagline: 'Industrial-grade beam and upright frame storage for factories & warehouses',
    description: 'Designed for garments factories, pharmaceutical warehouses, and heavy manufacturing. Boltless adjustable shelves made from high tensile steel.',
    priceBDT: 26000,
    dimensions: 'W: 200cm x D: 80cm x H: 240cm (4 Tiers)',
    material: 'High Tensile Structural Steel with Anti-Corrosion Epoxy Powder Coating',
    features: ['1,000 kg Load Capacity Per Tier', 'Adjustable Shelf Heights (50mm Pitch)', 'Safety Pin Beam Lock System'],
    problemSolved: 'Prevents factory floor accidents and product damage by replacing unsafe timber stacks with heavy steel racking.',
    sectorTarget: 'Garment Factories & Warehouses',
    images: ['https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80'],
    isPopular: true,
    inStock: true,
    warrantyYears: 5,
    rating: 5.0,
    reviewCount: 88
  },
  {
    id: 'af-ind-esd-bench',
    categoryId: 'industrial',
    subcategoryId: 'ind-bench',
    name: 'ESD Anti-Static Electronics Assembly Workbench',
    tagline: 'Static-dissipative workbench with overhead LED tube and tool rack',
    description: 'Essential for electronics assembly and repair plants. Fitted with static grounding wires, wrist strap sockets, and overhead LED lighting.',
    priceBDT: 32000,
    dimensions: 'W: 150cm x D: 75cm x H: 180cm',
    material: 'ESD Laminate Top (10^6 ~ 10^9 Ohms Resistance), Steel Frame',
    features: ['Static Grounding Point', 'Overhead LED Bar', 'Integrated Power Strip & Parts Tray Holder'],
    problemSolved: 'Prevents static electricity damage to sensitive electronic components during manufacturing.',
    sectorTarget: 'Electronics Manufacturing & Labs',
    images: ['https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'],
    inStock: true,
    warrantyYears: 2,
    rating: 4.7,
    reviewCount: 31
  },
  {
    id: 'af-hosp-bed-elec',
    categoryId: 'hospital',
    subcategoryId: 'hosp-bed',
    name: 'Full-Fowler Electric Motorized Hospital Bed',
    tagline: 'Remote-controlled 3-function medical bed with collapsible side guard rails',
    description: 'Provides smooth electric adjustment for backrest elevation, leg elevation, and bed height. Includes waterproof medical mattress and IV pole.',
    priceBDT: 85000,
    dimensions: 'L: 215cm x W: 98cm x H: 45-72cm',
    material: 'ABS Molded Head/Foot Board, Anti-bacterial Powder Coated Frame, Mute Casters',
    features: ['Silent Electric Actuators', 'CPR Quick Release Lever', 'Collapsible Aluminum Alloy Side Rails', 'Central Locking Wheel Brake'],
    problemSolved: 'Crucial for ICU and home patient care, enabling easy repositioning without straining caregivers or causing bedsores.',
    sectorTarget: 'Hospitals & Home Care',
    images: ['https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80'],
    isPopular: true,
    inStock: true,
    warrantyYears: 3,
    rating: 4.9,
    reviewCount: 47
  },
  {
    id: 'af-namaz-chair',
    categoryId: 'chair',
    subcategoryId: 'ch-specialty',
    name: 'Akand Senior Comfort Namaz / Prayer Chair',
    tagline: 'Uniquely designed for elderly Muslims to perform Salat with proper dignity & ease',
    description: 'A deeply thoughtful Bangladeshi design featuring a padded reclinable back, attached fold-away Sajdah tablet with velvet padding, and firm orthopedic armrests for standing up easily.',
    priceBDT: 7200,
    dimensions: 'W: 55cm x D: 60cm x H: 85cm',
    material: 'Solid Mahogany Wood Frame with High-Resilience Foam & Breathable Velvet Cover',
    features: ['Attached Adjustable Sajdah Tablet', 'Orthopedic Firm Lumbar Cushion', 'Wide Easy-Grip Armrests for Elderly Support', 'Side Pocket for Tasbih & Surah Book'],
    problemSolved: 'Solves knee and back pain for elderly Muslims during Islamic prayers, providing a comfortable, dignified spiritual experience.',
    sectorTarget: 'Homes & Senior Citizens',
    images: ['https://images.unsplash.com/photo-1580481072645-022f9a6d1270?auto=format&fit=crop&w=800&q=80'],
    isPopular: true,
    inStock: true,
    warrantyYears: 3,
    rating: 5.0,
    reviewCount: 310
  },
  {
    id: 'af-kit-modular-l',
    categoryId: 'kitchen',
    subcategoryId: 'kit-base',
    name: 'Akand Eco-Modular Kitchen Cabinet System',
    tagline: 'Waterproof WPC base cabinets with Magic Corner pull-out & Granite top',
    description: 'Custom-fitted modular kitchen with soft-close German hinges, stainless steel cutlery pullouts, spice racks, and damp-proof WPC construction ideal for Bangladeshi climate.',
    priceBDT: 145000,
    dimensions: 'Custom sizes (Example L-shape 10 ft x 6 ft)',
    material: 'High-Density Waterproof WPC Board, Quartz/Granite Countertop, SS304 Wire Baskets',
    features: ['100% Waterproof & Termite Proof WPC Base', 'Magic Corner Carousel', 'Soft-Close Tandem Drawers', 'Integrated Under-Cabinet LED Strip'],
    problemSolved: 'Eliminates dampness, pest infestation, and clutter in apartment kitchens, making daily cooking effortless.',
    sectorTarget: 'Residential Homes & Apartments',
    images: ['https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80'],
    isPopular: true,
    inStock: true,
    warrantyYears: 10,
    rating: 4.9,
    reviewCount: 76
  },
  {
    id: 'af-kids-loft-bed',
    categoryId: 'kids',
    subcategoryId: 'kids-bed',
    name: 'Junior Growth Loft Bed with Integrated Study Desk',
    tagline: 'Compact loft bed with top sleeping area, built-in study desk, and ladder storage',
    description: 'Combines a full single bed on top with a spacious study desk, bookcase, and wardrobe underneath. Built with rounded smooth safety corners.',
    priceBDT: 42000,
    dimensions: 'W: 200cm x D: 105cm x H: 175cm',
    material: 'Solid Pine Wood & High Density Moisture Resistant Board',
    features: ['Full Guardrail Protection', 'Integrated Desk with LED Lamp Holder', 'Storage Drawers Built in Ladder Steps', 'Rounded Child-Safe Edges'],
    problemSolved: 'Solves space constraints in small urban apartments by fitting a complete bedroom and study desk in a single 3x6 ft footprint.',
    sectorTarget: 'Kids Rooms & Small Apartments',
    images: ['https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80'],
    inStock: true,
    warrantyYears: 3,
    rating: 4.8,
    reviewCount: 52
  },
  {
    id: 'af-bed-hydraulic',
    categoryId: 'home',
    subcategoryId: 'home-bedroom',
    name: 'Akand King Size Hydraulic Storage Bed',
    tagline: 'Solid teak-veneer bed with effortless gas-lift under-bed storage chamber',
    description: 'Features a smooth pneumatic hydraulic mechanism that lifts the mattress easily, exposing a huge dust-free storage chamber for blankets, suitcases, and extra pillows.',
    priceBDT: 48000,
    dimensions: 'L: 205cm x W: 185cm x H: 100cm (King Size)',
    material: 'Seasoned Teak Wood Veneer Board & German Hydraulic Gas Springs',
    features: ['German Pneumatic Hydraulic Lift', 'Dust-Proof Under-Bed Compartments', 'Padded Upholstered Headboard', 'Heavy Metal Support Grid'],
    problemSolved: 'Solves apartment storage shortage by turning unused space under the bed into a clean, massive wardrobe space.',
    sectorTarget: 'Master Bedrooms',
    images: ['https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80'],
    isPopular: true,
    inStock: true,
    warrantyYears: 5,
    rating: 4.9,
    reviewCount: 184
  }
];
