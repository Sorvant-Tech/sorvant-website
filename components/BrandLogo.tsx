import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  variant?: "light" | "dark";
  brandName?: string;
}

export function BrandLogo({
  variant = "light",
  brandName = siteConfig.brandName,
}: BrandLogoProps) {
  const isDark = variant === "dark";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`inline-flex h-8 w-8 items-center justify-center rounded-md border ${
          isDark
            ? "border-white/15 bg-white/10 text-white"
            : "border-border bg-ink text-ink-foreground"
        }`}
        aria-hidden="true"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 2.5L4.5 5.8V11.6C4.5 16.55 7.7 21.05 12 22.5C16.3 21.05 19.5 16.55 19.5 11.6V5.8L12 2.5Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M8.75 12.1L10.95 14.3L15.4 9.75"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span
        className={`text-[17px] font-semibold tracking-tight ${
          isDark ? "text-white" : "text-foreground"
        }`}
      >
        {brandName}
      </span>
    </span>
  );
}
