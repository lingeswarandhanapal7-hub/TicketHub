export interface Notification {
  id: string;
  type: 'booking' | 'reminder' | 'offer' | 'system';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  icon?: string;
}

export const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'booking',
    title: 'Booking Confirmed',
    message: 'Your movie ticket for Dune: Part Two has been confirmed. Booking ID: BK001',
    timestamp: '2026-06-22 10:30',
    read: false,
    icon: 'movie',
  },
  {
    id: '2',
    type: 'reminder',
    title: 'Reminder: Your Movie Starts Soon',
    message: 'Your movie Dune: Part Two starts in 2 hours at PVR Cinemas, Mumbai',
    timestamp: '2026-06-21 17:30',
    read: false,
    icon: 'bell',
  },
  {
    id: '3',
    type: 'offer',
    title: 'Special Offer: 30% Off',
    message: 'Get 30% discount on your next bus booking. Use code: SAVE30',
    timestamp: '2026-06-21 09:15',
    read: true,
    icon: 'star',
  },
  {
    id: '4',
    type: 'booking',
    title: 'Flight Booking Confirmed',
    message: 'Your flight AI-401 to New York has been confirmed. Booking ID: BK003',
    timestamp: '2026-06-20 14:00',
    read: true,
    icon: 'flight',
  },
  {
    id: '5',
    type: 'reminder',
    title: 'Your Train Booking Confirmation',
    message: 'Your train ticket for Rajdhani Express has been downloaded. Keep it safe.',
    timestamp: '2026-06-19 12:45',
    read: true,
    icon: 'train',
  },
  {
    id: '6',
    type: 'offer',
    title: 'Exclusive Deal for You',
    message: 'Hotel booking available on major travel packages with TicketHub Premium',
    timestamp: '2026-06-18 08:00',
    read: true,
    icon: '🏨',
  },
];
