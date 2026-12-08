import { NextRequest, NextResponse } from "next/server";

export async function GET(
  req: NextRequest,
  {
    params,
  }: {
    params: Promise<{ proId: string }>;
  }
) {
  const { proId } = await params;

  const response = await fetch(`${process.env.DUMMY_BASE_URL}/products/${proId}`);

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  const product = await response.json();

  return NextResponse.json(product);
}

export async function PUT(
  req: NextRequest,
  {
    params,
  }: {
    params: Promise<{ proId: string }>;
  }
) {
  try {
    const { proId } = await params;
    const body = await req.json();

    const response = await fetch(`${process.env.DUMMY_BASE_URL}/products/${proId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const updatedProduct = await response.json();
    return NextResponse.json(updatedProduct, { status: response.status });
  } catch (error) {
    console.error("Failed to update product:", error);
    return NextResponse.json(
      { error: "Failed to update product" },
      { status: 500 }
    );
  }
}
