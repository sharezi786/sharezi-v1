/**
 * LoginForm.jsx — Presentational. Tailwind. No API calls.
 */
import { useState } from "react";
import InputField from "../../common/components/InputField";
import PrimaryButton from "../../common/components/PrimaryButton";

const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
);
const LockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);
const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>
  </svg>
);
const EyeIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>
  </svg>
);
const EyeOffIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
    <line x1="1" y1="1" x2="23" y2="23"/>
  </svg>
);

function validatePhone(v) {
  if (!v) return "Phone number is required";
  if (!/^\d{7,15}$/.test(v.replace(/\s/g, ""))) return "Enter a valid phone number";
  return null;
}
function validateOtp(v) {
  if (!v || v.length !== 6 || !/^\d{6}$/.test(v)) return "Enter the 6-digit code";
  return null;
}
function validateEmail(v) {
  if (!v) return "Email is required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Enter a valid email";
  return null;
}
function validatePassword(v) {
  if (!v) return "Password is required";
  if (v.length < 8) return "Min. 8 characters";
  return null;
}

// ── Shared link/button style ──────────────────────────────
const linkCls = "text-[#F07B3A] font-semibold hover:underline cursor-pointer bg-none border-none p-0 text-sm";

// ── Sub-form: Phone entry ─────────────────────────────────
function PhoneEntryForm({ onSubmit, loading, serverError }) {
  const [form, setForm] = useState({ countryCode: "+91", phone: "" });
  const [errors, setErrors] = useState({});

  function handleSubmit(e) {
    e.preventDefault();
    const err = validatePhone(form.phone);
    if (err) { setErrors({ phone: err }); return; }
    onSubmit({ fullPhone: `${form.countryCode}${form.phone}` });
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2 className="font-display font-bold text-xl text-[#2D3748] mb-1">Enter your number</h2>
      <p className="text-sm text-[#8A95A3] mb-5">We'll send a code to verify your identity</p>

      {serverError && (
        <div className="mb-4 px-3 py-2.5 rounded-lg bg-[#E53E3E]/8 border border-[#E53E3E]/20 text-[#E53E3E] text-sm">{serverError}</div>
      )}

      <div className="mb-4">
        <label className="block text-sm font-medium text-[#2D3748] mb-1.5">Phone Number</label>
        <div className="flex gap-2">
          <select
            value={form.countryCode}
            onChange={e => setForm(p => ({ ...p, countryCode: e.target.value }))}
            className="h-11 px-3 rounded-xl border border-[#E2E8F0] bg-white text-sm text-[#2D3748] outline-none focus:border-[#F07B3A]"
          >
            {["+91 IN", "+1 US", "+44 UK", "+971 AE"].map(c => (
              <option key={c} value={c.split(" ")[0]}>{c}</option>
            ))}
          </select>
          <div className="flex-1">
            <InputField
              id="phone" type="tel"
              value={form.phone}
              onChange={e => { setForm(p => ({ ...p, phone: e.target.value })); setErrors({}); }}
              placeholder="9876543210"
              error={errors.phone}
              icon={<PhoneIcon />}
            />
          </div>
        </div>
      </div>

      <PrimaryButton type="submit" loading={loading}>Send OTP</PrimaryButton>
    </form>
  );
}

// ── Sub-form: OTP ─────────────────────────────────────────
function OtpForm({ phone, onSubmit, onResend, loading, serverError, resendCooldown }) {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    const err = validateOtp(otp);
    if (err) { setError(err); return; }
    onSubmit({ otp });
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2 className="font-display font-bold text-xl text-[#2D3748] mb-1">
        Enter the code
      </h2>
      <p className="text-sm text-[#8A95A3] mb-5">
        Sent to <strong className="text-[#F07B3A]">{phone}</strong>
      </p>

      {serverError && (
        <div className="mb-4 px-3 py-2.5 rounded-lg bg-[#E53E3E]/8 border border-[#E53E3E]/20 text-[#E53E3E] text-sm">
          {serverError}
        </div>
      )}

      <InputField
        id="otp"
        type="text"
        inputMode="numeric"
        label="6-Digit Code"
        value={otp}
        onChange={(e) => {
          setOtp(e.target.value.replace(/\D/g, "").slice(0, 6));
          setError(null);
        }}
        placeholder="------"
        error={error}
      />

      <div className="flex justify-end mb-4 -mt-2">
        {resendCooldown > 0 ? (
          <span className="text-xs text-[#8A95A3]">
            Resend in 0:{String(resendCooldown).padStart(2, "0")}
          </span>
        ) : (
          <button type="button" className={linkCls} onClick={onResend}>
            Resend OTP
          </button>
        )}
      </div>

      <PrimaryButton type="submit" loading={loading} disabled={otp.length < 6}>
        Verify &amp; Continue
      </PrimaryButton>
    </form>
  );
}

// ── Sub-form: Email ───────────────────────────────────────
function EmailForm({ onSubmit, onSwitchToPhone, loading, serverError }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPwd, setShowPwd] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const errs = { email: validateEmail(form.email), password: validatePassword(form.password) };
    if (Object.values(errs).some(Boolean)) { setErrors(errs); return; }
    onSubmit(form);
  }

  const change = (field) => (e) => {
    setForm((p) => ({ ...p, [field]: e.target.value }));
    setErrors((p) => ({ ...p, [field]: null }));
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2 className="font-display font-bold text-xl text-[#2D3748] mb-1">
        Sign in with Email
      </h2>
      <p className="text-sm text-[#8A95A3] mb-5">
        Enter your university email and password
      </p>

      {serverError && (
        <div className="mb-4 px-3 py-2.5 rounded-lg bg-[#E53E3E]/8 border border-[#E53E3E]/20 text-[#E53E3E] text-sm">
          {serverError}
        </div>
      )}

      <InputField
        id="email"
        label="Email"
        type="email"
        value={form.email}
        onChange={change("email")}
        placeholder="you@university.edu"
        error={errors.email}
        icon={<MailIcon />}
      />
      <InputField
        id="password"
        label="Password"
        type={showPwd ? "text" : "password"}
        value={form.password}
        onChange={change("password")}
        placeholder="Min. 8 characters"
        error={errors.password}
        icon={<LockIcon />}
        rightElement={
          <button
            type="button"
            onClick={() => setShowPwd((v) => !v)}
            aria-label={showPwd ? "Hide" : "Show"}
          >
            {showPwd ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        }
      />

      <PrimaryButton type="submit" loading={loading}>
        Sign In
      </PrimaryButton>

      <p className="text-center text-sm text-[#8A95A3] mt-4">
        Use phone instead?{" "}
        <button type="button" className={linkCls} onClick={onSwitchToPhone}>
          Sign in with OTP
        </button>
      </p>
    </form>
  );
}

// ── Main export ───────────────────────────────────────────
export default function LoginForm({
  step, loading, serverError, sentToPhone,
  resendCooldown, onPhoneSubmit, onOtpSubmit,
  onEmailSubmit, onResend, onSwitchMethod,
}) {
  return (
    <div>
      {(step === "phone-entry" || step === "email") && (
        <div className="flex gap-1 bg-[#F4F6F8] rounded-xl p-1 mb-6">
          {["phone-entry", "email"].map((s, i) => (
            <button
              key={s}
              type="button"
              onClick={() => onSwitchMethod(i === 0 ? "phone" : "email")}
              className={`flex-1 h-8 rounded-lg text-sm font-semibold transition-all ${step === s ? "bg-white text-[#2D3748] shadow-sm" : "text-[#8A95A3] hover:text-[#2D3748]"}`}
            >
              {i === 0 ? "Phone" : "Email"}
            </button>
          ))}
        </div>
      )}

      {step === "phone-entry" && (
        <PhoneEntryForm
          onSubmit={onPhoneSubmit}
          loading={loading}
          serverError={serverError}
        />
      )}
      {step === "otp" && (
        <OtpForm
          phone={sentToPhone}
          onSubmit={onOtpSubmit}
          onResend={onResend}
          loading={loading}
          serverError={serverError}
          resendCooldown={resendCooldown}
        />
      )}
      {step === "email" && (
        <EmailForm
          onSubmit={onEmailSubmit}
          onSwitchToPhone={() => onSwitchMethod("phone")}
          loading={loading}
          serverError={serverError}
        />
      )}
    </div>
  );
}
