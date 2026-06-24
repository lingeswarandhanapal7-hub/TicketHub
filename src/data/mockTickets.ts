export interface Ticket {
  id: string;
  title: string;
  type: 'movie' | 'bus' | 'flight' | 'train' | 'event';
  date: string;
  time: string;
  location: string;
  bookingId: string;
  status: 'completed' | 'upcoming' | 'cancelled';
  price: number;
  qrCode: string;
  confirmationNumber: string;
}

export const mockTickets: Ticket[] = [
  {
    id: '1',
    title: 'Dune: Part Two',
    type: 'movie',
    date: '2026-06-25',
    time: '19:30',
    location: 'PVR Cinemas, Mumbai',
    bookingId: 'BK001',
    status: 'upcoming',
    price: 450,
    qrCode: 'QR001',
    confirmationNumber: 'TRX123456',
  },
  {
    id: '2',
    title: 'Mumbai to Delhi',
    type: 'bus',
    date: '2026-06-28',
    time: '22:00',
    location: 'ABC Travels',
    bookingId: 'BK002',
    status: 'upcoming',
    price: 850,
    qrCode: 'QR002',
    confirmationNumber: 'TRX123457',
  },
  {
    id: '3',
    title: 'AI-401 to New York',
    type: 'flight',
    date: '2026-07-02',
    time: '10:30',
    location: 'Air India',
    bookingId: 'BK003',
    status: 'upcoming',
    price: 12500,
    qrCode: 'QR003',
    confirmationNumber: 'TRX123458',
  },
  {
    id: '4',
    title: '12345 - Rajdhani Express',
    type: 'train',
    date: '2026-06-20',
    time: '18:45',
    location: 'Indian Railways',
    bookingId: 'BK004',
    status: 'completed',
    price: 2250,
    qrCode: 'QR004',
    confirmationNumber: 'TRX123459',
  },
  {
    id: '5',
    title: 'Concert: The Weeknd',
    type: 'event',
    date: '2026-07-15',
    time: '20:00',
    location: 'Amphitheatre, Delhi',
    bookingId: 'BK005',
    status: 'upcoming',
    price: 5000,
    qrCode: 'QR005',
    confirmationNumber: 'TRX123460',
  },
];
