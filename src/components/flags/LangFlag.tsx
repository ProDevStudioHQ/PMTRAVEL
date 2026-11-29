import type { PdfLang } from "@/types/cms";

/** Small 3:2 flag for a PDF language. SVG, because Windows shows emoji flags as two letters. */
export function LangFlag({
  lang,
  className = "h-4 w-6",
}: {
  lang: PdfLang;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 60 40"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`inline-block shrink-0 overflow-hidden rounded-[2px] ring-1 ring-black/10 ${className}`}
    >
      {lang === "FR" ? (
        <>
          <rect width="20" height="40" fill="#002654" />
          <rect x="20" width="20" height="40" fill="#fff" />
          <rect x="40" width="20" height="40" fill="#ED2939" />
        </>
      ) : lang === "ES" ? (
        <>
          <rect width="60" height="40" fill="#AA151B" />
          <rect y="10" width="60" height="20" fill="#F1BF00" />
        </>
      ) : lang === "PT" ? (
        <>
          <rect width="60" height="40" fill="#DA291C" />
          <rect width="24" height="40" fill="#046A38" />
          <circle cx="24" cy="20" r="8.5" fill="#FFE900" />
          <rect x="20" y="15" width="8" height="10" rx="1" fill="#DA291C" />
          <rect x="21.8" y="16.8" width="4.4" height="6.4" fill="#fff" />
        </>
      ) : (
        <>
          <rect width="60" height="40" fill="#012169" />
          <path d="M0,0 L60,40 M60,0 L0,40" stroke="#fff" strokeWidth="8" />
          <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" strokeWidth="3" />
          <path d="M30,0 V40 M0,20 H60" stroke="#fff" strokeWidth="12" />
          <path d="M30,0 V40 M0,20 H60" stroke="#C8102E" strokeWidth="7" />
        </>
      )}
    </svg>
  );
}
