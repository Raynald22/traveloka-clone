import { cn } from "@/shared/utils/cn";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "danger" | "orange";
type Size = "sm" | "md" | "lg" | "icon";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
};

const base =
  "inline-flex items-center justify-center gap-2 font-semibold transition focus:outline-none focus:ring-2 focus:ring-[#0194F3]/40 disabled:opacity-60 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary: "bg-[#0194F3] text-white hover:bg-[#0066cc]",
  secondary: "bg-zinc-900 text-white hover:bg-zinc-800",
  outline: "border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-50",
  ghost: "bg-transparent text-zinc-700 hover:bg-zinc-100",
  danger: "bg-red-600 text-white hover:bg-red-700",
  orange: "bg-[#ff5e1f] text-white hover:bg-[#DF440F]",
};

const sizes: Record<Size, string> = {
  sm: "h-9 rounded-md text-sm",
  md: "h-10 rounded-md text-sm",
  lg: "h-11 rounded-md text-base",
  icon: "h-12 w-12 rounded-2xl",
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}: Props) {
  return (
    <button
      type={type}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}
