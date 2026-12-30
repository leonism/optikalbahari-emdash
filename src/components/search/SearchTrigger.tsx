import * as React from "react";
import { Kbd, KbdGroup } from "@/components/ui/kbd";

export default function SearchTrigger() {
  return (
    <button
      type="button"
      id="search-trigger"
      className="search-trigger search-trigger--desktop"
      aria-label="Buka pencarian (Ctrl+K)"
      aria-haspopup="dialog"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
      <span className="search-trigger-label">Cari...</span>
      <KbdGroup className="search-trigger-kbd">
        <Kbd id="search-kbd-mod">Ctrl</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </button>
  );
}
