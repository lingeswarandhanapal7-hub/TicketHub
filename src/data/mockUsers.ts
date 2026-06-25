export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string | number;
  phone: string;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'upi' | 'wallet';
  name: string;
  lastFour?: string;
  expiryDate?: string;
  isDefault: boolean;
}

export interface Traveler {
  id: string;
  name: string;
  age: number;
  gender: 'M' | 'F' | 'Other';
  email: string;
  phone: string;
}

export const mockUser: User = {
  id: '1',
  name: 'Rahul Kumar',
  email: 'rahul@example.com',
  avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200&auto=format&fit=crop',
  phone: '+91 98765 43210',
};

export const mockPaymentMethods: PaymentMethod[] = [
  {
    id: '1',
    type: 'card',
    name: 'Visa Card',
    lastFour: '4242',
    expiryDate: '12/25',
    isDefault: true,
  },
  {
    id: '2',
    type: 'upi',
    name: 'rahul@upi',
    isDefault: false,
  },
  {
    id: '3',
    type: 'wallet',
    name: 'TicketHub Wallet',
    isDefault: false,
  },
];

export const mockTravelers: Traveler[] = [
  {
    id: '1',
    name: 'Rahul Kumar',
    age: 28,
    gender: 'M',
    email: 'rahul@example.com',
    phone: '+91 98765 43210',
  },
  {
    id: '2',
    name: 'Priya Kumar',
    age: 26,
    gender: 'F',
    email: 'priya@example.com',
    phone: '+91 87654 32109',
  },
];
