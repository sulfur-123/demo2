const CHAT_URL = process.env.NEXT_PUBLIC_CHAT_URL ?? "http://127.0.0.1:7860";
const isExternal =
  CHAT_URL.startsWith("http://") || CHAT_URL.startsWith("https://");

export default function ChatAddon() {
  return (
    <a
      href={CHAT_URL}
      {...(isExternal
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full border border-cyan-500/40 bg-gradient-to-r from-cyan-600 to-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-900/40 transition-transform hover:scale-105 hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0f1a]"
      aria-label="Open AI chat about Gadam Munisricharan in a new tab"
    >
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        />
      </svg>
      AI Chat
    </a>
  );
}
