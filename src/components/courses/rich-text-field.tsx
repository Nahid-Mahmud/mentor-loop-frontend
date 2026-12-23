"use client";

import {
  useImperativeHandle,
  useRef,
  useState,
  useTransition,
  type Ref,
} from "react";
import dynamic from "next/dynamic";
import { flushSync } from "react-dom";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldTitle,
} from "@/components/ui/field";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { previewHtml } from "@/lib/courses/actions";
import { htmlToText } from "@/lib/format";

const RichTextEditor = dynamic(
  () => import("@/components/dashboard/rich-text-editor"),
  { ssr: false, loading: () => <Skeleton className="h-60" /> }
);

type RichTextFieldProps = {
  /** Starts the ids in this field, so two fields can be on one page. */
  id: string;
  label: string;
  help: string;
  /** The height of the empty text area, in pixels. */
  minHeight: number;
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  /** The form calls focus() on this when the field has an error. */
  ref: Ref<{ focus: () => void }>;
  error?: { message?: string };
};

/** A text editor with a preview that looks the same as the public course page. */
export function RichTextField({
  id,
  label,
  help,
  minHeight,
  value,
  onChange,
  onBlur,
  ref,
  error,
}: RichTextFieldProps) {
  const [tab, setTab] = useState("write");
  const [preview, setPreview] = useState<{ html?: string; error?: string }>({});
  const [isLoading, startTransition] = useTransition();
  const editorRef = useRef<HTMLElement>(null);

  useImperativeHandle(ref, () => ({
    focus() {
      // A hidden editor cannot take focus, so the Write tab must be on the page first.
      flushSync(() => setTab("write"));
      editorRef.current?.focus();
    },
  }));

  function handleTabChange(nextTab: string) {
    setTab(nextTab);
    if (nextTab !== "preview" || !htmlToText(value)) return;
    startTransition(async () => {
      try {
        setPreview(await previewHtml(value));
      } catch {
        setPreview({
          error: "The preview did not load. Go back to Write and try again.",
        });
      }
    });
  }

  let previewContent;
  if (!htmlToText(value)) {
    previewContent = (
      <p className="text-muted-foreground">Nothing to preview yet.</p>
    );
  } else if (isLoading) {
    previewContent = (
      <div role="status" className="flex flex-col gap-3">
        <span className="sr-only">Loading preview</span>
        <Skeleton className="h-5" />
        <Skeleton className="h-5" />
        <Skeleton className="h-5 w-2/3" />
      </div>
    );
  } else if (preview.error) {
    previewContent = <p className="text-destructive">{preview.error}</p>;
  } else {
    previewContent = (
      <div
        className="prose max-w-none"
        // The server cleaned this HTML.
        dangerouslySetInnerHTML={{ __html: preview.html ?? "" }}
      />
    );
  }

  return (
    <Field data-invalid={!!error}>
      <FieldTitle id={`${id}-label`}>{label}</FieldTitle>
      <Tabs value={tab} onValueChange={handleTabChange}>
        <TabsList className="h-9! pointer-coarse:h-12!">
          <TabsTrigger value="write" className="px-4">
            Write
          </TabsTrigger>
          <TabsTrigger value="preview" className="px-4">
            Preview
          </TabsTrigger>
        </TabsList>
        {/* keepMounted keeps the undo history while Preview is open. */}
        {/* The editor inside takes the keyboard focus, so the panel does not need its own stop. */}
        <TabsContent value="write" keepMounted tabIndex={-1}>
          <RichTextEditor
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            editorRef={editorRef}
            labelId={`${id}-label`}
            minHeight={minHeight}
            describedBy={error ? `${id}-error` : `${id}-help`}
            isInvalid={!!error}
          />
        </TabsContent>
        <TabsContent
          value="preview"
          className="min-h-60 rounded-lg border p-4 text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {previewContent}
        </TabsContent>
      </Tabs>
      {error ? (
        <FieldError id={`${id}-error`} errors={[error]} />
      ) : (
        <FieldDescription id={`${id}-help`}>{help}</FieldDescription>
      )}
    </Field>
  );
}
