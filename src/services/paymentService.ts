// Simulated payment charging service
export const paymentService = {
  processCardPayment: async (
    cardNumber: string,
    cardholderName: string,
    expiryDate: string,
    cvv: string,
    amount: number
  ): Promise<{ success: boolean; transactionId: string; error?: string }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Basic simulation validation
        if (cardNumber.replace(/\s/g, '').length !== 16) {
          resolve({
            success: false,
            transactionId: '',
            error: 'Invalid card number length.',
          });
        } else {
          resolve({
            success: true,
            transactionId: 'TXN' + Math.floor(Math.random() * 9000000) + 1000000,
          });
        }
      }, 1500);
    });
  },

  processUpiPayment: async (
    upiId: string,
    amount: number
  ): Promise<{ success: boolean; transactionId: string; error?: string }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (!upiId.includes('@')) {
          resolve({
            success: false,
            transactionId: '',
            error: 'Invalid UPI ID format.',
          });
        } else {
          resolve({
            success: true,
            transactionId: 'TXN' + Math.floor(Math.random() * 9000000) + 1000000,
          });
        }
      }, 1500);
    });
  },

  processWalletPayment: async (
    walletId: string,
    amount: number,
    balance: number
  ): Promise<{ success: boolean; transactionId: string; error?: string }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (balance < amount) {
          resolve({
            success: false,
            transactionId: '',
            error: 'Insufficient wallet balance.',
          });
        } else {
          resolve({
            success: true,
            transactionId: 'TXN' + Math.floor(Math.random() * 9000000) + 1000000,
          });
        }
      }, 1000);
    });
  },
};
