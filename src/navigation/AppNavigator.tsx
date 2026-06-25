import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer, DefaultTheme as NavDefaultTheme, DarkTheme as NavDarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import { useTheme } from '../hooks/useTheme';
import { lightColorsIndex, darkColorsIndex } from '../theme';

import { AuthNavigator } from './AuthNavigator';
import { BottomTabNavigator } from './BottomTabNavigator';

// Screen Imports
import { MoviesListScreen } from '../screens/movie/MovieListScreen';
import { MovieDetailScreen } from '../screens/movie/MovieDetailsScreen';
import { MovieSeatsScreen } from '../screens/movie/SeatSelectionScreen';
import { ReviewScreen } from '../screens/movie/ReviewScreen';
import { PaymentScreen } from '../screens/movie/PaymentScreen';
import { ConfirmationScreen } from '../screens/movie/ConfirmationScreen';

import { BusSearchScreen } from '../screens/bus/BusSearchScreen';
import { BusResultsScreen } from '../screens/bus/BusResultsScreen';
import { BusSeatsScreen } from '../screens/bus/BusBookingScreen';

import { FlightSearchScreen } from '../screens/flight/FlightSearchScreen';
import { FlightResultsScreen } from '../screens/flight/FlightResultsScreen';
import { PassengerDetailsScreen } from '../screens/flight/FlightBookingScreen';

import { TrainSearchScreen } from '../screens/train/TrainSearchScreen';
import { TrainResultsScreen } from '../screens/train/TrainResultsScreen';
import { TrainClassSelectionScreen } from '../screens/train/TrainBookingScreen';

import { EventsListScreen } from '../screens/events/EventsScreen';
import { EventDetailScreen } from '../screens/events/EventBookingScreen';

import { BookingDetailScreen } from '../screens/BookingDetailScreen';

export type AppStackParamList = {
  AuthStack: undefined;
  MainTabs: undefined;
  
  // Movie Flow
  MovieList: undefined;
  MoviesList: undefined;
  MovieDetail: { movieId: string };
  MovieSeats: { showTimeId?: string };
  Review: { seats?: any[]; flight?: any; bus?: any; train?: any; amount?: number };
  Payment: { amount: number };
  Confirmation: { amount: number; transactionId: string };

  // Bus Flow
  BusSearch: undefined;
  BusResults: { fromCity: string; toCity: string; date: string };
  BusSeats: { busId: string };

  // Flight Flow
  FlightSearch: undefined;
  FlightResults: { fromCity: string; toCity: string; date: string; cabinClass: string; passengers: number };
  PassengerDetails: { flightId: string };

  // Train Flow
  TrainSearch: undefined;
  TrainResults: { fromCity: string; toCity: string; date: string };
  TrainClassSelection: { trainId: string };

  // Events Flow
  EventsList: undefined;
  EventBooking: { eventId: string };

  // Common details
  BookingDetail: { ticketId: string };
};

const Stack = createNativeStackNavigator<AppStackParamList>();

const CustomDefaultTheme = {
  ...NavDefaultTheme,
  colors: {
    ...NavDefaultTheme.colors,
    primary: lightColorsIndex.accent,
    background: lightColorsIndex.background,
    card: lightColorsIndex.card,
    text: lightColorsIndex.textPrimary,
    border: lightColorsIndex.border,
    notification: '#EC4899',
  },
};

const CustomDarkTheme = {
  ...NavDarkTheme,
  colors: {
    ...NavDarkTheme.colors,
    primary: darkColorsIndex.accent,
    background: darkColorsIndex.background,
    card: darkColorsIndex.card,
    text: darkColorsIndex.textPrimary,
    border: darkColorsIndex.border,
    notification: '#EC4899',
  },
};

export const AppNavigator = () => {
  const isLoggedIn = useSelector((state: RootState) => state.auth.isLoggedIn);
  const { isDark, colors } = useTheme();

  return (
    <NavigationContainer theme={isDark ? CustomDarkTheme : CustomDefaultTheme}>
      <StatusBar 
        barStyle={isDark ? 'light-content' : 'dark-content'} 
        backgroundColor={colors.background}
      />
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'none' }}>
        {!isLoggedIn ? (
          <Stack.Screen name="AuthStack" component={AuthNavigator} />
        ) : (
          <>
            <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
            
            {/* Movie Flow */}
            <Stack.Screen name="MovieList" component={MoviesListScreen} />
            <Stack.Screen name="MoviesList" component={MoviesListScreen} />
            <Stack.Screen name="MovieDetail" component={MovieDetailScreen} />
            <Stack.Screen name="MovieSeats" component={MovieSeatsScreen} />
            <Stack.Screen name="Review" component={ReviewScreen} />
            <Stack.Screen name="Payment" component={PaymentScreen} />
            <Stack.Screen name="Confirmation" component={ConfirmationScreen} />

            {/* Bus Flow */}
            <Stack.Screen name="BusSearch" component={BusSearchScreen} />
            <Stack.Screen name="BusResults" component={BusResultsScreen} />
            <Stack.Screen name="BusSeats" component={BusSeatsScreen} />

            {/* Flight Flow */}
            <Stack.Screen name="FlightSearch" component={FlightSearchScreen} />
            <Stack.Screen name="FlightResults" component={FlightResultsScreen} />
            <Stack.Screen name="PassengerDetails" component={PassengerDetailsScreen} />

            {/* Train Flow */}
            <Stack.Screen name="TrainSearch" component={TrainSearchScreen} />
            <Stack.Screen name="TrainResults" component={TrainResultsScreen} />
            <Stack.Screen name="TrainClassSelection" component={TrainClassSelectionScreen} />

            {/* Events Flow */}
            <Stack.Screen name="EventsList" component={EventsListScreen} />
            <Stack.Screen name="EventBooking" component={EventDetailScreen} />

            {/* Details */}
            <Stack.Screen name="BookingDetail" component={BookingDetailScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
export default AppNavigator;
