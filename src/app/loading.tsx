// Route-change spinner. No visible "Loading..." text: when a page streams, this
// fallback is part of its first HTML, and crawlers read that text as page copy.
export default function Loading() {
  return (
    <div className="min-h-screen bg-[#F8F5F1] flex items-center justify-center">
      <div
        role="status"
        aria-label="Loading"
        className="w-8 h-8 rounded-full border border-[#D8CFC4] border-t-[#8D9A83] animate-spin"
      />
    </div>
  );
}
