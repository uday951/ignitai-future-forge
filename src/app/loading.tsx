/* Shown only while a page is genuinely loading; there is no artificial delay. */
export default function Loading() {
  return (
    <div className="flex min-h-[60svh] flex-col items-center justify-center bg-white" role="status" aria-live="polite">
      <span className="relative block h-3.5 w-3.5" aria-hidden="true">
        <span className="spark-ring" />
        <span className="spark-core" />
      </span>
      <p className="mt-5 text-sm font-semibold text-muted">Loading</p>
    </div>
  );
}
