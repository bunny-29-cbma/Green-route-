import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../store/AppContext';
import { ShieldCheck, Mail, RefreshCw, X, AlertCircle, CheckCircle2 } from 'lucide-react';

export const OtpModal: React.FC = () => {
  const { isOtpModalOpen, setIsOtpModalOpen, otpEmailTarget, demoOtpCode, verifyOtp } = useApp();
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [timer, setTimer] = useState<number>(60);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isOtpModalOpen && timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isOtpModalOpen, timer]);

  if (!isOtpModalOpen) return null;

  const handleDigitChange = (index: number, value: string) => {
    if (value.length > 1) value = value[value.length - 1];
    if (!/^\d*$/.test(value)) return;

    const newDigits = [...digits];
    newDigits[index] = value;
    setDigits(newDigits);
    setErrorMsg('');

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = digits.join('');
    if (code.length < 6) {
      setErrorMsg('Please enter all 6 digits of the Email OTP');
      return;
    }

    setIsVerifying(true);
    const success = await verifyOtp(code);
    setIsVerifying(false);

    if (!success) {
      setErrorMsg(`Invalid OTP. Enter the code sent to your email or demo code: ${demoOtpCode}`);
    }
  };

  const handleResend = () => {
    setTimer(60);
    setDigits(['', '', '', '', '', '']);
    setErrorMsg('');
    inputRefs.current[0]?.focus();
  };

  const handleFillDemoCode = () => {
    const arr = (demoOtpCode || '123456').split('');
    setDigits(arr);
    setErrorMsg('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in">
      <div className="relative w-full max-w-md bg-slate-900 border border-emerald-500/40 rounded-3xl p-6 shadow-2xl text-slate-100 space-y-5">
        <button
          onClick={() => setIsOtpModalOpen(false)}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center text-emerald-400">
            <Mail className="w-8 h-8 animate-pulse" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white">Email OTP Verification</h2>
          <p className="text-xs text-slate-400">
            Node.js Backend dispatched a 6-digit security code to: <br />
            <span className="font-semibold text-emerald-400 font-mono text-sm">{otpEmailTarget}</span>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex justify-center gap-2">
            {digits.map((digit, idx) => (
              <input
                key={idx}
                ref={(el) => (inputRefs.current[idx] = el)}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleDigitChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                className="w-11 h-13 text-center text-xl font-bold bg-slate-950 border border-slate-700 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20 rounded-xl text-white outline-none transition-all font-mono"
              />
            ))}
          </div>

          {errorMsg && (
            <div className="flex items-center justify-center gap-2 text-xs text-rose-400 bg-rose-950/40 border border-rose-800/50 p-2.5 rounded-lg">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Real Backend Generated OTP Display */}
          <div
            onClick={handleFillDemoCode}
            className="bg-emerald-950/40 border border-emerald-800/40 rounded-xl p-3 text-center text-xs text-emerald-300 cursor-pointer hover:bg-emerald-900/40 transition-all"
          >
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Backend Express Generated Email OTP:</span>
              <code className="px-2 py-0.5 bg-emerald-900 text-emerald-200 font-mono font-bold text-sm rounded">
                {demoOtpCode}
              </code>
            </div>
            <span className="text-[10px] text-slate-400 block mt-1">(Click here to auto-fill code)</span>
          </div>

          <button
            type="submit"
            disabled={isVerifying}
            className="w-full py-3.5 px-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold rounded-xl shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50 text-sm"
          >
            {isVerifying ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>Verifying via Express Backend...</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-5 h-5" />
                <span>Verify Email OTP & Login</span>
              </>
            )}
          </button>
        </form>

        <div className="flex items-center justify-between text-xs text-slate-400 border-t border-slate-800 pt-3">
          <span>Didn't receive email?</span>
          {timer > 0 ? (
            <span className="text-slate-500">Resend in {timer}s</span>
          ) : (
            <button
              onClick={handleResend}
              className="text-emerald-400 hover:underline flex items-center gap-1 font-medium"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Resend Email OTP
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
