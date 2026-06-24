export interface Movie {
  id: string;
  title: string;
  rating: number;
  posterUrl: string;
  synopsis: string;
  cast: string[];
  duration: number;
  genre: string[];
  language: string[];
  releaseDate: string;
}

export const mockMovies: Movie[] = [
  {
    id: '1',
    title: 'Dune: Part Two',
    rating: 8.5,
    posterUrl: 'https://via.placeholder.com/150x225?text=Dune+2',
    synopsis: 'Paul Atreides travels to the dangerous planet Arrakis to ensure the future of his family and people.',
    cast: ['Timothée Chalamet', 'Zendaya', 'Oscar Isaac'],
    duration: 166,
    genre: ['Sci-Fi', 'Action', 'Adventure'],
    language: ['English', 'Hindi'],
    releaseDate: '2024-02-23',
  },
  {
    id: '2',
    title: 'The Brutalist',
    rating: 8.2,
    posterUrl: 'https://via.placeholder.com/150x225?text=Brutalist',
    synopsis: 'A visionary architect struggles with his past while building monuments to the future.',
    cast: ['Adrien Brody', 'Guy Pearce'],
    duration: 215,
    genre: ['Drama'],
    language: ['English'],
    releaseDate: '2023-12-06',
  },
  {
    id: '3',
    title: 'Kalki 2898 AD',
    rating: 7.8,
    posterUrl: 'https://via.placeholder.com/150x225?text=Kalki+2898',
    synopsis: 'In a dystopian future, a rebel awakens to fight against injustice.',
    cast: ['Prabhas', 'Deepika Padukone', 'Amitabh Bachchan'],
    duration: 181,
    genre: ['Sci-Fi', 'Action'],
    language: ['Tamil', 'Telugu', 'Hindi'],
    releaseDate: '2024-06-27',
  },
  {
    id: '4',
    title: 'Inside Out 2',
    rating: 8.0,
    posterUrl: 'https://via.placeholder.com/150x225?text=Inside+Out+2',
    synopsis: 'Riley heads into adolescence, and her emotions are turned upside-down.',
    cast: ['Kelsey Impicciche', 'Amy Poehler'],
    duration: 96,
    genre: ['Animation', 'Comedy'],
    language: ['English'],
    releaseDate: '2024-06-14',
  },
  {
    id: '5',
    title: 'Deadpool & Wolverine',
    rating: 8.1,
    posterUrl: 'https://via.placeholder.com/150x225?text=Deadpool+Wolverine',
    synopsis: 'The Merc with a Mouth teams up with the mutant Logan in an epic adventure.',
    cast: ['Ryan Reynolds', 'Hugh Jackman'],
    duration: 128,
    genre: ['Action', 'Comedy'],
    language: ['English'],
    releaseDate: '2024-07-26',
  },
];

export interface ShowTime {
  id: string;
  time: string;
  theater: string;
  format: string;
  language: string;
  price: number;
  availableSeats: number;
}

export const mockShowTimes: ShowTime[] = [
  {
    id: 'st1',
    time: '10:30 AM',
    theater: 'PVR Cinemas, Mumbai',
    format: '2D',
    language: 'English',
    price: 350,
    availableSeats: 45,
  },
  {
    id: 'st2',
    time: '02:00 PM',
    theater: 'PVR Cinemas, Mumbai',
    format: '3D',
    language: 'English',
    price: 450,
    availableSeats: 22,
  },
  {
    id: 'st3',
    time: '06:30 PM',
    theater: 'PVR Cinemas, Mumbai',
    format: '4DX',
    language: 'Hindi',
    price: 550,
    availableSeats: 8,
  },
  {
    id: 'st4',
    time: '09:30 PM',
    theater: 'INOX, Bandra',
    format: '2D',
    language: 'English',
    price: 400,
    availableSeats: 60,
  },
];
