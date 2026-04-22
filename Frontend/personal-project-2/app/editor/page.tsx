"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Note = {
  id: number;
  title: string;
  content: string;
  pinned: boolean;
  createdAt: string;
  updatedAt: string;
};

export default function EditorPage() {
  const router = useRouter();
  const [noteId, setNoteId] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [pinned, setPinned] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const idFromUrl = params.get("id");
    setNoteId(idFromUrl);

    if (!idFromUrl) return;

    fetch(`http://localhost:5000/notes/${idFromUrl}`)
      .then((res) => res.json())
      .then((existingNote: Note) => {
        setTitle(existingNote.title || "");
        setContent(existingNote.content || "");
        setPinned(existingNote.pinned || false);
        setIsEditing(true);
      })
      .catch((err) => console.error(err));
  }, []);

  const handleSave = async () => {
    const noteData = {
      title: title || "Untitled Note",
      content,
      pinned,
    };

    try {
      if (isEditing && noteId) {
        await fetch(`http://localhost:5000/notes/${noteId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(noteData),
        });
      } else {
        await fetch("http://localhost:5000/notes", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(noteData),
        });
      }

      router.push("/notes");
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async () => {
    if (!noteId) return;

    try {
      await fetch(`http://localhost:5000/notes/${noteId}`, {
        method: "DELETE",
      });

      router.push("/notes");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">
        {isEditing ? "Edit Note" : "Create Note"}
      </h1>

      <div className="max-w-3xl bg-zinc-800 border border-zinc-700 rounded-xl p-6 space-y-4">
        <div>
          <label className="block mb-2 text-sm font-medium">Title</label>
          <input
            type="text"
            placeholder="Enter note title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-2 py-2 text-white placeholder:text-zinc-400 outline-none"
          />
        </div>

        <div>
          <label className="block mb-2 text-sm font-medium">Content</label>
          <textarea
            placeholder="Write your note here..."
            rows={10}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-2 py-2 text-white placeholder:text-zinc-400 outline-none resize-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={pinned}
            onChange={(e) => setPinned(e.target.checked)}
          />
          <label className="text-sm">Pin this note</label>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            onClick={handleSave}
            className="bg-zinc-900 border border-zinc-700 rounded-lg px-2 py-2 hover:bg-zinc-700 transition-colors">
            Save
          </button>

          <button
            onClick={() => router.push("/notes")}
            className="bg-zinc-900 border border-zinc-700 rounded-lg px-2 py-2 hover:bg-zinc-700 transition-colors">
            Cancel
          </button>

          {isEditing && (
            <button
              onClick={handleDelete}
              className="bg-zinc-900 border border-zinc-700 rounded-lg px-2 py-2 hover:bg-zinc-700 transition-colors">
              Delete
            </button>
          )}
        </div>
      </div>
    </>
  );
}