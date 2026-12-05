"use client";
import React, { useEffect, useRef, useState } from "react";
import { Bold, Italic, Underline } from "lucide-react";

export default function RichTextEditor({ value, onChange, placeholder, minHeight = 96 }) {
  const ref = useRef(null);
  const [focused, setFocused] = useState(false);
  const [active, setActive] = useState({ bold: false, italic: false, underline: false });

  // Set the initial value only once so the cursor does not jump while typing
  useEffect(() => {
    if (ref.current) ref.current.innerHTML = value || "";
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const refreshActive = () =>
    setActive({
      bold: document.queryCommandState("bold"),
      italic: document.queryCommandState("italic"),
      underline: document.queryCommandState("underline"),
    });

  const emit = () => {
    let html = ref.current.innerHTML;
    if (html === "<br>") {
      html = "";
      ref.current.innerHTML = "";
    }
    onChange(html);
  };

  const exec = (cmd) => {
    ref.current.focus();
    document.execCommand(cmd);
    emit();
    refreshActive();
  };

  const tool = (cmd, Icon, label, on) => (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={on}
      onMouseDown={(e) => e.preventDefault()} // keep the text selection
      onTouchStart={(e) => e.preventDefault()} // keep the selection on mobile
      onClick={() => exec(cmd)}
     className={`flex h-9 w-9 items-center justify-center rounded border transition-colors sm:h-8 sm:w-8 ${
  on
    ? "border-brand-brown bg-brand-brown text-white"
    : "border-line bg-white text-[#222] hover:bg-surface"
}`}
    >
      <Icon size={14} />
    </button>
  );

  return (
    <div
      className="w-full space-y-2"
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
    >
      {focused && (
        <div className="flex flex-wrap items-center gap-1.5">
          {tool("bold", Bold, "Bold", active.bold)}
          {tool("italic", Italic, "Italic", active.italic)}
          {tool("underline", Underline, "Underline", active.underline)}
        </div>
      )}

      <div
        ref={ref}
        contentEditable
        suppressContentEditableWarning
        data-placeholder={placeholder}
        onInput={emit}
        onKeyUp={refreshActive}
        onMouseUp={refreshActive}
        onTouchEnd={refreshActive}
        onPaste={(e) => {
          e.preventDefault(); // paste as plain text only
          document.execCommand("insertText", false, e.clipboardData.getData("text/plain"));
        }}
        style={{ minHeight }}
        className="w-full max-w-full overflow-y-auto whitespace-pre-wrap break-words rounded-md border border-line bg-white px-3 py-2 text-xs outline-none focus:border-brand empty:before:text-[#00000066] empty:before:content-[attr(data-placeholder)]"
      />
    </div>
  );
}