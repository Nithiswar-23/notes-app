import React, { useState } from "react";
import { useNotes } from "../context/NotesContext";
import { useSearch } from "../hooks/useSearch";
import NoteCard from "../components/NoteCard";
import ViewModal from "../components/ViewModal";
import NoteModal from "../components/NoteModal";
import Topbar from "../components/Topbar";
import EmptyState from "../components/EmptyState";

export default function ArchivePage() {
  const { archivedNotes, toggleArchive, moveToTrash, togglePin, updateNote } = useNotes();
  const { search, setSearch, filtered } = useSearch(archivedNotes);

  const [viewNote, setViewNote] = useState(null);
  const [editNote, setEditNote] = useState(null);

  const handleUpdate = (data) => {
    updateNote(editNote.id, data);
    setEditNote(null);
  };

  return (
    <>
      <Topbar title="Archive" search={search} onSearchChange={setSearch} />

      <div className="p-8">
        {filtered.length === 0 ? (
          <EmptyState
            icon="📦"
            title={search ? "No results found" : "Nothing archived yet"}
            subtitle={search ? "Try different keywords" : "Archived notes appear here"}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onView={setViewNote}
                onPin={togglePin}
                onArchive={toggleArchive}
                onTrash={moveToTrash}
                onEdit={setEditNote}
              />
            ))}
          </div>
        )}
      </div>

      {viewNote && (
        <ViewModal
          note={viewNote}
          onClose={() => setViewNote(null)}
          onEdit={(n) => { setEditNote(n); setViewNote(null); }}
          onPin={togglePin}
          onArchive={(id) => { toggleArchive(id); setViewNote(null); }}
          onTrash={(id) => { moveToTrash(id); setViewNote(null); }}
        />
      )}

      {editNote && (
        <NoteModal
          note={editNote}
          onSave={handleUpdate}
          onClose={() => setEditNote(null)}
        />
      )}
    </>
  );
}
