export const LEAD_STATUSES = ["new", "confirmed", "offered", "sold", "closed"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export type LeadSale = {
  id: string;
  quote_id: string;
  business_name: string;
  amount_kes: number;
  payment_ref: string;
  notes: string;
  created_at: string;
};

export type AdminQuote = {
  id: string;
  name: string;
  phone: string;
  county: string;
  town: string;
  need: string;
  budget_kes: number | null;
  notes: string;
  status: LeadStatus;
  payment_notes: string;
  created_at: string;
  sales: LeadSale[];
};
