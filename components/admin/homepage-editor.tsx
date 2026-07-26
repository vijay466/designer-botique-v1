"use client";

import { useState, useTransition } from "react";
import { HomepageContent } from "@/types";
import { AdminPageHeader } from "@/components/admin/admin-ui";
import { MediaUploader } from "@/components/admin/media-uploader";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { saveHomepageAction } from "@/lib/actions/admin-actions";

export function HomepageEditor({ initial }: { initial: HomepageContent }) {
  const [content, setContent] = useState(initial);
  const [saved, setSaved] = useState(false);
  const [isPending, startTransition] = useTransition();

  const update = <K extends keyof HomepageContent>(key: K, value: HomepageContent[K]) =>
    setContent((prev) => ({ ...prev, [key]: value }));

  return (
    <>
      <AdminPageHeader
        title="Homepage Content"
        description="Edit the hero, marquee and designer spotlight shown on the homepage."
      />

      <form
        onSubmit={(e) => {
          e.preventDefault();
          startTransition(async () => {
            await saveHomepageAction(content);
            setSaved(true);
            setTimeout(() => setSaved(false), 2500);
          });
        }}
        className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]"
      >
        <div className="flex flex-col gap-6">
          <Field label="Hero Eyebrow">
            <Input value={content.heroEyebrow} onChange={(e) => update("heroEyebrow", e.target.value)} />
          </Field>
          <Field label="Hero Headline">
            <Textarea rows={2} value={content.heroHeadline} onChange={(e) => update("heroHeadline", e.target.value)} />
          </Field>
          <Field label="Hero Subline">
            <Textarea rows={3} value={content.heroSubline} onChange={(e) => update("heroSubline", e.target.value)} />
          </Field>
          <Field label="Marquee Words (comma separated)">
            <Input
              value={content.marqueeWords.join(", ")}
              onChange={(e) => update("marqueeWords", e.target.value.split(",").map((w) => w.trim()))}
            />
          </Field>
          <Field label="Designer Quote">
            <Textarea rows={3} value={content.designerQuote} onChange={(e) => update("designerQuote", e.target.value)} />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Designer Name">
              <Input value={content.designerName} onChange={(e) => update("designerName", e.target.value)} />
            </Field>
            <Field label="Designer Title">
              <Input value={content.designerTitle} onChange={(e) => update("designerTitle", e.target.value)} />
            </Field>
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="mt-2 w-fit bg-gold px-7 py-3.5 text-[12px] uppercase tracking-[0.1em] text-ink disabled:opacity-60"
          >
            {isPending ? "Saving…" : saved ? "Saved ✓" : "Save Changes"}
          </button>
        </div>

        <div>
          <MediaUploader label="Hero Banner" />
          <p className="mt-2 text-[11px] text-ink-soft">
            Uploads here are saved, but the homepage carousel currently reads from a separate set of
            hero slides — not this field yet. Ask to wire this uploader into the hero slides if you&apos;d
            like it to control the live carousel image directly.
          </p>
        </div>
      </form>
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <Label>{label}</Label>
      {children}
    </div>
  );
}
