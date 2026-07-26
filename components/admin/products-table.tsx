"use client";

import { useState, useTransition, FormEvent } from "react";
import Image from "next/image";
import { Plus, Trash2, X } from "lucide-react";
import { Product } from "@/types";
import { Table, Th, Td } from "@/components/admin/admin-ui";
import { MediaUploader, StagedFile } from "@/components/admin/media-uploader";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createProductAction, deleteProductAction } from "@/lib/actions/admin-actions";

export function ProductsTable({ initialProducts }: { initialProducts: Product[] }) {
  const [products, setProducts] = useState(initialProducts);
  const [panelOpen, setPanelOpen] = useState(false);
  const [staged, setStaged] = useState<StagedFile[]>([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [fabric, setFabric] = useState("");
  const [isPending, startTransition] = useTransition();

  const remove = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    startTransition(async () => {
      await deleteProductAction(id);
    });
  };

  const resetForm = () => {
    setStaged([]);
    setName("");
    setCategory("");
    setFabric("");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (staged.some((f) => f.status === "uploading")) {
      window.alert("Hang on — one or more images are still uploading.");
      return;
    }

    const gallery = staged
      .filter((f) => f.status === "done")
      .map((f) => ({ id: f.id, url: f.previewUrl, alt: name || f.name, type: f.type }));

    if (gallery.length === 0) {
      window.alert("Add at least one photo before saving.");
      return;
    }

    const newProduct: Product = {
      id: `p-new-${Date.now()}`,
      slug: `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString(36)}`,
      name: name || "Untitled Product",
      collectionSlug: "festive-wear",
      category: category || "Uncategorized",
      occasion: "Festive",
      fabric: (fabric as Product["fabric"]) || "Cotton Silk",
      colors: [],
      description: "",
      customizationNotes: "",
      gallery,
      isNewArrival: true,
      isBestSeller: false,
      priceLabel: "On Enquiry",
    };

    setProducts((prev) => [newProduct, ...prev]);
    setPanelOpen(false);
    resetForm();
    startTransition(async () => {
      await createProductAction(newProduct);
    });
  };

  return (
    <>
      <div className="mb-5 flex justify-end">
        <button
          onClick={() => setPanelOpen(true)}
          className="flex items-center gap-2 bg-gold px-5 py-3 text-[12px] uppercase tracking-[0.08em] text-ink"
        >
          <Plus className="h-4 w-4" /> Add Product
        </button>
      </div>

      <Table>
        <thead>
          <tr>
            <Th>Product</Th>
            <Th>Collection</Th>
            <Th>Occasion</Th>
            <Th>Fabric</Th>
            <Th>Flags</Th>
            <Th className="text-right">Actions</Th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} className="hover:bg-blush/20">
              <Td>
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-10 shrink-0 overflow-hidden">
                    <Image
                      src={p.gallery[0].url}
                      alt={p.gallery[0].alt}
                      fill
                      sizes="40px"
                      unoptimized={p.gallery[0].url.startsWith("blob:")}
                      className="object-cover"
                    />
                  </div>
                  <span>{p.name}</span>
                </div>
              </Td>
              <Td className="capitalize">{p.collectionSlug.replace(/-/g, " ")}</Td>
              <Td>{p.occasion}</Td>
              <Td>{p.fabric}</Td>
              <Td>
                <div className="flex gap-1.5">
                  {p.isNewArrival && <span className="bg-gold px-2 py-0.5 text-[10px] uppercase text-ink">New</span>}
                  {p.isBestSeller && <span className="bg-ink px-2 py-0.5 text-[10px] uppercase text-gold-soft">Best</span>}
                </div>
              </Td>
              <Td className="text-right">
                <button
                  onClick={() => remove(p.id)}
                  aria-label={`Delete ${p.name}`}
                  className="text-ink-soft transition-colors hover:text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </Td>
            </tr>
          ))}
        </tbody>
      </Table>

      {panelOpen && (
        <div className="fixed inset-0 z-[200] flex justify-end bg-ink/50">
          <div className="h-full w-full max-w-md overflow-y-auto bg-ivory p-7">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="font-display text-2xl">Add Product</h3>
              <button
                onClick={() => {
                  setPanelOpen(false);
                  resetForm();
                }}
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <Label>Product Name</Label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Anaya Party Kurta Set"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <Label>Category</Label>
                  <Input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Lehenga" required />
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Fabric</Label>
                  <Input value={fabric} onChange={(e) => setFabric(e.target.value)} placeholder="Raw Silk" required />
                </div>
              </div>
              <MediaUploader label="Product Images & Videos" files={staged} onFilesChange={setStaged} />
              <button type="submit" disabled={isPending} className="mt-2 bg-gold py-3.5 text-[12px] uppercase tracking-[0.1em] text-ink disabled:opacity-60">
                {isPending ? "Saving…" : "Save Product"}
              </button>
              <p className="text-center text-[11px] text-ink-soft">
                Saved to the prototype's local data store — see the Zari homepage &amp; /products after saving.
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
