export type Provider = {
  id: string;
  slug: string;
  name: string;
  aliases: string[];
  county: string;
  town: string;
  address: string;
  countiesServed: string[];
  phone: string | null;
  whatsapp: string | null;
  website: string;
  epraVerified: boolean;
  epraClasses: string[];
  epraNumbers: string[];
  services: string[];
  specialties: string[];
  summary: string;
  featured: boolean;
  source: string;
};

export type QuoteRequest = {
  id: string;
  name: string;
  phone: string;
  county: string;
  town: string;
  need: string;
  budgetKes: number | null;
  notes: string;
  createdAt: string;
};

export type ListingRequest = {
  id: string;
  businessName: string;
  county: string;
  town: string;
  services: string[];
  epraClass: string;
  epraNumber: string;
  phone: string;
  website: string;
  notes: string;
  status: string;
  createdAt: string;
};
