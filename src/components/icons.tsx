import { siGithub } from "simple-icons";

import { cn } from "@/lib/utils";

// Lucide no longer ships brand logos, so the GitHub mark comes from simple-icons.
export function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={cn("size-4", className)}
    >
      <path d={siGithub.path} />
    </svg>
  );
}
