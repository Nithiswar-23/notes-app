import React, { useState } from "react";
import TagsInput from "./TagsInput";

export default function NoteModal({ note, onSave, onClose }) {
  const [title, setTitle] = useState(note?.title || "");
  const [description, setDescription] = useState(note?.description || "");
  const [tags, setTags] = useState(note?.tags || []);

  const handleSave = () => {
    if (!title.trim() && !description.trim()) return;
    onSave({ title, description, tags });
  };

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
        <div className="flex items-center justify-between px-6 pt-6 pb-0">
          <h2 className="font-display text-[18px] font-bold text-espresso">
            {note ? "Edit Note" : "New Note"}
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full border-[1.5px] border-tan flex items-center justify-center text-espresso/50 hover:bg-parchment hover:text-espresso transition-all text-base"
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 flex flex-col gap-4">
          {/* Title */}
          <div>
            <label className="block text-[11px] font-medium tracking-widest uppercase text-espresso/45 mb-1.5">
              Title
            </label>
            <input
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Note title…"
              className="w-full px-3.5 py-2.5 border-[1.5px] border-tan rounded-lg bg-cream text-espresso font-display text-[17px] outline-none focus:border-gold focus:bg-white transition-colors placeholder-espresso/30"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-[11px] font-medium tracking-widest uppercase text-espresso/45 mb-1.5">
              Content
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write your note here…"
              rows={6}
              className="w-full px-3.5 py-2.5 border-[1.5px] border-tan rounded-lg bg-cream text-espresso text-[14px] leading-relaxed outline-none focus:border-gold focus:bg-white transition-colors resize-y placeholder-espresso/30 font-body"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-[11px] font-medium tracking-widest uppercase text-espresso/45 mb-1.5">
              Tags
            </label>
            <TagsInput tags={tags} onChange={setTags} />
            <p className="text-[11px] text-espresso/35 mt-1.5">
              Press Enter or comma to add a tag
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-2.5 justify-end pt-1">
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-full border-[1.5px] border-tan text-espresso/60 text-[13px] font-medium hover:bg-parchment hover:text-espresso transition-all font-body"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2 rounded-full bg-espresso text-gold text-[13px] font-medium hover:bg-amber hover:text-white transition-all hover:-translate-y-0.5 font-body"
            >
              {note ? "Save Changes" : "Create Note"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
