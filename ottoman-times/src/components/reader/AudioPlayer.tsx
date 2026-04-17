"use client";

import { Headphones, Pause, Play, RotateCcw, Volume2 } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

interface AudioPlayerProps {
    /** HTML string of the article content (will be stripped of tags). */
    html: string;
    /** Preferred BCP-47 language for voice selection. */
    lang?: string;
    title?: string;
}

function stripHtml(html: string): string {
    if (typeof DOMParser === "undefined") {
        return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
    }
    const doc = new DOMParser().parseFromString(html, "text/html");
    return doc.body.textContent?.replace(/\s+/g, " ").trim() ?? "";
}

/**
 * Text-to-speech audio player using the browser SpeechSynthesis API.
 * Degrades gracefully to an inert button if the API is unavailable.
 */
export function AudioPlayer({ html, lang = "de-DE", title }: AudioPlayerProps) {
    const [supported, setSupported] = useState(false);
    const [playing, setPlaying] = useState(false);
    const [paused, setPaused] = useState(false);
    const [rate, setRate] = useState(1);
    const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

    const text = useMemo(() => stripHtml(html), [html]);

    useEffect(() => {
        setSupported(typeof window !== "undefined" && "speechSynthesis" in window);
        return () => {
            if (typeof window !== "undefined" && "speechSynthesis" in window) {
                window.speechSynthesis.cancel();
            }
        };
    }, []);

    const start = useCallback(() => {
        if (!supported || !text) return;
        window.speechSynthesis.cancel();
        const utt = new SpeechSynthesisUtterance(text);
        utt.lang = lang;
        utt.rate = rate;
        const voices = window.speechSynthesis.getVoices();
        const preferred = voices.find((v) => v.lang.toLowerCase().startsWith(lang.toLowerCase().slice(0, 2)));
        if (preferred) utt.voice = preferred;
        utt.onend = () => {
            setPlaying(false);
            setPaused(false);
        };
        utt.onerror = () => {
            setPlaying(false);
            setPaused(false);
        };
        utteranceRef.current = utt;
        window.speechSynthesis.speak(utt);
        setPlaying(true);
        setPaused(false);
    }, [supported, text, lang, rate]);

    const togglePause = () => {
        if (!supported) return;
        if (paused) {
            window.speechSynthesis.resume();
            setPaused(false);
        } else {
            window.speechSynthesis.pause();
            setPaused(true);
        }
    };

    const stop = () => {
        if (!supported) return;
        window.speechSynthesis.cancel();
        setPlaying(false);
        setPaused(false);
    };

    const handleRate = (value: number) => {
        setRate(value);
        if (playing && utteranceRef.current) {
            // restart with new rate
            stop();
            window.setTimeout(start, 50);
        }
    };

    if (!supported) {
        return (
            <div className="inline-flex items-center gap-2 rounded border border-border bg-muted/50 px-3 py-2 text-sm text-muted-foreground">
                <Headphones className="h-4 w-4" />
                Audio-Version in diesem Browser nicht verfügbar.
            </div>
        );
    }

    return (
        <div className="rounded-lg border border-ottoman-gold/40 bg-white p-4">
            <div className="flex items-center gap-3">
                <Headphones className="h-5 w-5 text-ottoman-gold shrink-0" />
                <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold">Audio-Version</p>
                    {title && <p className="truncate text-xs text-muted-foreground">{title}</p>}
                </div>
                <div className="flex items-center gap-1.5">
                    {!playing ? (
                        <button
                            type="button"
                            onClick={start}
                            aria-label="Abspielen"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ottoman-red text-white transition-colors hover:bg-ottoman-red-dark"
                        >
                            <Play className="h-4 w-4" />
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={togglePause}
                            aria-label={paused ? "Fortsetzen" : "Pausieren"}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ottoman-red text-white transition-colors hover:bg-ottoman-red-dark"
                        >
                            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                        </button>
                    )}
                    <button
                        type="button"
                        onClick={stop}
                        aria-label="Stoppen"
                        disabled={!playing}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-ottoman-gold disabled:opacity-40"
                    >
                        <RotateCcw className="h-4 w-4" />
                    </button>
                </div>
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                <Volume2 className="h-3.5 w-3.5" />
                <label htmlFor="tts-rate" className="whitespace-nowrap">Geschwindigkeit</label>
                <input
                    id="tts-rate"
                    type="range"
                    min={0.5}
                    max={1.75}
                    step={0.25}
                    value={rate}
                    onChange={(e) => handleRate(Number(e.target.value))}
                    className="flex-1 accent-ottoman-red"
                />
                <span className="tabular-nums w-10 text-right">{rate.toFixed(2)}×</span>
            </div>
        </div>
    );
}
