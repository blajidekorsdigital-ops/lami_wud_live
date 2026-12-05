"use client";
import React, { useState } from "react";
import { Search } from "lucide-react";

export default function SearchBar({ onSearch, placeholder = "Search here..." }) {
  const [value, setValue] = useState("");

  return (
    <div className="flex items-stretch overflow-hidden rounded-lg border border-line">
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch(value)}
        placeholder={placeholder}
        className="min-w-0 flex-1 px-4 py-3 text-xs outline-none"
      />
      <button
        onClick={() => onSearch(value)}
        className="flex items-center gap-2 bg-brand px-8 text-xs font-medium text-white transition-opacity hover:opacity-90"
      >
        <Search size={13} />
        <span className="hidden sm:inline">Search</span>
      </button>
    </div>
  );
}