import React from "react";
import TagPill from "./TagPill";
import { formatDate } from "../utils/helpers";

export default function ViewModal({
  note,
  onClose,
  onEdit,
  onPin,
  onArchive,
  onTrash,
  isTrash,
  onRestore,
}) {
  if (!note) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-6 animate-fade-in"
      style={{ background: "rgba(26,18,9,0.5)", backdropFilter: "blur(4px)" }}
      onClick={handleOverlayClick}
    >
      <div className="bg-white rounded-2xl w-full max-w-lg max-h-[88vh] overflow-y-auto animate-slide-up modal-shadow">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-6 pt-6">
          <h2 className="font-display text-[22px] font-bold text-espresso leading-snug flex-1">
            {note.title || <em className="opacity-40 font-normal">Untitled</em>}
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 shrink-0 rounded-full border-[1.5px] border-tan flex items-center justify-center text-espresso/50 hover:bg-parchment hover:text-espresso transition-all text-base"
          >
            ×
          </button>
        </div>

        {/* Meta bar */}
        <div className="flex items-center gap-3 px-6 py-2.5 mt-3 bg-parchment border-y border-tan text-[12px] text-espresso/50">
          <span>Created {formatDate(note.createdAt)}</span>
          {note.updatedAt !== note.createdAt && (
            <span>· Updated {formatDate(note.updatedAt)}</span>
          )}
          {note.pinned && <span>· 📌 Pinned</span>}
          {note.archived && <span>· 📦 Archived</span>}
        </div>

        {/* Tags */}
        {note.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 px-6 pt-4">
            {note.tags.map((t) => (
              <TagPill key={t} tag={t} size="md" />
            ))}
          </div>
        )}

        {/* Content */}
        <div className="px-6 py-5 text-[14.5px] text-espresso/75 leading-relaxed whitespace-pre-wrap min-h-[80px]">
          {note.description || (
            <em className="opacity-30">No content written.</em>
          )}
        </div>

        {/* Action footer */}
        <div className="flex flex-wrap gap-2 px-6 py-4 border-t border-tan">
          {!isTrash ? (
            <>
              <FooterBtn onClick={() => { onEdit(note); onClose(); }}>
                ✏️ Edit
              </FooterBtn>
              <FooterBtn onClick={() => onPin(note.id)}>
                {note.pinned ? "📌 Unpin" : "📌 Pin"}
              </FooterBtn>
              <FooterBtn onClick={() => { onArchive(note.id); onClose(); }}>
                {note.archived ? "📦 Unarchive" : "📦 Archive"}
              </FooterBtn>
              <FooterBtn
                danger
                onClick={() => { onTrash(note.id); onClose(); }}
              >
                🗑️ Move to Trash
              </FooterBtn>
            </>
          ) : (
            <>
              <FooterBtn onClick={() => { onRestore(note.id); onClose(); }}>
                ↩️ Restore Note
              </FooterBtn>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function FooterBtn({ children, onClick, danger }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-[13px] font-medium border-[1.5px] transition-all font-body
        ${danger
          ? "border-rust/30 text-rust hover:bg-rust/8"
          : "border-tan text-espresso/65 hover:bg-parchment hover:text-espresso"
        }`}
    >
      {children}
    </button>
  );
}
