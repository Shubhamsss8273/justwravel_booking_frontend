export interface Booking {
  id: number;
  uuid: string;
  email: string;
  first_name: string;
  last_name?: string;
  guest_count: number;
  booking_start: Date;
  booking_end: Date;
  created_at: Date;
}
