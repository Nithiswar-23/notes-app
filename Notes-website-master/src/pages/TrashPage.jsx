import React, { useState } from "react";
import { useNotes } from "../context/NotesContext";
import { useSearch } from "../hooks/useSearch";
import NoteCard from "../components/NoteCard";
import ViewModal from "../components/ViewModal";
import Topbar from "../components/Topbar";
import EmptyState from "../components/EmptyState";

export default function TrashPage() {
  const { trashedNotes, restoreNote, deletePermanently, emptyTrash } = useNotes();
  const { search, setSearch, filtered } = useSearch(trashedNotes);
  const [viewNote, setViewNote] = useState(null);

  return (
    <>
      <Topbar
        title="Trash"
        search={search}
        onSearchChange={setSearch}
        showEmptyTrash={trashedNotes.length > 0}
        onEmptyTrash={emptyTrash}
      />

      <div className="p-8">
        {trashedNotes.length > 0 && (
          <div className="mb-5 px-4 py-3 rounded-xl bg-amber/10 border border-amber/25 text-[13px] text-amber font-medium">
            🗑️ Notes in trash will not be deleted automatically. Use "Empty Trash" to permanently remove all.
          </div>
        )}

        {filtered.length === 0 ? (
          <EmptyState
            icon="🗑️"
            title={search ? "No results found" : "Trash is empty"}
            subtitle={search ? "Try different keywords" : "Deleted notes will appear here"}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onView={setViewNote}
                onPin={() => {}}
                onArchive={() => {}}
                onTrash={() => {}}
                onEdit={() => {}}
                isTrash
                onRestore={restoreNote}
                onDeletePermanently={deletePermanently}
              />
            ))}
          </div>
        )}
      </div>

      {viewNote && (
        <ViewModal
          note={viewNote}
          onClose={() => setViewNote(null)}
          onEdit={() => {}}
          onPin={() => {}}
          onArchive={() => {}}
          onTrash={() => {}}
          isTrash
          onRestore={(id) => { restoreNote(id); setViewNote(null); }}
        />
      )}
    </>
  );
}
