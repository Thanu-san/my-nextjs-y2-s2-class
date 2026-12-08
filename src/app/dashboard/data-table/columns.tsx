"use client";

import Image from "next/image";
import { createColumnHelper } from "@tanstack/react-table";

import { type DataTableFeatures } from "./data-table-features";

// sku, title, price, category, images, stock
export type ProductTableType = {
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
    header: "Name",
  }),
    columnHelper.accessor("price", {
    header: "Price",
    cell: ({ row }) => <span>{row.original.price.toFixed(2)} $</span>,
  }),
  columnHelper.accessor("category", {
    header: "Category",
  }),

  columnHelper.accessor("stock", {
    header: "StockQty",
  }),
]);
