export default function NoteCard({ note, deleteNote, togglePin }) {
  return (
    <div className="note">
      <div className="note-header">
        <h4>{note.title}</h4>

        <button onClick={() => togglePin(note.id)}>
          {note.pinned ? "📌" : "📍"}
        </button>
      </div>

      <p>{note.content}</p>

      <button className="delete" onClick={() => deleteNote(note.id)}>
        ❌
      </button>
    </div>
  );
}