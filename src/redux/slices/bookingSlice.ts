import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Ticket, mockTickets } from '../../data/mockTickets';

interface CurrentBookingData {
  type: 'movie' | 'bus' | 'flight' | 'train' | 'event' | null;
  title: string;
  date: string;
  time: string;
  location: string;
  price: number;
  seats: string[];
  travelers: any[];
}

interface BookingState {
  bookings: Ticket[];
  currentBooking: CurrentBookingData | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: BookingState = {
  bookings: mockTickets,
  currentBooking: null,
  isLoading: false,
  error: null,
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    addBooking(state, action: PayloadAction<Ticket>) {
      state.bookings.unshift(action.payload);
    },
    cancelBooking(state, action: PayloadAction<string>) {
      const booking = state.bookings.find((b) => b.id === action.payload);
      if (booking) {
        booking.status = 'cancelled';
      }
    },
    startNewBooking(state, action: PayloadAction<CurrentBookingData>) {
      state.currentBooking = action.payload;
    },
    updateCurrentBooking(state, action: PayloadAction<Partial<CurrentBookingData>>) {
      if (state.currentBooking) {
        state.currentBooking = { ...state.currentBooking, ...action.payload };
      }
    },
    clearCurrentBooking(state) {
      state.currentBooking = null;
    },
  },
});

export const { addBooking, cancelBooking, startNewBooking, updateCurrentBooking, clearCurrentBooking } = bookingSlice.actions;
export default bookingSlice.reducer;
