export type ListingStatus = 'available' | 'under-offer' | 'sold' | 'new';

export interface Listing {
  id: string;
  title: string;
  address: string;
  city: string;
  country: string;
  price: number;
  beds: number;
  baths: number;
  area: number; // sqft
  plot?: number; // sqft
  yearBuilt: number;
  type: 'villa' | 'penthouse' | 'estate' | 'apartment' | 'chateau' | 'mansion';
  status: ListingStatus;
  featured: boolean;
  images: string[];
  description: string;
  amenities: string[];
  agentId: string;
  coordinates: { x: number; y: number }; // position on stylized map, 0-100
  views: number;
  postedAt: string;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  photo: string;
  dealsClosed: number;
  specialty: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  listingId: string | null;
  message: string;
  status: 'new' | 'contacted' | 'viewing' | 'offer' | 'closed';
  createdAt: string;
}

export interface ActivityItem {
  id: string;
  text: string;
  time: string;
  kind: 'listing' | 'lead' | 'sale' | 'system';
}
