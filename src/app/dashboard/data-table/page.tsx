import { columns, type ProductTableType } from "./columns";
import { DataTable } from "./data-table";

async function getData(): Promise<{ products: ProductTableType[] }> {
  const response = await fetch(`${process.env.DUMMY_BASE_URL}/products`);

  const data = await response.json();
  return data;
}

export default async function ProductTablePage() {
    const data = await getData()
    console.log(`-----> Data table here : `, data)

  return (
    <div className="container mx-auto py-10">
        <DataTable columns={columns} data={data?.products} />
    </div>
  );
}