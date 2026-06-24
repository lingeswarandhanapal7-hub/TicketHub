export interface Flight {
  id: string;
  airline: string;
  flightNumber: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  stops: number;
  price: number;
  cabin: 'economy' | 'premium' | 'business';
  availableSeats: number;
}

export const mockFlights: Flight[] = [
  {
    id: '1',
    airline: 'Air India',
    flightNumber: 'AI-401',
    departureTime: '10:30',
    arrivalTime: '13:00',
    duration: '2h 30m',
    stops: 0,
    price: 4500,
    cabin: 'economy',
    availableSeats: 120,
  },
  {
    id: '2',
    airline: 'IndiGo',
    flightNumber: 'IG-602',
    departureTime: '14:45',
    arrivalTime: '17:15',
    duration: '2h 30m',
    stops: 0,
    price: 5200,
    cabin: 'economy',
    availableSeats: 45,
  },
  {
    id: '3',
    airline: 'SpiceJet',
    flightNumber: 'SG-208',
    departureTime: '07:00',
    arrivalTime: '09:45',
    duration: '2h 45m',
    stops: 1,
    price: 3800,
    cabin: 'economy',
    availableSeats: 60,
  },
  {
    id: '4',
    airline: 'Air India',
    flightNumber: 'AI-501',
    departureTime: '18:00',
    arrivalTime: '20:30',
    duration: '2h 30m',
    stops: 0,
    price: 6500,
    cabin: 'premium',
    availableSeats: 25,
  },
  {
    id: '5',
    airline: 'Vistara',
    flightNumber: 'UK-103',
    departureTime: '11:30',
    arrivalTime: '14:00',
    duration: '2h 30m',
    stops: 0,
    price: 7200,
    cabin: 'business',
    availableSeats: 8,
  },
];
