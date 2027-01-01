"use client";

import { useState } from "react";

// Shows the first few items; a button reveals or hides the rest.
export const ExpandableList: React.FC<{
  items: React.ReactNode[];
  initial: number;
  className?: string;
  showAllLabel: string;
  showLessLabel: string;
}> = ({ items, initial, className, showAllLabel, showLessLabel }) => {
  const [open, setOpen] = useState(false);
  const hidden = items.length - initial;

  return (
    <>
      <div className={className}>{open ? items : items.slice(0, initial)}</div>
      {hidden > 0 && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="mx-auto mt-6 block py-2 font-display text-[15px] underline decoration-signal decoration-2 underline-offset-[6px] transition-opacity hover:opacity-60"
        >
          {open ? showLessLabel : `${showAllLabel} (${items.length})`}
        </button>
      )}
    </>
  );
};
