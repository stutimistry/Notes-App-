import React from "react";
import NoteItem from "./NoteItem";

function NoteList({ notes, deleteNote }) {
  if (notes.length === 0) {
    return <p>No notes found</p>;
  }

  return (
    <div className="notes">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          deleteNote={deleteNote}
        />
      ))}
    </div>
  );
}

export default NoteList;
