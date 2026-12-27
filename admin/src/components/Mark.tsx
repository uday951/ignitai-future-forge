/** The Ignivance "I." mark: ink tile, white bar, ember dot. */
export function Mark({ className = "h-8 w-8", flat = false }: { className?: string; flat?: boolean }) {
  return (
    <svg viewBox="0 0 512 512" className={className} aria-hidden="true">
      {!flat && <rect width="512" height="512" rx="110" fill="#10204A" />}
      <rect x="200" y="125" width="48" height="258" fill={flat ? "#10204A" : "#FFFFFF"} />
      <circle cx="313" cy="355" r="43" fill="#F2541B" />
    </svg>
  );
}
