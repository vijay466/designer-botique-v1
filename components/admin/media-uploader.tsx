"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { UploadCloud, X, GripVertical, ImageIcon, Video, AlertCircle, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

export interface StagedFile {
  id: string;
  name: string;
  type: "image" | "video";
  /** Instant local preview while uploading; swapped for the persisted
   *  server URL (from /api/upload) once the upload finishes. */
  previewUrl: string;
  status: "uploading" | "done" | "error";
  errorMessage?: string;
  /** Kept so failed/replaced uploads can be retried without re-picking the file. */
  file?: File;
}

const MAX_FILE_MB = 15;
const ACCEPTED_PREFIXES = ["image/", "video/"];

async function uploadToServer(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  const res = await fetch("/api/upload", { method: "POST", body: formData });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? "Upload failed");
  }
  const { url } = (await res.json()) as { url: string };
  return url;
}

/**
 * Drag & drop uploader. Files are staged immediately with a local blob:
 * preview, then uploaded for real to `/api/upload`, which writes them to
 * `/public/uploads` and returns a persistent URL. That URL replaces the
 * blob: preview once the upload finishes, which is what lets the image
 * survive a reload and be saved by a consuming component (Gallery Manager,
 * Products Table) via a server action.
 */
export function MediaUploader({
  label = "Upload media",
  files: controlledFiles,
  onFilesChange,
}: {
  label?: string;
  files?: StagedFile[];
  onFilesChange?: (files: StagedFile[]) => void;
}) {
  const [internalFiles, setInternalFiles] = useState<StagedFile[]>([]);
  const files = controlledFiles ?? internalFiles;
  const filesRef = useRef(files);
  filesRef.current = files;

  const setFiles = useCallback(
    (updater: (prev: StagedFile[]) => StagedFile[]) => {
      const next = updater(filesRef.current);
      filesRef.current = next;
      if (onFilesChange) onFilesChange(next);
      else setInternalFiles(next);
    },
    [onFilesChange]
  );

  const [dragging, setDragging] = useState(false);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const replaceInputRef = useRef<HTMLInputElement>(null);
  const replaceTargetId = useRef<string | null>(null);
  const inputId = useId();

  // Revoke any still-blob: preview URLs on unmount to avoid leaking memory.
  useEffect(() => {
    return () => {
      filesRef.current.forEach((f) => {
        if (f.previewUrl.startsWith("blob:")) URL.revokeObjectURL(f.previewUrl);
      });
    };
  }, []);

  const validate = (f: File): string | null => {
    if (!ACCEPTED_PREFIXES.some((p) => f.type.startsWith(p))) return "Unsupported file type";
    if (f.size > MAX_FILE_MB * 1024 * 1024) return `Over ${MAX_FILE_MB}MB limit`;
    return null;
  };

  const runUpload = useCallback(
    async (id: string, file: File) => {
      try {
        const url = await uploadToServer(file);
        setFiles((prev) =>
          prev.map((f) => {
            if (f.id !== id) return f;
            if (f.previewUrl.startsWith("blob:")) URL.revokeObjectURL(f.previewUrl);
            return { ...f, status: "done", previewUrl: url };
          })
        );
      } catch (err) {
        setFiles((prev) =>
          prev.map((f) =>
            f.id === id
              ? { ...f, status: "error", errorMessage: err instanceof Error ? err.message : "Upload failed" }
              : f
          )
        );
      }
    },
    [setFiles]
  );

  const handleFiles = useCallback(
    (fileList: FileList | null) => {
      if (!fileList) return;
      const staged: StagedFile[] = Array.from(fileList).map((f) => {
        const error = validate(f);
        return {
          id: `${f.name}-${f.lastModified}-${Math.random().toString(36).slice(2, 7)}`,
          name: f.name,
          type: f.type.startsWith("video") ? "video" : "image",
          previewUrl: URL.createObjectURL(f),
          status: error ? "error" : "uploading",
          errorMessage: error ?? undefined,
          file: f,
        };
      });
      setFiles((prev) => [...staged, ...prev]);
      staged.filter((f) => f.status === "uploading").forEach((f) => runUpload(f.id, f.file as File));
    },
    [setFiles, runUpload]
  );

  const handleReplace = useCallback(
    (fileList: FileList | null) => {
      const targetId = replaceTargetId.current;
      const file = fileList?.[0];
      if (!file || !targetId) return;
      const error = validate(file);
      const previewUrl = URL.createObjectURL(file);
      setFiles((prev) =>
        prev.map((f) =>
          f.id === targetId
            ? {
                ...f,
                name: file.name,
                type: file.type.startsWith("video") ? "video" : "image",
                previewUrl,
                status: error ? "error" : "uploading",
                errorMessage: error ?? undefined,
                file,
              }
            : f
        )
      );
      if (!error) runUpload(targetId, file);
    },
    [setFiles, runUpload]
  );

  const remove = (id: string) =>
    setFiles((prev) => {
      const target = prev.find((f) => f.id === id);
      if (target?.previewUrl.startsWith("blob:")) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((f) => f.id !== id);
    });

  const retry = (id: string) => {
    const target = filesRef.current.find((f) => f.id === id);
    if (!target?.file) return;
    setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, status: "uploading", errorMessage: undefined } : f)));
    runUpload(id, target.file);
  };

  const reorder = (from: number, to: number) => {
    setFiles((prev) => {
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
  };

  return (
    <div>
      <div className="eyebrow mb-2">{label}</div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={cn(
          "flex flex-col items-center justify-center gap-2 border border-dashed px-6 py-10 text-center transition-colors",
          dragging ? "border-gold bg-blush/30" : "border-ink/20"
        )}
      >
        <UploadCloud className="h-6 w-6 text-ink-soft" strokeWidth={1.4} />
        <p className="text-[13px] text-ink-soft">Drag &amp; drop images or videos, or</p>
        <label htmlFor={inputId} className="cursor-pointer text-[12px] uppercase tracking-[0.08em] text-rose underline underline-offset-4">
          browse files
          <input
            id={inputId}
            type="file"
            multiple
            accept="image/*,video/*"
            className="hidden"
            onChange={(e) => {
              handleFiles(e.target.files);
              e.target.value = "";
            }}
          />
        </label>
        <p className="text-[11px] text-ink-soft/70">JPG, PNG, WEBP or MP4 — up to {MAX_FILE_MB}MB each</p>
      </div>

      {/* Hidden input used for the per-item "replace" action */}
      <input
        ref={replaceInputRef}
        type="file"
        accept="image/*,video/*"
        className="hidden"
        onChange={(e) => {
          handleReplace(e.target.files);
          e.target.value = "";
        }}
      />

      {files.length > 0 && (
        <ul className="mt-4 flex flex-col gap-2">
          {files.map((f, i) => (
            <li
              key={f.id}
              draggable
              onDragStart={() => setDragIndex(i)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                if (dragIndex !== null && dragIndex !== i) reorder(dragIndex, i);
                setDragIndex(null);
              }}
              className={cn(
                "flex items-center gap-3 border px-3 py-2.5 transition-colors",
                f.status === "error" ? "border-red-300 bg-red-50" : "border-ink/10"
              )}
            >
              <GripVertical className="h-4 w-4 shrink-0 cursor-grab text-ink-soft/50" />

              <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-sm bg-ink/5">
                {f.type === "image" ? (
                  // Local blob: previews (and even the final /uploads/ URL here)
                  // are simplest to render with a plain <img> in this small thumbnail.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={f.previewUrl} alt="" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <Video className="h-4 w-4 text-ink-soft" />
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  {f.type === "image" ? (
                    <ImageIcon className="h-3.5 w-3.5 shrink-0 text-ink-soft" />
                  ) : (
                    <Video className="h-3.5 w-3.5 shrink-0 text-ink-soft" />
                  )}
                  <span className="truncate text-[13px]">{f.name}</span>
                </div>
                {f.status === "uploading" && (
                  <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-ink/10">
                    <div className="h-full w-1/2 animate-[uploadProgress_1s_ease-in-out_infinite] bg-gold" />
                  </div>
                )}
                {f.status === "error" && (
                  <div className="mt-1 flex items-center gap-1 text-[11px] text-red-600">
                    <AlertCircle className="h-3 w-3" /> {f.errorMessage ?? "Upload failed"}
                  </div>
                )}
                {f.status === "done" && (
                  <div className="mt-1 text-[11px] text-ink-soft/70">Saved</div>
                )}
              </div>

              {f.status === "error" && (
                <button
                  type="button"
                  onClick={() => retry(f.id)}
                  aria-label={`Retry ${f.name}`}
                  className="text-ink-soft transition-colors hover:text-gold"
                >
                  <RefreshCw className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  replaceTargetId.current = f.id;
                  replaceInputRef.current?.click();
                }}
                className="text-[11px] uppercase tracking-[0.06em] text-ink-soft underline underline-offset-4 hover:text-rose"
              >
                Replace
              </button>
              <button
                type="button"
                onClick={() => remove(f.id)}
                aria-label={`Remove ${f.name}`}
                className="text-ink-soft transition-colors hover:text-rose"
              >
                <X className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
