import { InteriorSolutionItem } from '../types';

export const INTERIOR_SOLUTIONS: InteriorSolutionItem[] = [
  {
    id: 'int-wpc-panel',
    title: 'WPC & Charcoal Fluted Wall Paneling',
    type: 'Wall Paneling',
    description: '100% Waterproof, termite-proof, and fire-retardant decorative fluted wall cladding panels ideal for Bangladeshi humid climate.',
    materials: ['Wood Plastic Composite (WPC)', 'Charcoal Fiber', 'UV Coating'],
    pricePerSqFtBDT: 180,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    benefits: [
      'Eliminates wall dampness & peeling paint',
      'Instant installation over brick or raw walls',
      'Zero maintenance for 15+ years',
      'Adds luxury texture to TV backgrounds & office feature walls'
    ]
  },
  {
    id: 'int-false-ceiling',
    title: 'Gypsum & Wooden Cove False Ceiling',
    type: 'False Ceiling',
    description: 'Modern gypsum board ceiling with ambient LED cove strip light troughs and acoustic sound damping layer.',
    materials: ['Saint-Gobain Gypsum Board', 'Galvanized Metal Channels', 'Warm LED Profile Strips'],
    pricePerSqFtBDT: 140,
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    benefits: [
      'Hides electrical wiring and AC ducts cleanly',
      'Provides thermal insulation reducing summer heat',
      'Diffuses soft, non-glare eye-safe lighting',
      'Reduces room echo'
    ]
  },
  {
    id: 'int-spc-flooring',
    title: 'Waterproof Luxury SPC Vinyl Flooring',
    type: 'Flooring',
    description: 'Stone Polymer Composite (SPC) click-lock flooring planks with built-in IXPE acoustic underlayment.',
    materials: ['Virgin Limestone & PVC Composite', 'IXPE Foam Underlayment', 'Wear Layer 0.5mm'],
    pricePerSqFtBDT: 210,
    image: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=800&q=80',
    benefits: [
      '100% Waterproof - safe against spills and floor washing',
      'Scratch & stain resistant surface',
      'Easy click-lock installation without messy glue',
      'Warm wood feel underfoot'
    ]
  },
  {
    id: 'int-wpc-doors',
    title: 'WPC Waterproof Solid Internal Doors',
    type: 'Doors',
    description: 'High-density WPC solid molded doors designed specifically to withstand bathroom moisture and kitchen steam.',
    materials: ['High Density WPC Shell', 'Polyurethane Foam Core', 'Stainless Steel Soft-Close Hinges'],
    pricePerSqFtBDT: 320,
    image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=800&q=80',
    benefits: [
      'Will never swell, warp, or rot in damp conditions',
      '100% Termite and borer resistant',
      'Excellent sound insulation between rooms',
      'Pre-painted woodgrain or matte finishes'
    ]
  }
];
