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
        className={`text-[17px] font-semibold tracking-tight ${
          isDark ? "text-white" : "text-foreground"
        }`}
      >
        {brandName}
      </span>
    </span>
  );
}
