import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

const NotesContext = createContext(null);

function loadFromStorage(key, defaultValue) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState(() => loadFromStorage("nk_notes", []));

  // Persist on every change
  useEffect(() => {
    localStorage.setItem("nk_notes", JSON.stringify(notes));
  }, [notes]);

  const createNote = useCallback(({ title, description, tags }) => {
    const now = new Date().toISOString();
    const newNote = {
      id: generateId(),
      title: title.trim(),
      description: description.trim(),
      tags: tags || [],
      pinned: false,
      archived: false,
      trashed: false,
      createdAt: now,
      updatedAt: now,
    };
    setNotes((prev) => [newNote, ...prev]);
    return newNote;
  }, []);

  const updateNote = useCallback((id, { title, description, tags }) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id
          ? { ...n, title: title.trim(), description: description.trim(), tags, updatedAt: new Date().toISOString() }
          : n
      )
    );
  }, []);

  const togglePin = useCallback((id) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n))
    );
  }, []);

  const toggleArchive = useCallback((id) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, archived: !n.archived, pinned: false } : n
      )
    );
  }, []);

  const moveToTrash = useCallback((id) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, trashed: true, pinned: false, archived: false } : n
      )
    );
  }, []);

  const restoreNote = useCallback((id) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, trashed: false } : n))
    );
  }, []);

  const deletePermanently = useCallback((id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const emptyTrash = useCallback(() => {
    setNotes((prev) => prev.filter((n) => !n.trashed));
  }, []);

  // Derived collections
  const activeNotes = notes.filter((n) => !n.trashed && !n.archived);
  const archivedNotes = notes.filter((n) => n.archived && !n.trashed);
  const trashedNotes = notes.filter((n) => n.trashed);
  const allTags = [...new Set(activeNotes.flatMap((n) => n.tags || []))];

  return (
    <NotesContext.Provider
      value={{
        notes,
        activeNotes,
        archivedNotes,
        trashedNotes,
        allTags,
        createNote,
        updateNote,
        togglePin,
        toggleArchive,
        moveToTrash,
        restoreNote,
        deletePermanently,
        emptyTrash,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
}

export function useNotes() {
  const ctx = useContext(NotesContext);
  if (!ctx) throw new Error("useNotes must be used within NotesProvider");
  return ctx;
}
