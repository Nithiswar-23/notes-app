import React from "react";
import { NavLink } from "react-router-dom";
import { useNotes } from "../context/NotesContext";
import { tagColorClass } from "../utils/helpers";

const NAV_ITEMS = [
  { to: "/", icon: "📝", label: "All Notes", key: "notes" },
  { to: "/archive", icon: "📦", label: "Archive", key: "archive" },
  { to: "/trash", icon: "🗑️", label: "Trash", key: "trash" },
];

export default function Sidebar({ activeTag, onTagClick }) {
  const { activeNotes, archivedNotes, trashedNotes, allTags } = useNotes();

  const counts = {
    notes: activeNotes.length,
    archive: archivedNotes.length,
    trash: trashedNotes.length,
  };

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-60 bg-espresso text-parchment flex flex-col z-50"
      style={{ boxShadow: "4px 0 20px rgba(26,18,9,0.15)" }}>
      {/* Logo */}
      <div className="px-6 py-7 border-b border-white/10">
        <h1 className="font-display text-[22px] font-bold text-gold tracking-tight">
          Notekeeper
        </h1>
        <p className="text-[11px] text-parchment/40 tracking-widest uppercase mt-0.5">
          Your personal space
        </p>
      </div>

      {/* Navigation */}
      <nav className="p-4 flex-1">
        <p className="text-[10px] tracking-widest uppercase text-parchment/30 px-2 mb-2 mt-1">
          Library
        </p>

        {NAV_ITEMS.map(({ to, icon, label, key }) => (
          <NavLink
            key={key}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13.5px] transition-all duration-150 relative mb-0.5 ${
                isActive
                  ? "bg-gold/15 text-gold font-medium"
                  : "text-parchment/65 hover:bg-white/8 hover:text-parchment"
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span className="absolute left-0 top-1 bottom-1 w-0.5 bg-gold rounded-r" />
                )}
                <span className="text-[15px] w-5 text-center">{icon}</span>
                <span>{label}</span>
                {counts[key] > 0 && (
                  <span className="ml-auto text-[10px] font-semibold bg-gold/20 text-gold px-1.5 py-0.5 rounded-full">
                    {counts[key]}
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}

        {/* Tags section */}
        {allTags.length > 0 && (
          <>
            <p className="text-[10px] tracking-widest uppercase text-parchment/30 px-2 mb-2 mt-5">
              Tags
            </p>
            <div className="flex flex-wrap gap-1.5 px-1">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => onTagClick(tag)}
                  className={`text-[11.5px] px-2.5 py-1 rounded-full border transition-all duration-150 ${
                    activeTag === tag
                      ? "bg-gold/15 border-gold text-gold"
                      : "border-white/15 text-parchment/55 hover:border-gold/40 hover:text-gold"
                  }`}
                >
                  # {tag}
                </button>
              ))}
            </div>
          </>
        )}
      </nav>
    </aside>
  );
}
