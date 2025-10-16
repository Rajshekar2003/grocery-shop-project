import { NextResponse } from "next/server"
import { db } from "@/lib/mock-db"
import type { Product } from "@/lib/types"

type RouteContext = { params: { id: string } }

export async function PATCH(req: Request, ctx: RouteContext) {
  const id = ctx.params.id
  const body = (await req.json()) as Partial<Omit<Product, "id">>
  const updated = db.updateProduct(id, {
    name: body.name,
    sku: body.sku,
    category: body.category,
    brand: body.brand,
    purchasePrice: typeof body.purchasePrice === "number" ? body.purchasePrice : undefined,
    sellingPrice: typeof body.sellingPrice === "number" ? body.sellingPrice : undefined,
  })
  if (!updated) return new NextResponse("Product not found", { status: 404 })
  return NextResponse.json(updated)
}

export async function DELETE(_req: Request, ctx: RouteContext) {
  const id = ctx.params.id
  if (db.hasTransactions(id)) {
    return new NextResponse("Cannot delete product with existing purchases or sales", { status: 400 })
  }
  const ok = db.deleteProduct(id)
  if (!ok) return new NextResponse("Product not found", { status: 404 })
  return new NextResponse(null, { status: 204 })
}
