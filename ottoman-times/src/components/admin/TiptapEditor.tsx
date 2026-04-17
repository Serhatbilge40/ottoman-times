"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import {
    Bold,
    Italic,
    List,
    ListOrdered,
    Quote,
    Heading2,
    Heading3,
    Link as LinkIcon,
    Image as ImageIcon,
    Undo,
    Redo,
} from "lucide-react";

interface TiptapEditorProps {
    content: string;
    onChange: (content: string) => void;
}

export default function TiptapEditor({ content, onChange }: TiptapEditorProps) {
    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                heading: {
                    levels: [2, 3],
                },
            }),
            Image.configure({
                inline: false,
                allowBase64: true,
            }),
            Link.configure({
                openOnClick: false,
                HTMLAttributes: {
                    class: "text-ottoman-red underline",
                },
            }),
        ],
        content,
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML());
        },
        editorProps: {
            attributes: {
                class:
                    "prose prose-lg max-w-none min-h-[400px] focus:outline-none p-4",
            },
        },
    });

    if (!editor) {
        return null;
    }

    const addImage = () => {
        const url = window.prompt("Bild-URL eingeben:");
        if (url) {
            editor.chain().focus().setImage({ src: url }).run();
        }
    };

    const setLink = () => {
        const previousUrl = editor.getAttributes("link").href;
        const url = window.prompt("Link-URL eingeben:", previousUrl);

        if (url === null) {
            return;
        }

        if (url === "") {
            editor.chain().focus().extendMarkRange("link").unsetLink().run();
            return;
        }

        editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
    };

    return (
        <div className="border border-border rounded-lg overflow-hidden">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center gap-1 p-2 border-b border-border bg-muted/30">
                <button
                    onClick={() => editor.chain().focus().toggleBold().run()}
                    className={`p-2 rounded hover:bg-muted transition-colors ${editor.isActive("bold") ? "bg-muted text-ottoman-red" : ""
                        }`}
                    title="Fett"
                >
                    <Bold size={16} />
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                    className={`p-2 rounded hover:bg-muted transition-colors ${editor.isActive("italic") ? "bg-muted text-ottoman-red" : ""
                        }`}
                    title="Kursiv"
                >
                    <Italic size={16} />
                </button>

                <div className="w-px h-6 bg-border mx-1" />

                <button
                    onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                    className={`p-2 rounded hover:bg-muted transition-colors ${editor.isActive("heading", { level: 2 }) ? "bg-muted text-ottoman-red" : ""
                        }`}
                    title="Überschrift 2"
                >
                    <Heading2 size={16} />
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
                    className={`p-2 rounded hover:bg-muted transition-colors ${editor.isActive("heading", { level: 3 }) ? "bg-muted text-ottoman-red" : ""
                        }`}
                    title="Überschrift 3"
                >
                    <Heading3 size={16} />
                </button>

                <div className="w-px h-6 bg-border mx-1" />

                <button
                    onClick={() => editor.chain().focus().toggleBulletList().run()}
                    className={`p-2 rounded hover:bg-muted transition-colors ${editor.isActive("bulletList") ? "bg-muted text-ottoman-red" : ""
                        }`}
                    title="Aufzählung"
                >
                    <List size={16} />
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleOrderedList().run()}
                    className={`p-2 rounded hover:bg-muted transition-colors ${editor.isActive("orderedList") ? "bg-muted text-ottoman-red" : ""
                        }`}
                    title="Nummerierte Liste"
                >
                    <ListOrdered size={16} />
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleBlockquote().run()}
                    className={`p-2 rounded hover:bg-muted transition-colors ${editor.isActive("blockquote") ? "bg-muted text-ottoman-red" : ""
                        }`}
                    title="Zitat"
                >
                    <Quote size={16} />
                </button>

                <div className="w-px h-6 bg-border mx-1" />

                <button
                    onClick={setLink}
                    className={`p-2 rounded hover:bg-muted transition-colors ${editor.isActive("link") ? "bg-muted text-ottoman-red" : ""
                        }`}
                    title="Link"
                >
                    <LinkIcon size={16} />
                </button>
                <button
                    onClick={addImage}
                    className="p-2 rounded hover:bg-muted transition-colors"
                    title="Bild einfügen"
                >
                    <ImageIcon size={16} />
                </button>

                <div className="flex-1" />

                <button
                    onClick={() => editor.chain().focus().undo().run()}
                    disabled={!editor.can().undo()}
                    className="p-2 rounded hover:bg-muted transition-colors disabled:opacity-30"
                    title="Rückgängig"
                >
                    <Undo size={16} />
                </button>
                <button
                    onClick={() => editor.chain().focus().redo().run()}
                    disabled={!editor.can().redo()}
                    className="p-2 rounded hover:bg-muted transition-colors disabled:opacity-30"
                    title="Wiederholen"
                >
                    <Redo size={16} />
                </button>
            </div>

            {/* Editor Content */}
            <EditorContent editor={editor} />
        </div>
    );
}
