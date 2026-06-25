export const APP_NAME = 'TicketHub';

export const CATEGORIES = [
  { id: 'movie', label: 'Movies', icon: 'movie', route: 'MovieList' },
  { id: 'bus', label: 'Buses', icon: 'bus', route: 'BusSearch' },
  { id: 'flight', label: 'Flights', icon: 'flight', route: 'FlightSearch' },
  { id: 'train', label: 'Trains', icon: 'train', route: 'TrainSearch' },
  { id: 'events', label: 'Events', icon: 'event', route: 'EventsList' },
];

export const CITIES = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune'];

export const STORAGE_KEYS = {
  USER_TOKEN: '@tickethub_user_token',
  USER_DATA: '@tickethub_user_data',
};
