import { LayoutGrid, Printer, Laptop, Monitor, Camera, Speaker } from 'lucide-react';

export const BUSINESS = {
  name: 'Mahakali Infotech',
  shortName: 'Mahakali Infotech',
  tagline: 'Your trusted IT & electronics partner in Balasinor',
  description:
    'Mahakali Infotech sells and services printers, laptops, gaming PCs, CCTV cameras and trolley speakers in Balasinor, Gujarat — genuine products from all major brands, plus CCTV installation service.',
  phones: ['9909805313', '9925783015'],
  emails: ['Patelsv4413@gmail.com', 'mahakaliinfotech01@gmail.com'],
  address: {
    line1: 'Opp KMG Hospital, Vaishnavi Society',
    city: 'Balasinor',
    state: 'Gujarat',
    pincode: '388255',
    country: 'India',
    full: 'Mahakali Infotech, Opp KMG Hospital, Vaishnavi Society, Balasinor, Gujarat 388255',
  },
  mapsUrl: 'https://maps.app.goo.gl/x4LxsaSefNx7tef76',
  mapsEmbedSrc:
    'https://www.google.com/maps?q=Mahakali+Infotech,+Opp+KMG+Hospital,+Vaishnavi+Society,+Balasinor,+Gujarat+388255&output=embed',
  geo: {
    lat: 22.9594778,
    lng: 73.3389635,
  },
};

export const CATEGORIES = [
  {
    slug: 'all-it-products',
    name: 'All IT Products',
    shortName: 'All Products',
    description: 'General IT products and accessories for home and office.',
    icon: LayoutGrid,
    displayOrder: 1,
  },
  {
    slug: 'printers',
    name: 'Printers',
    shortName: 'Printers',
    description: 'Printers from all major brands — inkjet, laser and multifunction.',
    icon: Printer,
    displayOrder: 2,
  },
  {
    slug: 'laptops',
    name: 'Laptops',
    shortName: 'Laptops',
    description: 'Laptops from all major brands for work, study and everyday use.',
    icon: Laptop,
    displayOrder: 3,
  },
  {
    slug: 'gaming-pcs',
    name: 'Gaming PCs',
    shortName: 'Gaming PCs',
    description: 'Custom-built new PCs and gaming PCs to your specification.',
    icon: Monitor,
    displayOrder: 4,
  },
  {
    slug: 'cctv-cameras',
    name: 'CCTV Cameras',
    shortName: 'CCTV Cameras',
    description: 'CCTV cameras from all major brands, with installation and fitting service.',
    icon: Camera,
    displayOrder: 5,
  },
  {
    slug: 'trolley-speakers',
    name: 'Trolley Speakers',
    shortName: 'Trolley Speakers',
    description: 'Trolley speakers for events, functions and everyday use.',
    icon: Speaker,
    displayOrder: 6,
  },
];

export function getCategoryBySlug(slug) {
  return CATEGORIES.find((c) => c.slug === slug) ?? null;
}
