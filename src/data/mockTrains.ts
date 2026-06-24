export interface Train {
  id: string;
  trainName: string;
  trainNumber: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  classes: TrainClass[];
}

export interface TrainClass {
  type: string;
  quota: string;
  availableSeats: number;
  price: number;
}

export const mockTrains: Train[] = [
  {
    id: '1',
    trainName: 'Rajdhani Express',
    trainNumber: '12345',
    departureTime: '18:45',
    arrivalTime: '07:30',
    duration: '12h 45m',
    classes: [
      { type: 'AC First', quota: 'General', availableSeats: 5, price: 8500 },
      { type: 'AC 2 Tier', quota: 'General', availableSeats: 15, price: 5500 },
      { type: 'AC 3 Tier', quota: 'General', availableSeats: 28, price: 3200 },
      { type: 'Sleeper', quota: 'General', availableSeats: 40, price: 1850 },
    ],
  },
  {
    id: '2',
    trainName: 'Shatabdi Express',
    trainNumber: '2015',
    departureTime: '06:00',
    arrivalTime: '11:30',
    duration: '5h 30m',
    classes: [
      { type: 'First Class', quota: 'General', availableSeats: 8, price: 3200 },
      { type: 'Chair Car', quota: 'General', availableSeats: 35, price: 1500 },
    ],
  },
  {
    id: '3',
    trainName: 'Local Train',
    trainNumber: '5089',
    departureTime: '08:15',
    arrivalTime: '10:45',
    duration: '2h 30m',
    classes: [
      { type: 'First Class', quota: 'General', availableSeats: 20, price: 450 },
      { type: 'Second Class', quota: 'General', availableSeats: 50, price: 250 },
    ],
  },
];

export interface Berth {
  id: string;
  number: string;
  type: 'lower' | 'upper' | 'middle' | 'side';
  available: boolean;
  price: number;
}

export const mockBerths: Berth[] = Array.from({ length: 72 }, (_, i) => {
  const types: Array<'lower' | 'upper' | 'middle' | 'side'> = [
    'lower',
    'middle',
    'upper',
    'side',
  ];
  const berthType = types[i % 4];

  return {
    id: `berth_${i}`,
    number: String(i + 1),
    type: berthType,
    available: Math.random() > 0.4,
    price: berthType === 'lower' ? 3200 : berthType === 'side' ? 2800 : 2500,
  };
});
