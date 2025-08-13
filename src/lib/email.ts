// Simulated email service for demo purposes
export const sendPasswordResetEmail = async (email: string, resetToken: string): Promise<boolean> => {
  try {
    // In a real app, this would call your backend API to send emails
    console.log(`Password reset email would be sent to: ${email}`);
    console.log(`Reset token: ${resetToken}`);
    console.log(`Reset URL: ${window.location.origin}/reset-password?token=${resetToken}`);
    
    // Simulate email sending delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return true;
  } catch (error) {
    console.error('Email send failed:', error);
    return false;
  }
};