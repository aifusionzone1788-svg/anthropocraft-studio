export type PageType = 'home' | 'gallery' | 'rates' | 'contact';

export type GalleryCategory = 
  | 'ALL'
  | 'VTUBER MODELS'
  | 'CHARACTER ART'
  | 'PORTRAITS'
  | 'FULL-BODY ART'
  | 'REFERENCE SHEETS'
  | 'MASCOT DESIGN'
  | 'CUSTOM ARTWORK';

export interface ArtworkMediaItem {
  id: string;
  label: string;
  type: 'image' | 'video';
  url: string;
  fallbackUrl?: string;
  posterUrl?: string;
  caption?: string;
}

export interface Artwork {
  id: string;
  title: string;
  category: GalleryCategory;
  imageUrl: string; // Base64 dataURL or uploaded URL
  videoUrl?: string; // Optional video URL (.mp4 or stream) for Live2D animations/rig showcases
  posterUrl?: string; // Optional video poster thumbnail
  mediaItems?: ArtworkMediaItem[]; // Grouped character folder assets (images & videos)
  year?: string;
  medium?: string;
  description?: string;
  aspectRatio?: 'square' | 'portrait' | 'tall' | 'wide';
  createdAt: number;
  isUserUploaded?: boolean;
}

export interface RateTier {
  id: string;
  title: string;
  price: string; // e.g. "$200 To $1000" or "$300 To $1000+"
  subtitle?: string;
  description: string;
  turnaround?: string;
  deliverables: string[];
  imageUrl?: string; // Optional real artwork sample uploaded by artist
  additionalImages?: string[]; // Optional secondary sample artworks
  featured?: boolean;
}

export interface Milestone {
  number: string;
  title: string;
  description: string;
}

export interface StudioConfig {
  brandName: string;
  brandSub: string;
  tagline: string;
  welcomeHeading: string;
  welcomeIntro: string;
  aboutHeading: string;
  aboutBody: string;
  aboutPillars: {
    title: string;
    description: string;
  }[];
  commissionStatus: 'OPEN' | 'LIMITED SLOTS' | 'WAITLIST ONLY' | 'CLOSED';
  slotsAvailable: number;
  socials: {
    discord: string;
    twitter: string;
    artstation: string;
    email: string;
  };
}

export interface ContactFormData {
  clientName: string;
  contactHandle: string; // Discord, email or twitter
  contactMethod: 'Discord' | 'Email' | 'Twitter/X' | 'Other';
  commissionType: string;
  characterInfo: string;
  budgetRange: string;
  deadline?: string;
  commercialUse: boolean;
  notes?: string;
}
