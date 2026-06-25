export interface Bus {
  id: string;
  operatorName: string;
  busType: 'AC' | 'Sleeper' | 'Luxury';
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  availableSeats: number;
  rating: number;
  amenities: string[];
  image: string;
}

export const mockBuses: Bus[] = [
  {
    id: '1',
    operatorName: 'ABC Travels',
    busType: 'AC',
    departureTime: '22:00',
    arrivalTime: '08:30',
    duration: '10h 30m',
    price: 850,
    availableSeats: 15,
    rating: 4.5,
    amenities: ['WiFi', 'USB Charging', 'Snacks'],
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: '2',
    operatorName: 'Goldline Express',
    busType: 'Sleeper',
    departureTime: '21:30',
    arrivalTime: '07:45',
    duration: '10h 15m',
    price: 1200,
    availableSeats: 6,
    rating: 4.7,
    amenities: ['WiFi', 'USB Charging', 'Blanket', 'Pillow'],
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: '3',
    operatorName: 'Red Bus',
    busType: 'Luxury',
    departureTime: '20:00',
    arrivalTime: '06:30',
    duration: '10h 30m',
    price: 1500,
    availableSeats: 3,
    rating: 4.8,
    amenities: ['WiFi', 'Power Outlet', 'Meals', 'Personal Monitor'],
    image: 'https://images.unsplash.com/photo-1562620619-a1b9f712952d?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: '4',
    operatorName: 'Shrinath Tours',
    busType: 'AC',
    departureTime: '23:00',
    arrivalTime: '09:15',
    duration: '10h 15m',
    price: 750,
    availableSeats: 28,
    rating: 4.2,
    amenities: ['WiFi', 'Snacks'],
    image: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?q=80&w=400&auto=format&fit=crop',
  },
];

export interface BusSeat {
  id: string;
  number: string;
  row: number;
  column: number;
  gender?: 'M' | 'F';
  available: boolean;
  price: number;
}

// 2x2 or sleeper configuration for bus seats
export const mockBusSeats: BusSeat[] = Array.from({ length: 36 }, (_, i) => {
  const row = Math.floor(i / 4);
  const col = i % 4;
  const seatNumber = String.fromCharCode(65 + row) + (col + 1);
  
  return {
    id: `seat_${i}`,
    number: seatNumber,
    row,
    column: col,
    available: Math.random() > 0.3,
    price: 1200,
    gender: col < 2 ? 'F' : 'M',
  };
});
