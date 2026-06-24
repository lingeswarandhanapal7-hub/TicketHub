import { Alert } from 'react-native';

export const notificationService = {
  showLocalAlert: (title: string, message: string) => {
    Alert.alert(title, message, [{ text: 'OK' }]);
  },

  scheduleBookingReminder: (title: string, time: string) => {
    console.log(`Scheduled reminder for booking "${title}" at ${time}`);
    // Simulated notification scheduling
  },
};
