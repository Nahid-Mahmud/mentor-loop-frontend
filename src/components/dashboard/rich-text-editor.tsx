"use client";

import { useEffect, useEffectEvent, useRef, type RefObject } from "react";
import { Jodit } from "jodit";
// Jodit's main file leaves these plugins out.
import "jodit/esm/plugins/clean-html/clean-html.js";
import "jodit/esm/plugins/paste/paste.js";
import "jodit/esm/plugins/select/select.js";
import "jodit/esm/plugins/select-cells/select-cells.js";
import "jodit/es2021/jodit.min.css";

type RichTextEditorProps = {
  /**
   * HTML. Read when the editor starts, and again when Next.js shows a hidden page again.
   * Later changes are ignored: React can be behind fast typing, and would remove letters.
   */
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  /** Gives the parent the editable element, for example to focus it. */
  editorRef: RefObject<HTMLElement | null>;
  labelId: string;
  minHeight: number;
  describedBy?: string;
  isInvalid: boolean;
};

/** Jodit needs the browser, so load this file with `next/dynamic` and `ssr: false`. */
export default function RichTextEditor({
  value,
  onChange,
  onBlur,
  editorRef,
  labelId,
  minHeight,
  describedBy,
  isInvalid,
}: RichTextEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const joditRef = useRef<Jodit | null>(null);

  // These always see the latest props, so the effect below does not need to run again.
  const getValue = useEffectEvent(() => value);
  const handleChange = useEffectEvent((html: string) => onChange(html));
  const handleBlur = useEffectEvent(() => onBlur());

  useEffect(() => {
    if (!textareaRef.current) return;

    const jodit = Jodit.make(textareaRef.current, {
      buttons: [
        "paragraph",
        "bold",
        "italic",
        "underline",
        "ul",
        "ol",
        "link",
        "table",
        "undo",
        "redo",
        "eraser",
      ],
      controls: {
        paragraph: { list: Jodit.atom({ p: "Paragraph", h3: "Heading" }) },
        // Without this, each list button also opens a menu of bullet styles.
        ul: { list: undefined },
        ol: { list: undefined },
      },
      // The menu for a table cell, without colors and alignment, which are not saved.
      popup: {
        cells: Jodit.atom([
          "addcolumn",
          "addrow",
          "headerrow",
          "merge",
          "splitv",
          "deleteTable",
        ]),
      },
      table: {
        selectionCellStyle: "border: 1px solid var(--primary) !important;",
      },
      toolbarAdaptive: false,
      toolbarButtonSize: window.matchMedia("(pointer: coarse)").matches
        ? "large"
        : "middle",
      editorClassName: "prose max-w-none",
      language: "en",
      minHeight,
      placeholder: "",
      tabIndex: 0,
      statusbar: false,
      // Pasted text keeps headings, lists and links, but not its colors and fonts.
      askBeforePasteHTML: false,
      askBeforePasteFromWord: false,
      defaultActionOnPaste: "insert_clear_html",
      defaultActionOnPasteFromWord: "insert_clear_html",
      link: {
        noFollowCheckbox: false,
        openInNewTabCheckbox: false,
        // Hides the "Class name" field.
        modeClassName: undefined,
      },
    });

    jodit.value = getValue();
    jodit.events.on("change", (html: string) => handleChange(html));
    // Jodit reports typing with a short delay. Without this, a click on Save right after typing
    // would send the text without the last letters.
    jodit.editor.addEventListener("focusout", () => {
      handleChange(jodit.value);
      handleBlur();
    });
    jodit.editor.setAttribute("role", "textbox");
    jodit.editor.setAttribute("aria-multiline", "true");
    joditRef.current = jodit;
    editorRef.current = jodit.editor;

    return () => {
      jodit.destruct();
      joditRef.current = null;
      editorRef.current = null;
    };
  }, [editorRef, minHeight]);

  useEffect(() => {
    const editor = joditRef.current?.editor;
    if (!editor) return;
    editor.setAttribute("aria-labelledby", labelId);
    editor.setAttribute("aria-invalid", String(isInvalid));
    if (describedBy) editor.setAttribute("aria-describedby", describedBy);
    else editor.removeAttribute("aria-describedby");
  }, [labelId, describedBy, isInvalid]);

  return (
    <div
      data-invalid={isInvalid}
      className="overflow-hidden rounded-lg border border-input focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 data-[invalid=true]:border-destructive data-[invalid=true]:ring-3 data-[invalid=true]:ring-destructive/20"
    >
      <textarea ref={textareaRef} hidden />
    </div>
  );
}
