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

  // Brand exception: the wordmark keeps tracking-tight at 17px
  // (see the type roles in app/globals.css for every other heading).
  return (
    <span className="inline-flex items-center gap-2.5">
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
