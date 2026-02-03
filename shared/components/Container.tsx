import { cn } from "../utils";

export function Container({ children, variant }: { children: React.ReactNode, variant?: "flight-page" | "hero" | "" }) {
  return <div className={cn("mx-auto w-[1222px]", variant==="flight-page" && "px-0", variant === "hero" && "justify-center px-0")}>{children}</div>;
}
