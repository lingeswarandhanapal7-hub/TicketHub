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

// In-memory store of registered users (persists during app session)
interface RegisteredUser {
  user: User;
  password: string;
}

const registeredUsers: Map<string, RegisteredUser> = new Map();

export const ticketApi = {
  // Authentication
  login: async (email: string, password?: string): Promise<{ user: User; token: string }> => {
    await delay(1000);

    // Only allow registered users to log in
    const normalizedEmail = email.trim().toLowerCase();
    const registeredEntry = registeredUsers.get(normalizedEmail);

    if (!registeredEntry) {
      throw new Error('No account found with this email. Please register first.');
    }

    if (registeredEntry.password !== password) {
      throw new Error('Incorrect password. Please try again.');
    }

    return {
      user: registeredEntry.user,
      token: 'mock-jwt-token-' + Math.random().toString(36).substring(7),
    };
  },

  register: async (name: string, email: string, phone: string, password?: string): Promise<{ user: User; token: string }> => {
    await delay(1000);

    const normalizedEmail = email.trim().toLowerCase();

    // Check if email is already registered
    if (registeredUsers.has(normalizedEmail)) {
      throw new Error('An account with this email already exists. Please sign in.');
    }

    const newUser: User = {
      id: Math.random().toString(36).substring(7),
      name,
      email: normalizedEmail,
      phone,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=6366F1&color=fff&size=200`,
    };

    // Store the registered user with their password
    registeredUsers.set(normalizedEmail, {
      user: newUser,
      password: password || '',
    });

    return {
      user: newUser,
      token: 'mock-jwt-token-' + Math.random().toString(36).substring(7),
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
