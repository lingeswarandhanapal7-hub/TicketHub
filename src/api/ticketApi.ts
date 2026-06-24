import axiosInstance from './axiosConfig';
import { mockMovies, Movie } from '../data/mockMovies';
import { mockFlights, Flight } from '../data/mockFlights';
import { mockBuses } from '../data/mockBuses';
import { mockTrains } from '../data/mockTrains';
import { mockEvents } from '../data/mockEvents';
import { Ticket, mockTickets } from '../data/mockTickets';
import { User, mockUser } from '../data/mockUsers';

// Helper to simulate API delay
const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(() => resolve(), ms));

export const ticketApi = {
  // Authentication
  login: async (email: string, password?: string): Promise<{ user: User; token: string }> => {
    await delay(1000);
    // Return standard mock user or create user
    return {
      user: {
        ...mockUser,
        email,
      },
      token: 'mock-jwt-token-xyz123',
    };
  },

  register: async (name: string, email: string, phone: string): Promise<{ user: User; token: string }> => {
    await delay(1000);
    return {
      user: {
        id: Math.random().toString(36).substring(7),
        name,
        email,
        phone,
        avatar: 'https://via.placeholder.com/100?text=' + name.substring(0, 2).toUpperCase(),
      },
      token: 'mock-jwt-token-xyz123',
    };
  },

  // Movies
  getMovies: async (): Promise<Movie[]> => {
    await delay(800);
    return mockMovies;
  },

  // Flights
  getFlights: async (fromCity: string, toCity: string): Promise<Flight[]> => {
    await delay(800);
    return mockFlights;
  },

  // Buses
  getBuses: async (fromCity: string, toCity: string): Promise<any[]> => {
    await delay(800);
    return mockBuses;
  },

  // Trains
  getTrains: async (fromCity: string, toCity: string): Promise<any[]> => {
    await delay(800);
    return mockTrains;
  },

  // Events
  getEvents: async (): Promise<any[]> => {
    await delay(800);
    return mockEvents;
  },

  // Bookings
  createBooking: async (bookingData: Omit<Ticket, 'id' | 'bookingId' | 'qrCode' | 'confirmationNumber' | 'status'>): Promise<Ticket> => {
    await delay(1500);
    const randomId = Math.floor(Math.random() * 90000) + 10000;
    return {
      ...bookingData,
      id: Math.random().toString(36).substring(7),
      bookingId: 'BK' + randomId,
      status: 'upcoming',
      qrCode: 'QR' + randomId,
      confirmationNumber: 'TRX' + (randomId * 7),
    };
  },

  getBookings: async (): Promise<Ticket[]> => {
    await delay(1000);
    return mockTickets;
  },
};
