import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: '*' }));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    status: 'online',
    service: 'GreenRoute Sustainable Mobility Backend',
    timestamp: new Date().toISOString(),
    engine: 'AI Smart Route Matching & Email OTP Service',
  });
});

app.listen(PORT, () => {
  console.log(`\n🚀 [GREENROUTE BACKEND SERVER ONLINE] Listening on http://localhost:${PORT}`);
  console.log(`👉 REST API Health Check: http://localhost:${PORT}/api/health`);
  console.log(`✉️ Email OTP Endpoint  : http://localhost:${PORT}/api/auth/send-otp\n`);
});
