import { Suspense } from "react";
import { columns, type ProductTableType } from "./columns";
import { DataTable } from "./data-table";

async function getData(): Promise<{ products: ProductTableType[] }> {
  const response = await fetch(`${process.env.DUMMY_BASE_URL}/products`);

  const data = await response.json();
  return data;
}

async function ProductTableContent() {
  const data = await getData();

  return <DataTable columns={columns} data={data?.products ?? []} />;
}

export default function ProductTablePage() {
  return (
    <div className="container mx-auto py-10">
      <Suspense fallback={<p className="text-sm text-muted-foreground">Loading products...</p>}>
        <ProductTableContent />
      </Suspense>
    </div>
  );
}