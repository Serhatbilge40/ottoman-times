import { HTMLAttributes } from "react";

type Variant = "default" | "red" | "gold" | "turquoise" | "green" | "purple" | "orange" | "outline";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: Variant;
}

const variants: Record<Variant, string> = {
    default: "bg-muted text-foreground",
    red: "bg-ottoman-red text-white",
    gold: "bg-ottoman-gold text-charcoal",
    turquoise: "bg-ottoman-turquoise text-white",
    green: "bg-ottoman-green text-white",
    purple: "bg-[#6B4C9A] text-white",
    orange: "bg-[#E07020] text-white",
    outline: "bg-transparent border border-ottoman-gold text-ottoman-gold",
};

export function Badge({ variant = "default", className = "", ...rest }: BadgeProps) {
    return (
        <span
            className={[
                "inline-block rounded-sm px-2.5 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wider",
                variants[variant],
                className,
            ].join(" ")}
            {...rest}
        />
    );
}

export function categoryVariant(slug?: string): Variant {
    switch (slug) {
        case "wirtschaft":
            return "green";
        case "politik":
            return "turquoise";
        case "kultur":
            return "gold";
        case "meinung":
            return "purple";
        case "sport":
            return "orange";
        case "international":
            return "red";
        default:
            return "red";
    }
}
