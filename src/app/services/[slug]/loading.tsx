
export default function ServiceLoading() {
  return (
    <div className="min-h-screen bg-[#f4f8fc]">
      <main className="mx-auto max-w-7xl px-4 pt-36" role="status">
        <span className="sr-only">Loading service details…</span>
        <div aria-hidden="true" className="service-intro motion-safe:animate-pulse">
          <div className="space-y-5">
            <div className="h-4 w-32 rounded-full bg-sky-100" />
            <div className="h-14 w-4/5 rounded-xl bg-slate-200" />
            <div className="h-6 rounded-full bg-slate-100" />
            <div className="h-12 w-44 rounded-full bg-sky-200" />
          </div>
          <div className="mx-auto size-44 rounded-full bg-sky-100" />
        </div>
      </main>
    </div>
  );
}
