import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Movie, ShowTime, mockMovies } from '../../data/mockMovies';

interface MovieState {
  movies: Movie[];
  selectedMovie: Movie | null;
  selectedShowtime: ShowTime | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: MovieState = {
  movies: mockMovies,
  selectedMovie: null,
  selectedShowtime: null,
  isLoading: false,
  error: null,
};

const movieSlice = createSlice({
  name: 'movie',
  initialState,
  reducers: {
    setMovies(state, action: PayloadAction<Movie[]>) {
      state.movies = action.payload;
    },
    setSelectedMovie(state, action: PayloadAction<Movie | null>) {
      state.selectedMovie = action.payload;
    },
    setSelectedShowtime(state, action: PayloadAction<ShowTime | null>) {
      state.selectedShowtime = action.payload;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
  },
});

export const { setMovies, setSelectedMovie, setSelectedShowtime, setLoading, setError } = movieSlice.actions;
export default movieSlice.reducer;
