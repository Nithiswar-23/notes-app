import React, { useState } from "react";
import TagPill from "./TagPill";

export default function TagsInput({ tags, onChange }) {
  const [input, setInput] = useState("");

  const addTag = () => {
    const val = input.trim().toLowerCase().replace(/\s+/g, "-");
    if (val && !tags.includes(val)) {
      onChange([...tags, val]);
    }
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag();
    }
    if (e.key === "Backspace" && !input && tags.length) {
      onChange(tags.slice(0, -1));
    }
  };

  const removeTag = (tag) => onChange(tags.filter((t) => t !== tag));

  return (
    <div
      className="flex flex-wrap items-center gap-1.5 px-3 py-2 border-[1.5px] border-tan rounded-lg bg-cream min-h-[44px] cursor-text focus-within:border-gold focus-within:bg-white transition-colors"
      onClick={(e) => e.currentTarget.querySelector("input").focus()}
    >
      {tags.map((tag) => (
        <TagPill key={tag} tag={tag} removable onRemove={removeTag} />
      ))}
      <input
        className="flex-1 min-w-[100px] bg-transparent outline-none text-[13px] text-espresso placeholder-espresso/35 font-body"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={addTag}
        placeholder={tags.length ? "" : "Add tag, press Enter…"}
      />
    </div>
  );
}
