import { NextResponse } from "next/server"
import { db } from "@/lib/mock-db"
import type { Sale } from "@/lib/types"

export async function GET() {
  return NextResponse.json(db.listSales())
}

export async function POST(req: Request) {
  const body = (await req.json()) as Omit<Sale, "id">
  const qty = Number(body.quantity)
  const price = Number(body.unitPrice)
  if (!body.productId || !qty || qty <= 0 || price < 0) {
    return new NextResponse("Invalid sale payload", { status: 400 })
  }
  const available = db.getStock(body.productId)
  if (qty > available) {
    return new NextResponse("Insufficient stock for this sale", { status: 400 })
  }
  const created = db.addSale({
    productId: body.productId,
    quantity: qty,
    unitPrice: price,
    date: body.date || new Date().toISOString(),
  })
  return NextResponse.json(created, { status: 201 })
}
