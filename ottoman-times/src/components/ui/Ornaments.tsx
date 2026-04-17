import { SVGProps } from "react";

/**
 * Ornamental SVG components inspired by Ottoman/İznik decorative motifs.
 * All are scalable, currentColor-driven, and purely decorative.
 */

export function Tughra({ className = "", ...rest }: SVGProps<SVGSVGElement>) {
    return (
        <svg
            viewBox="0 0 120 80"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className={className}
            {...rest}
        >
            <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 60 Q 10 30 30 30 T 60 30 Q 80 30 80 60" />
                <path d="M20 60 Q 20 40 40 40 T 70 40 Q 90 40 90 60" opacity="0.8" />
                <path d="M30 60 Q 30 50 50 50 T 80 50 Q 100 50 100 60" opacity="0.6" />
                <circle cx="60" cy="20" r="3" fill="currentColor" />
                <path d="M55 15 L 60 5 L 65 15" />
                <path d="M10 60 L 110 60" strokeWidth="2" />
                <path d="M15 65 L 105 65" opacity="0.4" />
            </g>
        </svg>
    );
}

export function Tulip({ className = "", ...rest }: SVGProps<SVGSVGElement>) {
    return (
        <svg
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className={className}
            {...rest}
        >
            <path
                d="M12 2c-2 3-4 6-4 9 0 2 2 4 4 4s4-2 4-4c0-3-2-6-4-9z"
                fill="currentColor"
                opacity="0.9"
            />
            <path
                d="M12 15v7M9 18h6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"
            />
        </svg>
    );
}

export function Crescent({ className = "", ...rest }: SVGProps<SVGSVGElement>) {
    return (
        <svg
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className={className}
            {...rest}
        >
            <path
                d="M14 2a10 10 0 1 0 8 13 8 8 0 0 1-8-13z"
                fill="currentColor"
            />
        </svg>
    );
}

export function Star8Point({ className = "", ...rest }: SVGProps<SVGSVGElement>) {
    return (
        <svg
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className={className}
            {...rest}
        >
            <path
                d="M12 1 L14 7 L20 7 L15 11 L17 17 L12 13 L7 17 L9 11 L4 7 L10 7 Z M12 23 L10 17 L4 17 L9 13 L7 7 L12 11 L17 7 L15 13 L20 17 L14 17 Z"
                fill="currentColor"
                opacity="0.9"
            />
        </svg>
    );
}

export function ArabesqueCorner({
    className = "",
    flip = false,
    ...rest
}: SVGProps<SVGSVGElement> & { flip?: boolean }) {
    return (
        <svg
            viewBox="0 0 60 60"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className={className}
            style={flip ? { transform: "scaleX(-1)" } : undefined}
            {...rest}
        >
            <g fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
                <path d="M2 2 L 58 2 L 58 58" opacity="0.3" />
                <path d="M2 10 Q 20 10 20 28 Q 20 40 35 40 Q 50 40 50 55" opacity="0.8" />
                <circle cx="12" cy="12" r="3" fill="currentColor" />
                <circle cx="20" cy="28" r="2" fill="currentColor" opacity="0.6" />
                <path d="M35 40 Q 38 35 42 37 Q 45 39 42 44 Q 38 48 35 40 Z" fill="currentColor" opacity="0.4" />
            </g>
        </svg>
    );
}

/**
 * Ornamental divider with central icon, arabesque-ornamented rules to left & right.
 * Usage: <OrnamentDivider /> or <OrnamentDivider icon="tulip" />
 */
export function OrnamentDivider({
    icon = "star",
    className = "",
}: {
    icon?: "star" | "tulip" | "crescent" | "tughra";
    className?: string;
}) {
    const Icon =
        icon === "tulip" ? Tulip : icon === "crescent" ? Crescent : icon === "tughra" ? Tughra : Star8Point;
    return (
        <div className={`flex items-center justify-center gap-3 my-8 text-ottoman-gold ${className}`}>
            <svg
                className="flex-1 max-w-[240px] h-4"
                viewBox="0 0 240 16"
                preserveAspectRatio="none"
                aria-hidden="true"
            >
                <path
                    d="M0 8 L 240 8"
                    stroke="currentColor"
                    strokeWidth="1"
                    opacity="0.4"
                />
                <path
                    d="M60 8 Q 90 2 120 8 Q 150 14 180 8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                />
                <circle cx="60" cy="8" r="2" fill="currentColor" />
                <circle cx="180" cy="8" r="2" fill="currentColor" />
            </svg>
            <Icon className="w-5 h-5 shrink-0" />
            <svg
                className="flex-1 max-w-[240px] h-4"
                viewBox="0 0 240 16"
                preserveAspectRatio="none"
                aria-hidden="true"
            >
                <path
                    d="M0 8 L 240 8"
                    stroke="currentColor"
                    strokeWidth="1"
                    opacity="0.4"
                />
                <path
                    d="M60 8 Q 90 2 120 8 Q 150 14 180 8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                />
                <circle cx="60" cy="8" r="2" fill="currentColor" />
                <circle cx="180" cy="8" r="2" fill="currentColor" />
            </svg>
        </div>
    );
}
