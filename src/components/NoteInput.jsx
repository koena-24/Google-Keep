import { useState } from "react";
import { v4 as uuid } from "uuid";

export default function NoteInput({ addNote }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleAdd = () => {
    if (!content.trim()) return;

    addNote({
      id: uuid(),
      title,
      content,
      pinned: false,
    });

    setTitle("");
    setContent("");
  };

  return (
    <div className="note-input">
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Take a note..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}