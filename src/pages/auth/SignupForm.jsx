/**
 * SignupForm.jsx — Presentational. Tailwind. No API calls.
 */
import { useState } from "react";
import InputField from "../../common/components/InputField";
import PrimaryButton from "../../common/components/PrimaryButton";

const UserIcon    = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 1 0-16 0"/></svg>;
const MailIcon    = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>;
const LockIcon    = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>;
const CollegeIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>;
const IdIcon      = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><circle cx="8" cy="12" r="2"/><path d="M14 9h4M14 12h4M14 15h2"/></svg>;
const EyeIcon     = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>;
const EyeOffIcon  = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>;

function PasswordStrength({ password }) {
  if (!password) return null;
  const score = [password.length >= 8, /[A-Z]/.test(password), /[0-9]/.test(password), /[^A-Za-z0-9]/.test(password)].filter(Boolean).length;
  const colors = ["", "bg-[#E53E3E]", "bg-[#F07B3A]", "bg-[#F5A54A]", "bg-[#3DBDA8]"];
  const labels = ["", "Weak", "Fair", "Good", "Strong"];
  const textColors = ["", "text-[#E53E3E]", "text-[#F07B3A]", "text-[#F5A54A]", "text-[#3DBDA8]"];
  return (
    <div className="flex items-center gap-2 mt-1.5 mb-1">
      <div className="flex gap-1 flex-1">
        {[1,2,3,4].map(i => (
          <div key={i} className={`h-1 flex-1 rounded-full transition-colors ${i <= score ? colors[score] : "bg-[#E2E8F0]"}`} />
        ))}
      </div>
      {score > 0 && <span className={`text-xs font-semibold ${textColors[score]}`}>{labels[score]}</span>}
    </div>
  );
}

function validate(form) {
  return {
    name:            !form.name?.trim() ? "Full name is required" : null,
    universityEmail: !form.universityEmail?.trim() ? "University email is required" : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.universityEmail) ? "Enter a valid email" : null,
    password:        !form.password ? "Password is required" : form.password.length < 8 ? "Min. 8 characters" : null,
    college:         !form.college?.trim() ? "College name is required" : null,
    studentIdNumber: !form.studentIdNumber?.trim() ? "Student ID is required" : null,
  };
}

export default function SignupForm({ loading, serverError, onSubmit }) {
  const [form, setForm] = useState({ name: "", universityEmail: "", password: "", college: "", studentIdNumber: "" });
  const [errors, setErrors] = useState({});
  const [showPwd, setShowPwd] = useState(false);

  const change = field => e => { setForm(p => ({ ...p, [field]: e.target.value })); setErrors(p => ({ ...p, [field]: null })); };

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.values(errs).some(Boolean)) { setErrors(errs); return; }
    onSubmit({ ...form, universityEmail: form.universityEmail.trim().toLowerCase(), studentIdNumber: form.studentIdNumber.trim().toUpperCase() });
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2 className="font-display font-bold text-xl text-[#2D3748] mb-1">Create your account</h2>
      <p className="text-sm text-[#8A95A3] mb-5">Student-only · Verified · Free to join</p>

      {serverError && (
        <div className="mb-4 px-3 py-2.5 rounded-lg bg-[#E53E3E]/8 border border-[#E53E3E]/20 text-[#E53E3E] text-sm">{serverError}</div>
      )}

      <InputField id="name" label="Full Name" value={form.name} onChange={change("name")} placeholder="Arjun Sharma" error={errors.name} icon={<UserIcon />} />
      <InputField id="universityEmail" label="University Email" type="email" value={form.universityEmail} onChange={change("universityEmail")} placeholder="arjun@university.edu" error={errors.universityEmail} icon={<MailIcon />} />

      <div>
        <InputField id="password" label="Password" type={showPwd ? "text" : "password"} value={form.password} onChange={change("password")} placeholder="Min. 8 characters" error={errors.password} icon={<LockIcon />}
          rightElement={<button type="button" onClick={() => setShowPwd(v => !v)}>{showPwd ? <EyeOffIcon /> : <EyeIcon />}</button>}
        />
        <PasswordStrength password={form.password} />
      </div>

      {/* Divider */}
      <div className="flex items-center gap-3 my-5">
        <div className="flex-1 h-px bg-[#E2E8F0]" />
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#8A95A3]">Student details</span>
        <div className="flex-1 h-px bg-[#E2E8F0]" />
      </div>

      <InputField id="college" label="College / University" value={form.college} onChange={change("college")} placeholder="e.g. Delhi University, IIT Bombay" error={errors.college} icon={<CollegeIcon />} />
      <InputField id="studentIdNumber" label="Student ID Number" value={form.studentIdNumber} onChange={change("studentIdNumber")} placeholder="e.g. 2021CS1234" error={errors.studentIdNumber} icon={<IdIcon />} />

      <p className="text-xs text-[#8A95A3] -mt-2 mb-4">You'll upload your student ID photo in the next step.</p>

      <PrimaryButton type="submit" loading={loading}>Create Account</PrimaryButton>

      <p className="text-center text-xs text-[#8A95A3] mt-4">
        By signing up you agree to our{" "}
        <a href="#" className="text-[#F07B3A] hover:underline">Terms</a> &amp;{" "}
        <a href="#" className="text-[#F07B3A] hover:underline">Privacy Policy</a>.
      </p>
    </form>
  );
}
