import { Request, Response } from 'express';
import { sendEmailOtp, verifyEmailOtp } from '../services/otpService.js';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'greenroute-secret-key-2026';

/**
 * Controller to send Email OTP
 */
export async function handleSendOtp(req: Request, res: Response): Promise<void> {
  try {
    const { email, phone, role } = req.body;

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      res.status(400).json({ success: false, message: 'Valid email address is required for OTP verification.' });
      return;
    }

    const { otpCode, expiresAt } = await sendEmailOtp(email, phone);

    res.status(200).json({
      success: true,
      message: `Security OTP sent to email: ${email}`,
      email,
      expiresAt: new Date(expiresAt).toISOString(),
      // Include demo OTP in response header for instant hackathon testing capability
      demoCode: otpCode,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Failed to dispatch Email OTP.' });
  }
}

/**
 * Controller to verify Email OTP
 */
export async function handleVerifyOtp(req: Request, res: Response): Promise<void> {
  try {
    const { email, otpCode, role, extraDetails } = req.body;

    if (!email || !otpCode) {
      res.status(400).json({ success: false, message: 'Email address and OTP code are required.' });
      return;
    }

    const result = verifyEmailOtp(email, otpCode);

    if (!result.success) {
      res.status(400).json({ success: false, message: result.message });
      return;
    }

    // Generate JWT token for verified user session
    const userPayload = {
      id: `user-${Date.now()}`,
      email: email.toLowerCase(),
      role: role || 'passenger',
      isOtpVerified: true,
      ...extraDetails,
    };

    const token = jwt.sign(userPayload, JWT_SECRET, { expiresIn: '7d' });

    res.status(200).json({
      success: true,
      message: 'Email OTP verified successfully!',
      token,
      user: userPayload,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'OTP verification failed.' });
  }
}
