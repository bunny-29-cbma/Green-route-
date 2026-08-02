import { Router } from 'express';
import { handleSendOtp, handleVerifyOtp } from '../controllers/authController.js';

const router = Router();

router.post('/send-otp', handleSendOtp);
router.post('/verify-otp', handleVerifyOtp);

export default router;
