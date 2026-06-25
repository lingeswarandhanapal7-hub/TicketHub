export interface Event {
  id: string;
  title: string;
  category: 'Concerts' | 'Sports' | 'Comedy' | 'Theatre' | 'Workshops';
  date: string;
  time: string;
  venue: string;
  description: string;
  performers: string[];
  image: string;
  ticketTiers: TicketTier[];
}

export interface TicketTier {
  id: string;
  name: string;
  price: number;
  totalQuantity: number;
  availableQuantity: number;
  description: string;
}

export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'The Weeknd Live',
    category: 'Concerts',
    date: '2026-07-15',
    time: '20:00',
    venue: 'Amphitheatre, Delhi',
    description: 'The Weeknd returns with his greatest hits and new tracks.',
    performers: ['The Weeknd'],
    image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=400&auto=format&fit=crop',
    ticketTiers: [
      {
        id: 'tier1',
        name: 'General Admission',
        price: 5000,
        totalQuantity: 1000,
        availableQuantity: 450,
        description: 'Standing area',
      },
      {
        id: 'tier2',
        name: 'Premium Seating',
        price: 8000,
        totalQuantity: 500,
        availableQuantity: 120,
        description: 'Reserved premium seats',
      },
      {
        id: 'tier3',
        name: 'VIP',
        price: 15000,
        totalQuantity: 100,
        availableQuantity: 8,
        description: 'VIP lounge access',
      },
    ],
  },
  {
    id: '2',
    title: 'India vs Australia Cricket',
    category: 'Sports',
    date: '2026-06-30',
    time: '19:30',
    venue: 'Arun Jaitley Stadium, Delhi',
    description: 'International ODI match - India vs Australia',
    performers: ['Team India', 'Team Australia'],
    image: 'https://images.unsplash.com/photo-1531415080290-bc9b859809fe?q=80&w=400&auto=format&fit=crop',
    ticketTiers: [
      {
        id: 'tier1',
        name: 'Pavilion',
        price: 3000,
        totalQuantity: 2000,
        availableQuantity: 800,
        description: 'Covered seating',
      },
      {
        id: 'tier2',
        name: 'Premium',
        price: 6000,
        totalQuantity: 1000,
        availableQuantity: 200,
        description: 'Premium seats',
      },
    ],
  },
  {
    id: '3',
    title: 'Stand Up Comedy Night',
    category: 'Comedy',
    date: '2026-07-20',
    time: '20:00',
    venue: 'Funny Bones, Mumbai',
    description: 'Best of stand-up comedy with multiple performers',
    performers: ['Kapil Sharma', 'Vir Das', 'AIB'],
    image: 'https://images.unsplash.com/photo-1585699324551-f6c309eed262?q=80&w=400&auto=format&fit=crop',
    ticketTiers: [
      {
        id: 'tier1',
        name: 'Regular',
        price: 1500,
        totalQuantity: 300,
        availableQuantity: 100,
        description: 'Standard seating',
      },
      {
        id: 'tier2',
        name: 'Premium',
        price: 2500,
        totalQuantity: 150,
        availableQuantity: 40,
        description: 'Premium view',
      },
    ],
  },
  {
    id: '4',
    title: 'Hamlet - Shakespeare Theatre',
    category: 'Theatre',
    date: '2026-08-05',
    time: '19:00',
    venue: 'National Theatre, New Delhi',
    description: 'Classic Shakespeare production',
    performers: ['National Theatre Ensemble'],
    image: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?q=80&w=400&auto=format&fit=crop',
    ticketTiers: [
      {
        id: 'tier1',
        name: 'Circle',
        price: 800,
        totalQuantity: 200,
        availableQuantity: 50,
        description: 'Circle seating',
      },
      {
        id: 'tier2',
        name: 'Stall',
        price: 1200,
        totalQuantity: 150,
        availableQuantity: 20,
        description: 'Stall seating',
      },
    ],
  },
  {
    id: '5',
    title: 'Photography Workshop',
    category: 'Workshops',
    date: '2026-07-08',
    time: '10:00',
    venue: 'Creative Hub, Bangalore',
    description: 'Learn professional photography techniques',
    performers: ['Photography Expert'],
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=400&auto=format&fit=crop',
    ticketTiers: [
      {
        id: 'tier1',
        name: 'Workshop Pass',
        price: 2000,
        totalQuantity: 50,
        availableQuantity: 15,
        description: 'Full day workshop',
      },
    ],
  },
];
