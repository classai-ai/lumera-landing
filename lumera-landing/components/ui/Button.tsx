import { cn } from "@/lib/utils";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "outline" | "ghost";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
};

export default function Button({
  children,
  href,
  variant = "primary",
  className,
  onClick,
  type = "button",
  disabled = false,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center px-8 py-3 text-sm tracking-widest uppercase transition-all duration-300";

  const variants = {
    primary: "bg-gold text-warm-white hover:bg-gold/90",
    outline:
      "border border-warm-white/80 text-warm-white hover:bg-warm-white/10",
    ghost: "border border-black/20 text-black hover:border-gold hover:text-gold",
  };

  const styles = cn(baseStyles, variants[variant], className);

  if (href) {
    return (
      <a href={href} className={styles}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={styles}>
      {children}
    </button>
  );
}
