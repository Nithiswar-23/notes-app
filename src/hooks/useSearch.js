import { useState, useMemo } from "react";

export function useSearch(notes) {
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return notes.filter((note) => {
      const matchSearch =
        !q ||
        note.title.toLowerCase().includes(q) ||
        note.description.toLowerCase().includes(q);
      const matchTag =
        !activeTag || (note.tags || []).includes(activeTag);
      return matchSearch && matchTag;
    });
  }, [notes, search, activeTag]);

  const toggleTag = (tag) => setActiveTag((prev) => (prev === tag ? null : tag));
  const clearSearch = () => { setSearch(""); setActiveTag(null); };

  return { search, setSearch, activeTag, toggleTag, clearSearch, filtered };
}
