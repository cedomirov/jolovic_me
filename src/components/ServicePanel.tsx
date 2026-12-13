"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronIcon } from "./icons";

/**
 * One service card. On phones the bullet list folds away behind a tap so the
 * page stays short; from the desktop layout up the list is always shown. The
 * list stays in the page either way, so search engines read all of it.
 */
export function ServicePanel({
  heading,
  sub,
  list,
  tint,
  defaultOpen = false,
}: {
  heading: ReactNode;
  sub: ReactNode;
  list: ReactNode;
  tint: string;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className={`rounded-[28px] px-[18px] pt-5 pb-[22px] lg:px-6 lg:pt-7 lg:pb-[30px] ${tint}`}>
      <h3 className="hidden items-center gap-3.5 px-1 lg:flex">{heading}</h3>
      <h3 className="lg:hidden">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center gap-3.5 rounded-2xl px-1 text-left"
        >
          {heading}
          <span className="ml-auto grid size-9 shrink-0 place-items-center rounded-full border-2 border-ink bg-white">
            <ChevronIcon className={`size-[18px] transition-transform ${open ? "rotate-180" : ""}`} />
          </span>
        </button>
      </h3>
      {sub}
      <div id={id} className={open ? "" : "hidden lg:block"}>
        {list}
      </div>
    </div>
  );
}
