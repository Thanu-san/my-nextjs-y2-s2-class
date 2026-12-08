"use client";

import Image from "next/image";
import { createColumnHelper } from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { type DataTableFeatures } from "./data-table-features";
import { EditProductDialog } from "./edit-product-dialog";

// sku, title, price, category, images, stock
export type ProductTableType = {
  id?: number;
  sku: string;
  title: string;
  price: number;
  category: string;
  images: string[];
  stock: number;
};

// Use `accessor` for data columns and `display` for columns without one.
const columnHelper = createColumnHelper<DataTableFeatures, ProductTableType>();

export const columns = columnHelper.columns([
  columnHelper.display({
    id: "select",
    header: ({ table }) => (
      <input
        type="checkbox"
        aria-label="Select all"
        className="h-4 w-4 rounded border-input accent-primary cursor-pointer"
        checked={table.getIsAllPageRowsSelected()}
        ref={(el) => {
          if (el) {
            el.indeterminate =
              !table.getIsAllPageRowsSelected() &&
              table.getIsSomePageRowsSelected();
          }
        }}
        onChange={(e) => table.toggleAllPageRowsSelected(e.target.checked)}
      />
    ),
    cell: ({ row }) => (
      <input
        type="checkbox"
        aria-label="Select row"
        className="h-4 w-4 rounded border-input accent-primary cursor-pointer"
        checked={row.getIsSelected()}
        onChange={(e) => row.toggleSelected(e.target.checked)}
      />
    ),
    enableSorting: false,
    enableHiding: false,
  }),
  columnHelper.accessor("sku", {
    header: "SKU",
  }),
  columnHelper.accessor("images", {
    header: "Image",
    cell: ({ row }) => {
      const imageUrl = row.original.images?.[0];
      return (
        <Image
          src={imageUrl}
          alt={row.original.title}
          width={40}
          height={40}
          className="h-10 w-10 rounded-md object-cover"
        />
      );
    },
  }),
  columnHelper.accessor("title", {
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Name
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
  }),
  columnHelper.accessor("price", {
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Price
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => <span>{row.original.price.toFixed(2)} $</span>,
  }),
  columnHelper.accessor("category", {
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Category
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
  }),

  columnHelper.accessor("stock", {
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        StockQty
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
  }),
  columnHelper.display({
    id: "actions",
    header: "Actions",
    cell: ({ row, table }) => {
      const meta = table.options.meta as
        | { updateRow?: (index: number, updated: ProductTableType) => void }
        | undefined;
      return (
        <EditProductDialog
          product={row.original}
          onUpdate={(updated) => meta?.updateRow?.(row.index, updated)}
        />
      );
    },
    enableSorting: false,
    enableHiding: false,
  }),
]);
