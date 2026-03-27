import React from "react";
import TagPill from "./TagPill";
import { formatDate } from "../utils/helpers";

export default function NoteCard({
  note,
  onView,
  onPin,
  onArchive,
  onTrash,
  onEdit,
  isTrash = false,
  onRestore,
  onDeletePermanently,
}) {
  const stop = (fn) => (e) => { e.stopPropagation(); fn(); };

  return (
    <div
      onClick={() => onView(note)}
      className={`
        relative flex flex-col gap-2.5 p-4 rounded-xl border-[1.5px] cursor-pointer
        transition-all duration-200 animate-card-in group
        ${note.pinned
          ? "border-gold/50 bg-[#fffef5]"
          : "border-tan bg-white hover:border-gold"
        }
        hover:-translate-y-0.5 hover:card-shadow
      `}
      style={{ animationFillMode: "forwards" }}
    >
      {/* Pin badge */}
      {note.pinned && (
        <span className="absolute -top-2 right-3 text-xs drop-shadow">📌</span>
      )}

      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-display font-bold text-[15px] text-espresso leading-snug flex-1 line-clamp-2">
          {note.title || <span className="italic opacity-40">Untitled</span>}
        </h3>

        {/* Action buttons — visible on hover */}
        {!isTrash ? (
          <div className="flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
            <ActionBtn title={note.pinned ? "Unpin" : "Pin"} active={note.pinned}
              onClick={stop(() => onPin(note.id))}>📌</ActionBtn>
            <ActionBtn title="Edit" onClick={stop(() => onEdit(note))}>✏️</ActionBtn>
            <ActionBtn title={note.archived ? "Unarchive" : "Archive"} active={note.archived}
              onClick={stop(() => onArchive(note.id))}>📦</ActionBtn>
            <ActionBtn title="Move to Trash"
              onClick={stop(() => onTrash(note.id))}>🗑️</ActionBtn>
          </div>
        ) : (
          <div className="flex gap-0.5 opacity-100 shrink-0">
            <ActionBtn title="Restore" onClick={stop(() => onRestore(note.id))}>↩️</ActionBtn>
            <ActionBtn title="Delete forever" onClick={stop(() => onDeletePermanently(note.id))}>💀</ActionBtn>
          </div>
        )}
      </div>

      {/* Description preview */}
      {note.description && (
        <p className="text-[13px] text-espresso/60 leading-relaxed line-clamp-3">
          {note.description}
        </p>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-1">
        <span className="text-[10.5px] text-espresso/35">
          {formatDate(note.updatedAt)}
        </span>
        {note.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1 justify-end">
            {note.tags.slice(0, 3).map((t) => (
              <TagPill key={t} tag={t} />
            ))}
            {note.tags.length > 3 && (
              <span className="text-[10px] text-espresso/35">
                +{note.tags.length - 3}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function ActionBtn({ children, title, onClick, active }) {
  return (
    <button
      title={title}
      onClick={onClick}
      className={`w-7 h-7 rounded-md flex items-center justify-center text-[12px] transition-all
        ${active
          ? "text-amber bg-amber/10"
          : "text-espresso/40 hover:bg-parchment hover:text-espresso"
        }`}
    >
      {children}
    </button>
  );
}
