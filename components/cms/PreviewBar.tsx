export default function PreviewBar() {
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[300] flex items-center gap-4 bg-bark text-off-white text-sm px-5 py-3 shadow-xl border border-white/15">
      <span>Preview, including unpublished changes</span>
      {/* A plain link: this must reach the server, not the client router */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/api/dashboard/preview?exit=1" className="underline underline-offset-4 whitespace-nowrap">Exit preview</a>
    </div>
  );
}
