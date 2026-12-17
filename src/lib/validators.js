export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
export const isStrongPassword = (v) => v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v) && /[^A-Za-z0-9]/.test(v)

// ---- Mock backend rules (replace with real API calls later) ----
export const MOCK = {
  correctPassword: 'Password@1',   // existing-account login
  correctOtp: '482916',            // OTP screen
  takenUsernames: ['admin', 'creators', 'aanya'],
  isExistingEmail: (email) => !email.toLowerCase().startsWith('new'), // "new..." emails = new account
}
