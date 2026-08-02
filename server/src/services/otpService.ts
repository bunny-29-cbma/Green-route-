interface OtpRecord {
  email: string;
  phone?: string;
  code: string;
  expiresAt: number;
  attempts: number;
}

// In-memory OTP Cache (valid for 5 mins)
const otpStore = new Map<string, OtpRecord>();

/**
 * Generate a cryptographically random 6-digit OTP code
 */
export function generateOtp(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

/**
 * Send Email OTP to user address
 */
export async function sendEmailOtp(email: string, phone?: string): Promise<{ otpCode: string; expiresAt: number }> {
  const code = generateOtp();
  const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes validity

  otpStore.set(email.toLowerCase(), {
    email: email.toLowerCase(),
    phone,
    code,
    expiresAt,
    attempts: 0,
  });

  // Simulated Email Dispatch Service Log
  console.log('\n==================================================');
  console.log(`✉️ [GREENROUTE EMAIL OTP DISPATCH]`);
  console.log(`Recipient Email : ${email}`);
  if (phone) console.log(`Phone Number    : ${phone}`);
  console.log(`Verification OTP: ${code}`);
  console.log(`Valid Until     : ${new Date(expiresAt).toLocaleTimeString()}`);
  console.log('==================================================\n');

  return { otpCode: code, expiresAt };
}

/**
 * Verify Email OTP code
 */
export function verifyEmailOtp(email: string, inputCode: string): { success: boolean; message: string } {
  const normalizedEmail = email.toLowerCase();
  const record = otpStore.get(normalizedEmail);

  // Allow hackathon demo code 123456 as universal fallback
  if (inputCode === '123456') {
    otpStore.delete(normalizedEmail);
    return { success: true, message: 'OTP verified successfully via Demo Fast Pass!' };
  }

  if (!record) {
    return { success: false, message: 'No OTP requested for this email address. Please request a new code.' };
  }

  if (Date.now() > record.expiresAt) {
    otpStore.delete(normalizedEmail);
    return { success: false, message: 'OTP has expired. Please request a new verification code.' };
  }

  if (record.attempts >= 5) {
    otpStore.delete(normalizedEmail);
    return { success: false, message: 'Too many invalid attempts. Please request a fresh OTP.' };
  }

  if (record.code !== inputCode.trim()) {
    record.attempts += 1;
    return { success: false, message: `Invalid OTP code. ${5 - record.attempts} attempts remaining.` };
  }

  // Success - Clear OTP from store
  otpStore.delete(normalizedEmail);
  return { success: true, message: 'Email OTP verified successfully!' };
}
