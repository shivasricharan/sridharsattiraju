export function Field({ id, label, error, hint, children }: { id: string; label: string; error?: string; hint?: string; children: (aria: { id: string; name: string; "aria-invalid": boolean; "aria-describedby"?: string }) => React.ReactNode }) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="font-semibold">{label}</label>
      {hint && <p id={`${id}-hint`} className="text-base text-muted">{hint}</p>}
      {children({ id, name: id, "aria-invalid": !!error, "aria-describedby": describedBy })}
      {error && <p id={`${id}-error`} className="mt-1 text-base font-semibold text-[#a11212]">{error}</p>}
    </div>
  );
}

/** Hidden from people and assistive technology; bots tend to fill it. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px]">
      <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );
}
