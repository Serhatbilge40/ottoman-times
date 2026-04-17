import { describe, it, expect } from "vitest";
import { slugify } from "@/lib/cms/store";

describe("slugify", () => {
    it("lowercases and replaces spaces", () => {
        expect(slugify("Hello World")).toBe("hello-world");
    });

    it("strips diacritics", () => {
        expect(slugify("Café Müller")).toBe("cafe-muller");
    });

    it("removes special characters", () => {
        expect(slugify("Hello, World! 100%")).toBe("hello-world-100");
    });

    it("collapses multiple dashes", () => {
        expect(slugify("a---b---c")).toBe("a-b-c");
    });

    it("trims whitespace", () => {
        expect(slugify("  padded  ")).toBe("padded");
    });

    it("limits to 80 characters", () => {
        const long = "a".repeat(200);
        expect(slugify(long).length).toBe(80);
    });
});
