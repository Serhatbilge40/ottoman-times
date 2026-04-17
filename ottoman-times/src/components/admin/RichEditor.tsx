"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import {
    Bold,
    Italic,
    Heading2,
    Heading3,
    List,
    ListOrdered,
    Quote,
    Undo2,
    Redo2,
    Link as LinkIcon,
    Image as ImageIcon,
    Youtube,
    Code,
} from "lucide-react";
import { useEffect } from "react";

interface RichEditorProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}

export function RichEditor({ value, onChange, placeholder = "Artikel schreiben…" }: RichEditorProps) {
    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                codeBlock: { HTMLAttributes: { class: "rounded bg-muted p-3 text-sm font-mono" } },
            }),
            Image.configure({ HTMLAttributes: { class: "rounded-lg" } }),
            Link.configure({ openOnClick: false, HTMLAttributes: { class: "text-ottoman-red underline" } }),
            Placeholder.configure({ placeholder }),
        ],
        content: value,
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML());
        },
        editorProps: {
            attributes: {
                class:
                    "min-h-[400px] w-full p-4 focus:outline-none prose prose-lg max-w-none prose-headings:font-serif prose-a:text-ottoman-red",
            },
        },
        immediatelyRender: false,
    });

    // Sync external changes (e.g. when Markdown toggle converts content).
    useEffect(() => {
        if (editor && value !== editor.getHTML()) {
            editor.commands.setContent(value, { emitUpdate: false });
        }
    }, [value, editor]);

    if (!editor) return null;

    const addLink = () => {
        const previous = editor.getAttributes("link").href;
        const url = window.prompt("URL", previous ?? "https://");
        if (url === null) return;
        if (url === "") {
            editor.chain().focus().extendMarkRange("link").unsetLink().run();
            return;
        }
        editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
    };

    const addImage = () => {
        const url = window.prompt("Bild-URL");
        if (url) editor.chain().focus().setImage({ src: url }).run();
    };

    const addYoutube = () => {
        const url = window.prompt("YouTube-URL");
        if (!url) return;
        const id = extractYoutubeId(url);
        if (!id) return alert("Konnte YouTube-Video-ID nicht erkennen.");
        const iframe = `<div class="aspect-video my-4"><iframe src="https://www.youtube.com/embed/${id}" title="YouTube" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen class="w-full h-full rounded-lg"></iframe></div>`;
        editor.chain().focus().insertContent(iframe).run();
    };

    const Btn = ({
        onClick,
        active,
        title,
        children,
    }: {
        onClick: () => void;
        active?: boolean;
        title: string;
        children: React.ReactNode;
    }) => (
        <button
            type="button"
            onClick={onClick}
            title={title}
            aria-label={title}
            aria-pressed={active}
            className={`rounded p-1.5 transition-colors hover:bg-muted ${active ? "bg-ottoman-gold/20 text-ottoman-red" : "text-foreground"}`}
        >
            {children}
        </button>
    );

    return (
        <div className="rounded-lg border border-border bg-white overflow-hidden">
            <div className="flex flex-wrap items-center gap-1 border-b border-border bg-muted/50 p-2">
                <Btn onClick={() => editor.chain().focus().toggleBold().run()} active={editor.isActive("bold")} title="Fett">
                    <Bold size={16} />
                </Btn>
                <Btn onClick={() => editor.chain().focus().toggleItalic().run()} active={editor.isActive("italic")} title="Kursiv">
                    <Italic size={16} />
                </Btn>
                <div className="mx-1 h-5 w-px bg-border" />
                <Btn onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} active={editor.isActive("heading", { level: 2 })} title="Überschrift 2">
                    <Heading2 size={16} />
                </Btn>
                <Btn onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} active={editor.isActive("heading", { level: 3 })} title="Überschrift 3">
                    <Heading3 size={16} />
                </Btn>
                <div className="mx-1 h-5 w-px bg-border" />
                <Btn onClick={() => editor.chain().focus().toggleBulletList().run()} active={editor.isActive("bulletList")} title="Liste">
                    <List size={16} />
                </Btn>
                <Btn onClick={() => editor.chain().focus().toggleOrderedList().run()} active={editor.isActive("orderedList")} title="Nummerierte Liste">
                    <ListOrdered size={16} />
                </Btn>
                <Btn onClick={() => editor.chain().focus().toggleBlockquote().run()} active={editor.isActive("blockquote")} title="Zitat">
                    <Quote size={16} />
                </Btn>
                <Btn onClick={() => editor.chain().focus().toggleCodeBlock().run()} active={editor.isActive("codeBlock")} title="Code">
                    <Code size={16} />
                </Btn>
                <div className="mx-1 h-5 w-px bg-border" />
                <Btn onClick={addLink} active={editor.isActive("link")} title="Link">
                    <LinkIcon size={16} />
                </Btn>
                <Btn onClick={addImage} title="Bild einfügen">
                    <ImageIcon size={16} />
                </Btn>
                <Btn onClick={addYoutube} title="YouTube einbetten">
                    <Youtube size={16} />
                </Btn>
                <div className="mx-1 h-5 w-px bg-border" />
                <Btn onClick={() => editor.chain().focus().undo().run()} title="Rückgängig">
                    <Undo2 size={16} />
                </Btn>
                <Btn onClick={() => editor.chain().focus().redo().run()} title="Wiederherstellen">
                    <Redo2 size={16} />
                </Btn>
            </div>
            <EditorContent editor={editor} />
        </div>
    );
}

function extractYoutubeId(url: string): string | null {
    const patterns = [
        /youtu\.be\/([A-Za-z0-9_-]{6,})/i,
        /youtube\.com.*[?&]v=([A-Za-z0-9_-]{6,})/i,
        /youtube\.com\/embed\/([A-Za-z0-9_-]{6,})/i,
    ];
    for (const p of patterns) {
        const m = url.match(p);
        if (m) return m[1];
    }
    return null;
}
