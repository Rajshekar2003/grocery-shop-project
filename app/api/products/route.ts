import { NextResponse } from "next/server"
import { db } from "@/lib/mock-db"
import type { Product } from "@/lib/types"

export async function GET() {
  return NextResponse.json(db.listProducts())
}

export async function POST(req: Request) {
  const body = (await req.json()) as Omit<Product, "id">
  if (!body.name || !body.sku) {
    return new NextResponse("Missing required fields", { status: 400 })
  }
  const created = db.addProduct({
    name: body.name,
    sku: body.sku,
    category: body.category || "Uncategorized",
    brand: body.brand || "Unbranded",
    purchasePrice: Number(body.purchasePrice) || 0,
    sellingPrice: Number(body.sellingPrice) || 0,
  })
  return NextResponse.json(created, { status: 201 })
}
