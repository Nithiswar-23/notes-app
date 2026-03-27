import React from "react";

export default function Topbar({
  title,
  search,
  onSearchChange,
  onCreateClick,
  showCreate,
  showEmptyTrash,
  onEmptyTrash,
}) {
  return (
    <div className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-tan px-8 py-4 flex items-center gap-4">
      <h1 className="font-display text-[20px] font-bold text-espresso min-w-[110px]">
        {title}
      </h1>

      {/* Search */}
      <div className="relative flex-1 max-w-md">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-espresso/35 text-sm">
          🔍
        </span>
        <input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search notes…"
          className="w-full pl-9 pr-4 py-2 rounded-full border-[1.5px] border-tan bg-cream text-espresso text-[13.5px] outline-none focus:border-gold focus:bg-white transition-colors placeholder-espresso/35 font-body"
        />
      </div>

      {/* Right actions */}
      {showCreate && (
        <button
          onClick={onCreateClick}
          className="flex items-center gap-2 px-5 py-2 rounded-full bg-espresso text-gold text-[13px] font-medium hover:bg-amber hover:text-white transition-all hover:-translate-y-0.5 whitespace-nowrap font-body"
        >
          <span className="text-[11px]">✦</span> New Note
        </button>
      )}

      {showEmptyTrash && (
        <button
          onClick={onEmptyTrash}
          className="px-5 py-2 rounded-full border-[1.5px] border-rust/30 text-rust text-[13px] font-medium hover:bg-rust/8 transition-all whitespace-nowrap font-body"
        >
          Empty Trash
        </button>
      )}
    </div>
  );
}
