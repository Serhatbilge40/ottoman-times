import { forwardRef, ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "gold" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: Variant;
    size?: Size;
    loading?: boolean;
}

const variants: Record<Variant, string> = {
    primary:
        "bg-ottoman-red text-white hover:bg-ottoman-red-dark hover:shadow-[0_4px_12px_rgba(139,0,0,0.3)] hover:-translate-y-px",
    secondary:
        "bg-transparent text-ottoman-red border-2 border-ottoman-red hover:bg-ottoman-red hover:text-white",
    gold: "bg-ottoman-gold text-charcoal hover:bg-ottoman-gold-light hover:-translate-y-px",
    ghost:
        "bg-transparent text-foreground hover:bg-muted border border-transparent hover:border-border",
    danger: "bg-red-600 text-white hover:bg-red-700",
};

const sizes: Record<Size, string> = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-6 py-2.5 text-base",
    lg: "px-8 py-3.5 text-lg",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
    { variant = "primary", size = "md", loading, className = "", children, disabled, ...rest },
    ref
) {
    return (
        <button
            ref={ref}
            disabled={disabled || loading}
            className={[
                "inline-flex items-center justify-center gap-2 rounded font-semibold transition-all",
                "focus-visible:outline-2 focus-visible:outline-ottoman-turquoise focus-visible:outline-offset-2",
                "disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:transform-none",
                variants[variant],
                sizes[size],
                className,
            ].join(" ")}
            {...rest}
        >
            {loading && (
                <span
                    aria-hidden
                    className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
                />
            )}
            {children}
        </button>
    );
});
