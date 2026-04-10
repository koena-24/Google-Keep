import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import NoteCard from "./NoteCard";

export default function NotesGrid({
  notes,
  setNotes,
  deleteNote,
  togglePin,
}) {
  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const items = Array.from(notes);
    const [moved] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, moved);

    setNotes(items);
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="notes">
        {(provided) => (
          <div
            className="notes-grid"
            {...provided.droppableProps}
            ref={provided.innerRef}
          >
            {notes.map((note, index) => (
              <Draggable key={note.id} draggableId={note.id} index={index}>
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                  >
                    <NoteCard
                      note={note}
                      deleteNote={deleteNote}
                      togglePin={togglePin}
                    />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
}