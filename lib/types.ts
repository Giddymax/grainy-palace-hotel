export type Room = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price_cents: number;
  currency: string;
  capacity: number;
  size_sqm: number;
  bed: string;
  view: string;
  amenities: string[];
  image_url: string;
  gallery: string[];
  featured: boolean;
  available: boolean;
  sort_order: number;
};

export type Booking = {
  id: string;
  room_id: string | null;
  room_name: string;
  guest_name: string;
  guest_email: string;
  guest_phone: string;
  check_in: string;
  check_out: string;
  guests: number;
  nights: number;
  total_cents: number;
  message: string;
  status: "pending" | "confirmed" | "cancelled";
  created_at: string;
};

export type Inquiry = {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: "new" | "read" | "archived";
  created_at: string;
};
