import { NextResponse } from "next/server"
import { db } from "@/lib/mock-db"
import type { Purchase } from "@/lib/types"

export async function GET() {
  return NextResponse.json(db.listPurchases())
}

export async function POST(req: Request) {
  const body = (await req.json()) as Omit<Purchase, "id">
  const qty = Number(body.quantity)
  const cost = Number(body.unitCost)
  if (!body.productId || !qty || qty <= 0 || !cost || cost <= 0) {
    return new NextResponse("Invalid purchase payload", { status: 400 })
  }
  const created = db.addPurchase({
    productId: body.productId,
    quantity: qty,
    unitCost: cost,
    date: body.date || new Date().toISOString(),
  })
  return NextResponse.json(created, { status: 201 })
}
