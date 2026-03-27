import React, { useState } from "react";
import { useNotes } from "../context/NotesContext";
import { useSearch } from "../hooks/useSearch";
import NoteCard from "../components/NoteCard";
import NoteModal from "../components/NoteModal";
import ViewModal from "../components/ViewModal";
import Topbar from "../components/Topbar";
import EmptyState from "../components/EmptyState";

export default function NotesPage({ activeTag, onTagClick }) {
  const {
    activeNotes,
    createNote,
    updateNote,
    togglePin,
    toggleArchive,
    moveToTrash,
  } = useNotes();

  const { search, setSearch, filtered } = useSearch(activeNotes);

  // Apply tag filter on top
  const displayed = activeTag
    ? filtered.filter((n) => (n.tags || []).includes(activeTag))
    : filtered;

  const pinned = displayed.filter((n) => n.pinned);
  const others = displayed.filter((n) => !n.pinned);

  const [showCreate, setShowCreate] = useState(false);
  const [editNote, setEditNote] = useState(null);
  const [viewNote, setViewNote] = useState(null);

  const handleCreate = (data) => {
    createNote(data);
    setShowCreate(false);
  };

  const handleUpdate = (data) => {
    updateNote(editNote.id, data);
    setEditNote(null);
  };

  const handlePin = (id) => {
    togglePin(id);
    if (viewNote?.id === id) {
      setViewNote((prev) => prev && { ...prev, pinned: !prev.pinned });
    }
  };

  const pageTitle = activeTag ? `#${activeTag}` : "All Notes";

  return (
    <>
      <Topbar
        title={pageTitle}
        search={search}
        onSearchChange={setSearch}
        showCreate
        onCreateClick={() => setShowCreate(true)}
      />

      <div className="p-8">
        {displayed.length === 0 ? (
          <EmptyState
            icon={search || activeTag ? "🔍" : "📝"}
            title={search ? "No results found" : activeTag ? `No notes tagged "${activeTag}"` : "No notes yet"}
            subtitle={search ? "Try different keywords" : "Create your first note to get started"}
          />
        ) : (
          <>
            {pinned.length > 0 && (
              <>
                <SectionLabel>Pinned</SectionLabel>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-6">
                  {pinned.map((note) => (
                    <NoteCard
                      key={note.id}
                      note={note}
                      onView={setViewNote}
                      onPin={handlePin}
                      onArchive={toggleArchive}
                      onTrash={moveToTrash}
                      onEdit={setEditNote}
                    />
                  ))}
                </div>
              </>
            )}

            {others.length > 0 && (
              <>
                {pinned.length > 0 && <SectionLabel>Others</SectionLabel>}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {others.map((note) => (
                    <NoteCard
                      key={note.id}
                      note={note}
                      onView={setViewNote}
                      onPin={handlePin}
                      onArchive={toggleArchive}
                      onTrash={moveToTrash}
                      onEdit={setEditNote}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>

      {showCreate && (
        <NoteModal onSave={handleCreate} onClose={() => setShowCreate(false)} />
      )}

      {editNote && (
        <NoteModal
          note={editNote}
          onSave={handleUpdate}
          onClose={() => setEditNote(null)}
        />
      )}

      {viewNote && (
        <ViewModal
          note={viewNote}
          onClose={() => setViewNote(null)}
          onEdit={(n) => { setEditNote(n); setViewNote(null); }}
          onPin={handlePin}
          onArchive={(id) => { toggleArchive(id); setViewNote(null); }}
          onTrash={(id) => { moveToTrash(id); setViewNote(null); }}
        />
      )}
    </>
  );
}

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3 mb-3">
      <span className="text-[13px] italic font-display text-espresso/40">{children}</span>
      <div className="flex-1 h-px bg-tan" />
    </div>
  );
}
