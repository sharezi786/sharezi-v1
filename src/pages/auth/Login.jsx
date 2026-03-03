import { useState, useEffect, useRef } from "react";
import { useAuth } from "../../AuthContext";
import { useNavigate } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import { sendOtp, verifyOtp,loginWithEmail } from "../../authService";
import LoginForm from "./LoginForm";

const STEPS = {
  PHONE_ENTRY: "phone-entry",
  OTP:         "otp",
  EMAIL:       "email",
};

const ROLE_ROUTES = {
  student: "/student-home",
  driver:  "/driver-home",
  admin:   "/admin",
};

const OTP_COOLDOWN = 30;

export default function LoginPage() {
  const navigate  = useNavigate();
  const { login } = useAuth();

  const [step,           setStep]           = useState(STEPS.PHONE_ENTRY);
  const [sentToPhone,    setSentToPhone]    = useState("");
  const [loading,        setLoading]        = useState(false);
  const [serverError,    setServerError]    = useState(null);
  const [resendCooldown, setResendCooldown] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => () => clearInterval(timerRef.current), []);

  function startResendTimer() {
    setResendCooldown(OTP_COOLDOWN);
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setResendCooldown((prev) => {
        if (prev <= 1) { clearInterval(timerRef.current); return 0; }
        return prev - 1;
      });
    }, 1000);
  }

  function navigateByRole(role) {
    navigate(ROLE_ROUTES[role] || "/student-home", { replace: true });
  }

  async function handlePhoneSubmit({ fullPhone }) {
    setServerError(null);
    setLoading(true);
    try {
      await sendOtp(fullPhone);
      setSentToPhone(fullPhone);
      setStep(STEPS.OTP);
      startResendTimer();
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleOtpSubmit({ otp }) {
    setServerError(null);
    setLoading(true);
    try {
      const data = await verifyOtp(sentToPhone, otp);
      login(data);
      navigateByRole(data.role);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleEmailSubmit({ email, password }) {
    setServerError(null);
    setLoading(true);
    try {
      const data = await loginWithEmail(email, password);
      login(data);
      navigateByRole(data.role);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    setServerError(null);
    setLoading(true);
    try {
      await sendOtp(sentToPhone);
      startResendTimer();
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleSwitchMethod(method) {
    setServerError(null);
    setStep(method === "phone" ? STEPS.PHONE_ENTRY : STEPS.EMAIL);
  }

  return (
    <AuthLayout>
      <LoginForm
        step={step}
        loading={loading}
        serverError={serverError}
        sentToPhone={sentToPhone}
        resendCooldown={resendCooldown}
        onPhoneSubmit={handlePhoneSubmit}
        onOtpSubmit={handleOtpSubmit}
        onEmailSubmit={handleEmailSubmit}
        onResend={handleResend}
        onSwitchMethod={handleSwitchMethod}
      />
    </AuthLayout>
  );
}
