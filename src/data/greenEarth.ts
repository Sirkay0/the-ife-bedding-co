import type { Product } from '@/types/product'

// ─── Green Earth Line ─────────────────────────────────────────────────────────

export const GREEN_EARTH_PRODUCTS: Product[] = [
  // ── Snoozy Villa (Full Orthopedic) ──────────────────────────────────────────
  {
    id: 'ge-snoozy-villa',
    slug: 'snoozy-villa',
    name: 'Green Earth Snoozy Villa',
    category: 'mattresses',
    brand: 'Green Earth',
    subType: 'Full Orthopedic',
    description:
      'The Snoozy Villa is Green Earth\'s flagship Full Orthopedic mattress — engineered with a medical-grade high-density rebonded foam core for complete spinal alignment and therapeutic back support. Its breathable damask quilting regulates body heat through every Nigerian season, while the reinforced dual-edge guard prevents sag and roll-off.',
    tagline: 'Full orthopedic precision. Nigerian durability. Every night, every size.',
    images: [
      '/category-mattress.jpg',
      '/product-ortho-mattress.jpg',
      '/hero-bedroom.jpg',
      '/brand-narrative.jpg',
    ],
    featured: true,
    badge: { label: 'Best Seller', variant: 'top' },
    firmnessScore: 9,
    firmnessLabel: 'Full Orthopedic (Firm & Spinal Aligned)',
    rating: 4.9,
    reviewCount: 487,
    keyHighlights: [
      {
        title: 'Zero-Sag Orthopedic Core',
        description: 'Ultra-dense rebonded foam maintains spinal curvature all night, resisting compression under years of use.',
        icon: 'shield',
      },
      {
        title: 'Climate-Adaptive Damask',
        description: 'Open-pore quilted surface dissipates body heat — optimized for Lagos & Abuja warm seasons.',
        icon: 'flake',
      },
      {
        title: 'Anti-Microbial Treatment',
        description: 'Factory-treated against dust mites, mildew, and tropical humidity degradation.',
        icon: 'sparkle',
      },
      {
        title: 'Reinforced Edge Guard',
        description: 'Prevents border breakdown and roll-off — full usable surface to the edges.',
        icon: 'layers',
      },
    ],
    specifications: {
      'Brand & Line': 'Green Earth — Snoozy Villa Full Orthopedic',
      'Firmness Category': 'Full Orthopedic (Rating 9 / 10)',
      'Core Structure': 'Ultra-Density Medical Grade Rebonded Foam',
      'Outer Fabric': 'Cool-Touch Damask with High-Loft Quilted Top',
      'Country of Origin': 'Assembled in Nigeria — Green Earth Certified Standard',
      'Allergen Treatment': 'Hypoallergenic, dust-mite and anti-fungal sanitized',
      'Flippable': 'Dual-sided symmetric construction for extended longevity',
      'Recommended For': 'Chronic back pain, lumbar issues, firm sleep preference',
    },
    warrantyInfo: '10-Year Manufacturer Warranty covering internal foam breakdown, excessive depression (>1.5 inches), or manufacturing defects.',
    deliveryInfo: 'Free dispatch within Lagos and Abuja. Nationwide freight delivery: 2–4 working days. Cash or Transfer on Delivery available.',
    variants: [
      // 6×7
      { id: 'sv-6x7x12',  sizeLabel: '6×7 ft',   dimensions: '6ft × 7ft (72" × 84")',   thickness: '12 inches', price: 370_000, image: '/images/products/green-earth/snoozy-villa-6x7x12.jpg' },
      { id: 'sv-6x7x10',  sizeLabel: '6×7 ft',   dimensions: '6ft × 7ft (72" × 84")',   thickness: '10 inches', price: 360_000, image: '/images/products/green-earth/snoozy-villa-6x7x10.jpg' },
      { id: 'sv-6x7x8',   sizeLabel: '6×7 ft',   dimensions: '6ft × 7ft (72" × 84")',   thickness: '8 inches',  price: 355_000, image: '/images/products/green-earth/snoozy-villa-6x7x8.jpg' },
      // 6×6
      { id: 'sv-6x6x12',  sizeLabel: '6×6 ft',   dimensions: '6ft × 6ft (72" × 72")',   thickness: '12 inches', price: 310_000, image: '/images/products/green-earth/snoozy-villa-6x6x12.jpg' },
      { id: 'sv-6x6x10',  sizeLabel: '6×6 ft',   dimensions: '6ft × 6ft (72" × 72")',   thickness: '10 inches', price: 295_000, image: '/images/products/green-earth/snoozy-villa-6x6x10.jpg' },
      { id: 'sv-6x6x8',   sizeLabel: '6×6 ft',   dimensions: '6ft × 6ft (72" × 72")',   thickness: '8 inches',  price: 285_000, image: '/images/products/green-earth/snoozy-villa-6x6x8.jpg' },
      // 5×6
      { id: 'sv-5x6x12',  sizeLabel: '5×6 ft',   dimensions: '5ft × 6ft (60" × 72")',   thickness: '12 inches', price: 310_000, image: '/images/products/green-earth/snoozy-villa-5x6x12.jpg' },
      { id: 'sv-5x6x10',  sizeLabel: '5×6 ft',   dimensions: '5ft × 6ft (60" × 72")',   thickness: '10 inches', price: 295_000, image: '/images/products/green-earth/snoozy-villa-5x6x10.jpg' },
      { id: 'sv-5x6x8',   sizeLabel: '5×6 ft',   dimensions: '5ft × 6ft (60" × 72")',   thickness: '8 inches',  price: 285_000, image: '/images/products/green-earth/snoozy-villa-5x6x8.jpg' },
      // 4.5×6
      { id: 'sv-4hx6x12', sizeLabel: '4.5×6 ft', dimensions: '4.5ft × 6ft (54" × 72")', thickness: '12 inches', price: 220_000, image: '/images/products/green-earth/snoozy-villa-4.5x6x12.jpg' },
      { id: 'sv-4hx6x10', sizeLabel: '4.5×6 ft', dimensions: '4.5ft × 6ft (54" × 72")', thickness: '10 inches', price: 200_000, image: '/images/products/green-earth/snoozy-villa-4.5x6x10.jpg' },
      { id: 'sv-4hx6x8',  sizeLabel: '4.5×6 ft', dimensions: '4.5ft × 6ft (54" × 72")', thickness: '8 inches',  price: 190_000, image: '/images/products/green-earth/snoozy-villa-4.5x6x8.jpg' },
      // 3.5×6
      { id: 'sv-3hx6x12', sizeLabel: '3.5×6 ft', dimensions: '3.5ft × 6ft (42" × 72")', thickness: '12 inches', price: 195_000, image: '/images/products/green-earth/snoozy-villa-3.5x6x12.jpg' },
      { id: 'sv-3hx6x10', sizeLabel: '3.5×6 ft', dimensions: '3.5ft × 6ft (42" × 72")', thickness: '10 inches', price: 185_000, image: '/images/products/green-earth/snoozy-villa-3.5x6x10.jpg' },
      { id: 'sv-3hx6x8',  sizeLabel: '3.5×6 ft', dimensions: '3.5ft × 6ft (42" × 72")', thickness: '8 inches',  price: 175_000, image: '/images/products/green-earth/snoozy-villa-3.5x6x8.jpg' },
      // 3×6
      { id: 'sv-3x6x8',   sizeLabel: '3×6 ft',   dimensions: '3ft × 6ft (36" × 72")',   thickness: '8 inches',  price: 170_000, image: '/images/products/green-earth/snoozy-villa-3x6x8.jpg' },
      { id: 'sv-3x6x6',   sizeLabel: '3×6 ft',   dimensions: '3ft × 6ft (36" × 72")',   thickness: '6 inches',  price: 160_000, image: '/images/products/green-earth/snoozy-villa-3x6x6.jpg' },
    ],
  },

  // ── Comfort Cloud (Semi-Orthopedic) ─────────────────────────────────────────
  {
    id: 'ge-comfort-cloud',
    slug: 'comfort-cloud',
    name: 'Green Earth Comfort Cloud',
    category: 'mattresses',
    brand: 'Green Earth',
    subType: 'Semi-Orthopedic',
    description:
      'The Comfort Cloud is Green Earth\'s premium Semi-Orthopedic mattress — the ideal balance between plush comfort and genuine back support. A medium-firm high-resilience foam core adapts to your body curves while still maintaining postural integrity. Available in an exceptionally wide range of sizes and thicknesses, from compact single beds to custom 7×7 dimensions.',
    tagline: 'The sweet spot between cloud softness and orthopedic precision.',
    images: [
      '/product-ortho-mattress.jpg',
      '/category-mattress.jpg',
      '/narrative-ortho.jpg',
      '/hero-bedroom.jpg',
    ],
    featured: true,
    badge: { label: 'Top Rated', variant: 'top' },
    firmnessScore: 7,
    firmnessLabel: 'Semi-Orthopedic (Medium-Firm)',
    rating: 4.8,
    reviewCount: 362,
    keyHighlights: [
      {
        title: 'Adaptive Medium-Firm Core',
        description: 'High-resilience foam that contours to your shape without sacrificing lumbar support.',
        icon: 'shield',
      },
      {
        title: 'Widest Size Range Available',
        description: 'From compact 2.5×6 singles to custom 7×7 dimensions — every Nigerian bed frame covered.',
        icon: 'layers',
      },
      {
        title: 'Breathable Comfort Quilting',
        description: 'Soft-touch knit quilted surface designed for consistent temperature regulation.',
        icon: 'flake',
      },
      {
        title: 'Anti-Microbial Treatment',
        description: 'Factory-sealed against dust mites, mildew, and humidity — lasting hygiene guaranteed.',
        icon: 'sparkle',
      },
    ],
    specifications: {
      'Brand & Line': 'Green Earth — Comfort Cloud Semi-Orthopedic',
      'Firmness Category': 'Semi-Orthopedic (Rating 7 / 10)',
      'Core Structure': 'High-Resilience Medium-Firm Foam with Comfort Layer',
      'Outer Fabric': 'Soft-Touch Knit Quilted with Breathable Top Panel',
      'Country of Origin': 'Assembled in Nigeria — Green Earth Certified Standard',
      'Allergen Treatment': 'Anti-dust-mite and anti-fungal sanitized',
      'Flippable': 'Dual-sided use for extended mattress life',
      'Recommended For': 'Couples, combo sleepers, general comfort preference',
    },
    warrantyInfo: '10-Year Manufacturer Warranty on foam integrity and cover quality.',
    deliveryInfo: 'Free dispatch within Lagos and Abuja. Nationwide freight delivery: 2–4 working days.',
    variants: [
      // 7×7
      { id: 'cc-7x7x12',  sizeLabel: '7×7 ft',   dimensions: '7ft × 7ft (84" × 84")',   thickness: '12 inches', price: 310_000, image: '/images/products/green-earth/comfort-cloud-7x7x12.jpg' },
      { id: 'cc-7x7x10',  sizeLabel: '7×7 ft',   dimensions: '7ft × 7ft (84" × 84")',   thickness: '10 inches', price: 300_000, image: '/images/products/green-earth/comfort-cloud-7x7x10.jpg' },
      { id: 'cc-7x7x8',   sizeLabel: '7×7 ft',   dimensions: '7ft × 7ft (84" × 84")',   thickness: '8 inches',  price: 290_000, image: '/images/products/green-earth/comfort-cloud-7x7x8.jpg' },
      // 6×7
      { id: 'cc-6x7x20',  sizeLabel: '6×7 ft',   dimensions: '6ft × 7ft (72" × 84")',   thickness: '20 inches', price: 325_000, image: '/images/products/green-earth/comfort-cloud-6x7x20.jpg' },
      { id: 'cc-6x7x18',  sizeLabel: '6×7 ft',   dimensions: '6ft × 7ft (72" × 84")',   thickness: '18 inches', price: 315_000, image: '/images/products/green-earth/comfort-cloud-6x7x18.jpg' },
      { id: 'cc-6x7x16',  sizeLabel: '6×7 ft',   dimensions: '6ft × 7ft (72" × 84")',   thickness: '16 inches', price: 305_000, image: '/images/products/green-earth/comfort-cloud-6x7x16.jpg' },
      { id: 'cc-6x7x14',  sizeLabel: '6×7 ft',   dimensions: '6ft × 7ft (72" × 84")',   thickness: '14 inches', price: 295_000, image: '/images/products/green-earth/comfort-cloud-6x7x14.jpg' },
      { id: 'cc-6x7x12',  sizeLabel: '6×7 ft',   dimensions: '6ft × 7ft (72" × 84")',   thickness: '12 inches', price: 235_000, image: '/images/products/green-earth/comfort-cloud-6x7x12.jpg' },
      { id: 'cc-6x7x10',  sizeLabel: '6×7 ft',   dimensions: '6ft × 7ft (72" × 84")',   thickness: '10 inches', price: 220_000, image: '/images/products/green-earth/comfort-cloud-6x7x10.jpg' },
      { id: 'cc-6x7x8',   sizeLabel: '6×7 ft',   dimensions: '6ft × 7ft (72" × 84")',   thickness: '8 inches',  price: 255_000, image: '/images/products/green-earth/comfort-cloud-6x7x8.jpg' },
      // 6×6
      { id: 'cc-6x6x20',  sizeLabel: '6×6 ft',   dimensions: '6ft × 6ft (72" × 72")',   thickness: '20 inches', price: 270_000, image: '/images/products/green-earth/comfort-cloud-6x6x20.jpg' },
      { id: 'cc-6x6x18',  sizeLabel: '6×6 ft',   dimensions: '6ft × 6ft (72" × 72")',   thickness: '18 inches', price: 255_000, image: '/images/products/green-earth/comfort-cloud-6x6x18.jpg' },
      { id: 'cc-6x6x16',  sizeLabel: '6×6 ft',   dimensions: '6ft × 6ft (72" × 72")',   thickness: '16 inches', price: 235_000, image: '/images/products/green-earth/comfort-cloud-6x6x16.jpg' },
      { id: 'cc-6x6x14',  sizeLabel: '6×6 ft',   dimensions: '6ft × 6ft (72" × 72")',   thickness: '14 inches', price: 200_000, image: '/images/products/green-earth/comfort-cloud-6x6x14.jpg' },
      { id: 'cc-6x6x12',  sizeLabel: '6×6 ft',   dimensions: '6ft × 6ft (72" × 72")',   thickness: '12 inches', price: 185_000, image: '/images/products/green-earth/comfort-cloud-6x6x12.jpg' },
      { id: 'cc-6x6x10',  sizeLabel: '6×6 ft',   dimensions: '6ft × 6ft (72" × 72")',   thickness: '10 inches', price: 175_000, image: '/images/products/green-earth/comfort-cloud-6x6x10.jpg' },
      { id: 'cc-6x6x8',   sizeLabel: '6×6 ft',   dimensions: '6ft × 6ft (72" × 72")',   thickness: '8 inches',  price: 165_000, image: '/images/products/green-earth/comfort-cloud-6x6x8.jpg' },
      // 5×6
      { id: 'cc-5x6x14',  sizeLabel: '5×6 ft',   dimensions: '5ft × 6ft (60" × 72")',   thickness: '14 inches', price: 200_000, image: '/images/products/green-earth/comfort-cloud-5x6x14.jpg' },
      { id: 'cc-5x6x12',  sizeLabel: '5×6 ft',   dimensions: '5ft × 6ft (60" × 72")',   thickness: '12 inches', price: 185_000, image: '/images/products/green-earth/comfort-cloud-5x6x12.jpg' },
      { id: 'cc-5x6x10',  sizeLabel: '5×6 ft',   dimensions: '5ft × 6ft (60" × 72")',   thickness: '10 inches', price: 175_000, image: '/images/products/green-earth/comfort-cloud-5x6x10.jpg' },
      { id: 'cc-5x6x8',   sizeLabel: '5×6 ft',   dimensions: '5ft × 6ft (60" × 72")',   thickness: '8 inches',  price: 165_000, image: '/images/products/green-earth/comfort-cloud-5x6x8.jpg' },
      // 4.5×6
      { id: 'cc-4hx6x20', sizeLabel: '4.5×6 ft', dimensions: '4.5ft × 6ft (54" × 72")', thickness: '20 inches', price: 210_000, image: '/images/products/green-earth/comfort-cloud-4.5x6x20.jpg' },
      { id: 'cc-4hx6x18', sizeLabel: '4.5×6 ft', dimensions: '4.5ft × 6ft (54" × 72")', thickness: '18 inches', price: 195_000, image: '/images/products/green-earth/comfort-cloud-4.5x6x18.jpg' },
      { id: 'cc-4hx6x16', sizeLabel: '4.5×6 ft', dimensions: '4.5ft × 6ft (54" × 72")', thickness: '16 inches', price: 175_000, image: '/images/products/green-earth/comfort-cloud-4.5x6x16.jpg' },
      { id: 'cc-4hx6x14', sizeLabel: '4.5×6 ft', dimensions: '4.5ft × 6ft (54" × 72")', thickness: '14 inches', price: 155_000, image: '/images/products/green-earth/comfort-cloud-4.5x6x14.jpg' },
      { id: 'cc-4hx6x12', sizeLabel: '4.5×6 ft', dimensions: '4.5ft × 6ft (54" × 72")', thickness: '12 inches', price: 145_000, image: '/images/products/green-earth/comfort-cloud-4.5x6x12.jpg' },
      { id: 'cc-4hx6x10', sizeLabel: '4.5×6 ft', dimensions: '4.5ft × 6ft (54" × 72")', thickness: '10 inches', price: 135_000, image: '/images/products/green-earth/comfort-cloud-4.5x6x10.jpg' },
      { id: 'cc-4hx6x8',  sizeLabel: '4.5×6 ft', dimensions: '4.5ft × 6ft (54" × 72")', thickness: '8 inches',  price: 120_000, image: '/images/products/green-earth/comfort-cloud-4.5x6x8.jpg' },
      // 4×6
      { id: 'cc-4x6x16',  sizeLabel: '4×6 ft',   dimensions: '4ft × 6ft (48" × 72")',   thickness: '16 inches', price: 155_000, image: '/images/products/green-earth/comfort-cloud-4x6x16.jpg' },
      { id: 'cc-4x6x14',  sizeLabel: '4×6 ft',   dimensions: '4ft × 6ft (48" × 72")',   thickness: '14 inches', price: 145_000, image: '/images/products/green-earth/comfort-cloud-4x6x14.jpg' },
      { id: 'cc-4x6x12',  sizeLabel: '4×6 ft',   dimensions: '4ft × 6ft (48" × 72")',   thickness: '12 inches', price: 110_000, image: '/images/products/green-earth/comfort-cloud-4x6x12.jpg' },
      { id: 'cc-4x6x10',  sizeLabel: '4×6 ft',   dimensions: '4ft × 6ft (48" × 72")',   thickness: '10 inches', price: 95_000,  image: '/images/products/green-earth/comfort-cloud-4x6x10.jpg' },
      { id: 'cc-4x6x8',   sizeLabel: '4×6 ft',   dimensions: '4ft × 6ft (48" × 72")',   thickness: '8 inches',  price: 85_000,  image: '/images/products/green-earth/comfort-cloud-4x6x8.jpg' },
      // 3.5×6
      { id: 'cc-3hx6x12', sizeLabel: '3.5×6 ft', dimensions: '3.5ft × 6ft (42" × 72")', thickness: '12 inches', price: 90_000,  image: '/images/products/green-earth/comfort-cloud-3.5x6x12.jpg' },
      { id: 'cc-3hx6x8',  sizeLabel: '3.5×6 ft', dimensions: '3.5ft × 6ft (42" × 72")', thickness: '8 inches',  price: 75_000,  image: '/images/products/green-earth/comfort-cloud-3.5x6x8.jpg' },
      { id: 'cc-3hx6x6',  sizeLabel: '3.5×6 ft', dimensions: '3.5ft × 6ft (42" × 72")', thickness: '6 inches',  price: 65_000,  image: '/images/products/green-earth/comfort-cloud-3.5x6x6.jpg' },
      // 3×6
      { id: 'cc-3x6x8',   sizeLabel: '3×6 ft',   dimensions: '3ft × 6ft (36" × 72")',   thickness: '8 inches',  price: 65_000,  image: '/images/products/green-earth/comfort-cloud-3x6x8.jpg' },
      { id: 'cc-3x6x6',   sizeLabel: '3×6 ft',   dimensions: '3ft × 6ft (36" × 72")',   thickness: '6 inches',  price: 55_000,  image: '/images/products/green-earth/comfort-cloud-3x6x6.jpg' },
      // 2.5×6
      { id: 'cc-2hx6x8',  sizeLabel: '2.5×6 ft', dimensions: '2.5ft × 6ft (30" × 72")', thickness: '8 inches',  price: 40_000,  image: '/images/products/green-earth/comfort-cloud-2.5x6x8.jpg' },
      { id: 'cc-2hx6x6',  sizeLabel: '2.5×6 ft', dimensions: '2.5ft × 6ft (30" × 72")', thickness: '6 inches',  price: 37_000,  image: '/images/products/green-earth/comfort-cloud-2.5x6x6.jpg' },
      { id: 'cc-2hx6x4',  sizeLabel: '2.5×6 ft', dimensions: '2.5ft × 6ft (30" × 72")', thickness: '4 inches',  price: 22_000,  image: '/images/products/green-earth/comfort-cloud-2.5x6x4.jpg' },
    ],
  },

  // ── Green Earth Soft Fibre Pillow ────────────────────────────────────────────
  {
    id: 'ge-soft-fibre-pillow',
    slug: 'green-earth-pillow',
    name: 'Green Earth Soft Fibre Pillow',
    category: 'pillows',
    brand: 'Green Earth',
    subType: 'Fibre',
    description:
      'The Green Earth Soft Fibre Pillow delivers plush cloud-like comfort with eco-friendly, hypoallergenic fibre fill. Machine washable and resistant to clumping, it maintains its loft night after night — perfect for every sleeping position.',
    tagline: 'Eco-comfort for every Nigerian bedroom.',
    images: ['/product-silk-pillow.jpg', '/category-pillows.jpg'],
    featured: false,
    firmnessScore: 3,
    firmnessLabel: 'Soft & Plush',
    rating: 4.7,
    reviewCount: 214,
    specifications: {
      'Brand & Line': 'Green Earth — Soft Fibre Pillow',
      'Fill Type': 'Eco-Friendly Soft Fibre',
      'Cover': 'Cotton-Poly Blend, Machine Washable',
      'Allergen Treatment': 'Hypoallergenic fill',
      'Size': 'Standard (20" × 30")',
    },
    warrantyInfo: '1-Year manufacturing warranty.',
    deliveryInfo: 'Ships same day for Lagos orders. 2–3 days nationwide.',
    variants: [
      {
        id: 'ge-pillow-std',
        sizeLabel: 'Standard',
        dimensions: '20" × 30"',
        thickness: 'Standard',
        price: 5_000,
        image: '/images/products/green-earth/soft-fibre-pillow-standard.jpg',
      },
    ],
  },
]
