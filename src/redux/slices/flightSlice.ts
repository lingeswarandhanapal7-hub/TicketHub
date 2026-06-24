import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Flight, mockFlights } from '../../data/mockFlights';

interface FlightSearchParams {
  fromCity: string;
  toCity: string;
  date: string;
  cabinClass: 'economy' | 'premium' | 'business';
  passengers: number;
}

interface FlightState {
  flights: Flight[];
  searchParams: FlightSearchParams | null;
  selectedFlight: Flight | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: FlightState = {
  flights: mockFlights,
  searchParams: null,
  selectedFlight: null,
  isLoading: false,
  error: null,
};

const flightSlice = createSlice({
  name: 'flight',
  initialState,
  reducers: {
    setFlights(state, action: PayloadAction<Flight[]>) {
      state.flights = action.payload;
    },
    setSearchParams(state, action: PayloadAction<FlightSearchParams>) {
      state.searchParams = action.payload;
    },
    setSelectedFlight(state, action: PayloadAction<Flight | null>) {
      state.selectedFlight = action.payload;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
  },
});

export const { setFlights, setSearchParams, setSelectedFlight, setLoading, setError } = flightSlice.actions;
export default flightSlice.reducer;
