import React from "react";

export default function EmptyState({ icon, title, subtitle }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-espresso/40">
      <div className="text-5xl mb-4 opacity-40">{icon}</div>
      <h3 className="font-display text-xl font-normal mb-2">{title}</h3>
      <p className="text-sm">{subtitle}</p>
    </div>
  );
}
