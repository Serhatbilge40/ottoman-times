import { forwardRef, InputHTMLAttributes, TextareaHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    error?: string;
    label?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
    { error, label, className = "", id, ...rest },
    ref
) {
    const inputId = id ?? rest.name;
    return (
        <div className="w-full">
            {label && (
                <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium">
                    {label}
                </label>
            )}
            <input
                ref={ref}
                id={inputId}
                className={[
                    "w-full rounded border bg-white px-3 py-2 text-base transition-colors",
                    "placeholder:text-muted-foreground",
                    "focus:outline-none focus:ring-2 focus:ring-ottoman-turquoise focus:border-ottoman-turquoise",
                    error ? "border-red-500" : "border-border",
                    className,
                ].join(" ")}
                {...rest}
            />
            {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
        </div>
    );
});

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    error?: string;
    label?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
    { error, label, className = "", id, ...rest },
    ref
) {
    const inputId = id ?? rest.name;
    return (
        <div className="w-full">
            {label && (
                <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium">
                    {label}
                </label>
            )}
            <textarea
                ref={ref}
                id={inputId}
                className={[
                    "w-full rounded border bg-white px-3 py-2 text-base transition-colors",
                    "placeholder:text-muted-foreground",
                    "focus:outline-none focus:ring-2 focus:ring-ottoman-turquoise focus:border-ottoman-turquoise",
                    error ? "border-red-500" : "border-border",
                    className,
                ].join(" ")}
                {...rest}
            />
            {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
        </div>
    );
});
