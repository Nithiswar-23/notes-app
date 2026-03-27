import React from "react";
import { tagColorClass } from "../utils/helpers";

export default function TagPill({ tag, removable, onRemove, size = "sm" }) {
  const colorClass = tagColorClass(tag);
  const sizeClass = size === "sm" ? "text-[10px] px-2 py-0.5" : "text-[11px] px-2.5 py-1";

  return (
    <span className={`inline-flex items-center gap-1 rounded-full font-medium ${colorClass} ${sizeClass}`}>
      {tag}
      {removable && (
        <button
          onClick={(e) => { e.stopPropagation(); onRemove(tag); }}
          className="opacity-60 hover:opacity-100 leading-none text-xs"
        >
          ×
        </button>
      )}
    </span>
  );
}
