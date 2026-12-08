import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Wordmark({ caps = false, className }: { caps?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center", className)}>
      <span
        className={cn(
          "text-[13px] font-medium leading-tight sm:text-[15px]",
          caps ? "wordmark-caps" : "whitespace-nowrap tracking-tight",
        )}
      >
        {siteConfig.name}
      </span>
    </span>
  );
}
