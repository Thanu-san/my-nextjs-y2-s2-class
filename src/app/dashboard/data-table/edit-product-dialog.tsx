"use client";

import * as React from "react";
import { Pencil } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { type ProductTableType } from "./columns";

interface EditProductDialogProps {
  product: ProductTableType;
  onUpdate?: (updated: ProductTableType) => void;
}

export function EditProductDialog({ product, onUpdate }: EditProductDialogProps) {
  const [open, setOpen] = React.useState(false);
  const [isSaving, setIsSaving] = React.useState(false);
  const [error, setError] = React.useState("");
  const [formState, setFormState] = React.useState({
    title: product.title,
    price: String(product.price),
    category: product.category,
    stock: String(product.stock),
    sku: product.sku,
  });

  React.useEffect(() => {
    if (open) {
      setFormState({
        title: product.title,
        price: String(product.price),
        category: product.category,
        stock: String(product.stock),
        sku: product.sku,
      });
      setError("");
    }
  }, [open, product]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setError("");

    const payload: ProductTableType = {
      ...product,
      title: formState.title,
      price: Number(formState.price),
      category: formState.category,
      stock: Number(formState.stock),
      sku: formState.sku,
    };

    try {
      if (product.id !== undefined) {
        const response = await fetch(`/api/products/${product.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: payload.title,
            price: payload.price,
            category: payload.category,
            stock: payload.stock,
            sku: payload.sku,
          }),
        });

        if (!response.ok) {
          throw new Error("Failed to update product");
        }
      }

      onUpdate?.(payload);
      setOpen(false);
    } catch (err) {
      console.error(err);
      setError("Failed to update product. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="outline" size="sm" />}>
        <Pencil className="mr-1.5 h-3.5 w-3.5" />
        Edit
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Product</DialogTitle>
          <DialogDescription>
            Update product details and save changes.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={`edit-title-${product.sku}`}>Name</Label>
            <Input
              id={`edit-title-${product.sku}`}
              value={formState.title}
              onChange={(e) =>
                setFormState((prev) => ({ ...prev, title: e.target.value }))
              }
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor={`edit-price-${product.sku}`}>Price ($)</Label>
              <Input
                id={`edit-price-${product.sku}`}
                type="number"
                step="0.01"
                min="0"
                value={formState.price}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, price: e.target.value }))
                }
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor={`edit-stock-${product.sku}`}>Stock</Label>
              <Input
                id={`edit-stock-${product.sku}`}
                type="number"
                min="0"
                value={formState.stock}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, stock: e.target.value }))
                }
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor={`edit-category-${product.sku}`}>Category</Label>
              <Input
                id={`edit-category-${product.sku}`}
                value={formState.category}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, category: e.target.value }))
                }
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor={`edit-sku-${product.sku}`}>SKU</Label>
              <Input
                id={`edit-sku-${product.sku}`}
                value={formState.sku}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, sku: e.target.value }))
                }
                required
              />
            </div>
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={isSaving}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSaving}>
              {isSaving ? "Saving..." : "Save changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
