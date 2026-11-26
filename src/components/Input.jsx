/**
 * Reusable text input with an optional label and error message, shared by
 * the search box and the create/rename playlist forms.
 */
export default function Input({
  label,
  error,
  className = "",
  id,
  ...props
}) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && (
        <label htmlFor={inputId} className="text-xs font-medium text-zinc-400">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`w-full rounded-lg bg-zinc-800 border px-3 py-2 text-sm text-zinc-100
          placeholder:text-zinc-500 outline-none transition-colors
          focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400
          ${error ? "border-red-500" : "border-zinc-700"} ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}
