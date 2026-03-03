/**
 * PrimaryButton.jsx — Reusable primary button. Tailwind.
 */
export default function PrimaryButton({
  children, onClick, loading = false,
  disabled = false, type = "button",
  fullWidth = true, variant = "orange",
}) {
  const base = "flex items-center justify-center gap-2 h-11 px-6 rounded-xl font-bold text-sm text-white transition-all font-display tracking-wide disabled:opacity-60 disabled:cursor-not-allowed";
  const variants = {
    orange: "bg-gradient-to-r from-[#F5A54A] to-[#F07B3A] hover:opacity-90 shadow-[0_4px_14px_rgba(240,123,58,0.32)]",
    teal:   "bg-gradient-to-r from-[#3DBDA8] to-[#2A9E8C] hover:opacity-90 shadow-[0_4px_14px_rgba(61,189,168,0.28)]",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading}
      className={`${base} ${variants[variant]} ${fullWidth ? "w-full" : ""}`}
    >
      {loading ? (
        <span
          aria-label="Loading"
          className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin"
        />
      ) : children}
    </button>
  );
}
