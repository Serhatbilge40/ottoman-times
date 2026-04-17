import { HTMLAttributes } from "react";

type Size = "sm" | "md" | "lg" | "xl" | "full";

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
    size?: Size;
    as?: "div" | "section" | "main" | "article" | "header" | "footer";
}

const sizes: Record<Size, string> = {
    sm: "max-w-3xl",
    md: "max-w-5xl",
    lg: "max-w-7xl",
    xl: "max-w-[1440px]",
    full: "max-w-full",
};

export function Container({
    size = "lg",
    as: Tag = "div",
    className = "",
    ...rest
}: ContainerProps) {
    return (
        <Tag
            className={["mx-auto w-full px-4 sm:px-6 lg:px-8", sizes[size], className].join(" ")}
            {...rest}
        />
    );
}
