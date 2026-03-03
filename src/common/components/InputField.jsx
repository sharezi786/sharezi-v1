/**
 * InputField.jsx — Reusable controlled input. Tailwind.
 */
export default function InputField({
  id, label, type = "text", value, onChange,
  placeholder, error, icon, rightElement,
  disabled = false, inputMode,
}) {
  return (
    <div className="mb-4">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-[#2D3748] mb-1.5">
          {label}
        </label>
      )}

      <div className={`
        flex items-center gap-2 px-3 h-11 rounded-xl border bg-white transition-colors
        ${error
          ? "border-[#E53E3E] ring-1 ring-[#E53E3E]/20"
          : "border-[#E2E8F0] focus-within:border-[#F07B3A] focus-within:ring-1 focus-within:ring-[#F07B3A]/20"
        }
        ${disabled ? "opacity-50 cursor-not-allowed bg-[#F4F6F8]" : ""}
      `}>
        {icon && (
          <span className="text-[#8A95A3] flex-shrink-0" aria-hidden="true">
            {icon}
          </span>
        )}
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          inputMode={inputMode}
          autoComplete={type === "password" ? "current-password" : "on"}
          aria-describedby={error ? `${id}-error` : undefined}
          aria-invalid={!!error}
          className="flex-1 bg-transparent text-sm text-[#2D3748] placeholder:text-[#8A95A3] outline-none min-w-0"
        />
        {rightElement && (
          <span className="flex-shrink-0 text-[#8A95A3]">{rightElement}</span>
        )}
      </div>

      {error && (
        <span id={`${id}-error`} role="alert"
          className="block mt-1.5 text-xs text-[#E53E3E]">
          {error}
        </span>
      )}
    </div>
  );
}
