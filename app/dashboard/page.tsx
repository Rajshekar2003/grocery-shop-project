"use client"

import type React from "react"

import useSWR, { mutate } from "swr"
import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { jsonFetcher } from "@/lib/fetcher"
import type { ProductWithComputed, Product, Purchase, Sale } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

type TabKey = "products" | "purchases" | "sales" | "reports"

export default function DashboardPage() {
  const router = useRouter()
  const [tab, setTab] = useState<TabKey>("products")

  // Guarded route (mock): redirect to /login if no token
  useEffect(() => {
    const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null
    if (!token) router.replace("/login")
  }, [router])

  return (
    <>
      <main className="p-6 max-w-6xl mx-auto grid gap-6 app-bg min-h-dvh relative isolate overflow-hidden bg-popover text-popover-foreground text-left">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl text-balance font-semibold text-primary shadow-xl font-serif">{"Chandru Grocery "} </h1>
          <div className="flex items-center gap-2">
            <Button className="shadow-xl" variant="secondary" onClick={() => setTab("products")}>
              Products
            </Button>
            <Button className="shadow-xl" variant="secondary" onClick={() => setTab("purchases")}>
              Purchases
            </Button>
            <Button className="shadow-xl" variant="secondary" onClick={() => setTab("sales")}>
              Sales
            </Button>
            <Button className="shadow-xl" variant="secondary" onClick={() => setTab("reports")}>
              Reports
            </Button>
            <Button className="shadow-xl"
              variant="destructive"
              onClick={() => {
                localStorage.removeItem("auth_token")
                router.replace("/login")
              }}
            >
              Logout
            </Button>
          </div>
        </header>

        {tab === "products" && <ProductsSection />}
        {tab === "purchases" && <PurchasesSection />}
        {tab === "sales" && <SalesSection />}
        {tab === "reports" && <ReportsSection />}
      </main>
      <style jsx>{`
        @keyframes kenburns-soft {
          0%   { transform: scale(1.02); }
          100% { transform: scale(1.07); }
        }
        .app-bg::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          background-image:
            linear-gradient(to bottom, rgba(0,0,0,0.30), rgba(0,0,0,0.18)),
            url('/images/parchment-paper.jpg');
          background-size: cover;
          background-position: center;
          opacity: 0.28;
          transform-origin: center;
          animation: kenburns-soft 26s ease-in-out infinite alternate;
        }
      `}</style>
    </>
  )
}

function ProductsSection() {
  const { data, error, isLoading } = useSWR<ProductWithComputed[]>("/api/products", jsonFetcher)
  const [editing, setEditing] = useState<ProductWithComputed | null>(null)

  return (
    <section className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Products</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          {editing ? <ProductEditForm product={editing} onClose={() => setEditing(null)} /> : null}
          <ProductForm />
          {isLoading ? (
            <p>Loading...</p>
          ) : error ? (
            <p className="text-destructive">Failed to load products</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>SKU</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Brand</TableHead>
                  <TableHead className="text-right">Purchase</TableHead>
                  <TableHead className="text-right">Selling</TableHead>
                  <TableHead className="text-right">Stock</TableHead>
                  <TableHead className="text-right">Revenue</TableHead>
                  <TableHead className="text-right">Cost</TableHead>
                  <TableHead className="text-right">Profit</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell>{p.name}</TableCell>
                    <TableCell>{p.sku}</TableCell>
                    <TableCell>{p.category}</TableCell>
                    <TableCell>{p.brand}</TableCell>
                    <TableCell className="text-right">{p.purchasePrice.toFixed(2)}</TableCell>
                    <TableCell className="text-right">{p.sellingPrice.toFixed(2)}</TableCell>
                    <TableCell className="text-right">{p.stock}</TableCell>
                    <TableCell className="text-right">{p.revenue.toFixed(2)}</TableCell>
                    <TableCell className="text-right">{p.cost.toFixed(2)}</TableCell>
                    <TableCell className="text-right">{p.profit.toFixed(2)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button size="sm" variant="secondary" onClick={() => setEditing(p)}>
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={async () => {
                            const res = await fetch(`/api/products/${p.id}`, { method: "DELETE" })
                            if (!res.ok) {
                              const msg = await res.text()
                              alert(msg || "Failed to delete product")
                              return
                            }
                            await Promise.all([mutate("/api/products"), mutate("/api/reports")])
                          }}
                        >
                          Delete
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </section>
  )
}

function ProductEditForm({
  product,
  onClose,
}: {
  product: ProductWithComputed
  onClose: () => void
}) {
  const [form, setForm] = useState<Omit<Product, "id">>({
    name: product.name,
    sku: product.sku,
    category: product.category,
    brand: product.brand,
    purchasePrice: product.purchasePrice,
    sellingPrice: product.sellingPrice,
  })
  const [saving, setSaving] = useState(false)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    const res = await fetch(`/api/products/${product.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
    setSaving(false)
    if (!res.ok) {
      const msg = await res.text()
      alert(msg || "Failed to update product")
      return
    }
    onClose()
    await Promise.all([mutate("/api/products"), mutate("/api/reports")])
  }

  return (
    <form onSubmit={onSubmit} className="grid md:grid-cols-6 gap-3 p-3 rounded-md border">
      <div className="grid gap-1">
        <Label>Name</Label>
        <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
      </div>
      <div className="grid gap-1">
        <Label>SKU</Label>
        <Input value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} required />
      </div>
      <div className="grid gap-1">
        <Label>Category</Label>
        <Input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
      </div>
      <div className="grid gap-1">
        <Label>Brand</Label>
        <Input value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} />
      </div>
      <div className="grid gap-1">
        <Label>Purchase Price</Label>
        <Input
          type="number"
          step="0.01"
          value={form.purchasePrice}
          onChange={(e) => setForm({ ...form, purchasePrice: Number(e.target.value) })}
        />
      </div>
      <div className="grid gap-1">
        <Label>Selling Price</Label>
        <Input
          type="number"
          step="0.01"
          value={form.sellingPrice}
          onChange={(e) => setForm({ ...form, sellingPrice: Number(e.target.value) })}
        />
      </div>
      <div className="md:col-span-6 flex gap-2">
        <Button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Save Changes"}
        </Button>
        <Button type="button" variant="secondary" onClick={onClose}>
          Cancel
        </Button>
      </div>
    </form>
  )
}

function ProductForm() {
  const [form, setForm] = useState<Omit<Product, "id">>({
    name: "",
    sku: "",
    category: "",
    brand: "",
    purchasePrice: 0,
    sellingPrice: 0,
  })

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
    if (!res.ok) {
      alert("Failed to add product")
      return
    }
    setForm({ name: "", sku: "", category: "", brand: "", purchasePrice: 0, sellingPrice: 0 })
    await mutate("/api/products")
  }

  return (
    <form onSubmit={onSubmit} className="grid md:grid-cols-6 gap-3">
      <div className="grid gap-1">
        <Label className="shadow-xl">Name</Label>
        <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
      </div>
      <div className="grid gap-1">
        <Label className="shadow-xl">SKU</Label>
        <Input value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} required />
      </div>
      <div className="grid gap-1">
        <Label>Category</Label>
        <Input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
      </div>
      <div className="grid gap-1">
        <Label>Brand</Label>
        <Input value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} />
      </div>
      <div className="grid gap-1">
        <Label>Purchase Price</Label>
        <Input
          type="number"
          step="0.01"
          value={form.purchasePrice}
          onChange={(e) => setForm({ ...form, purchasePrice: Number(e.target.value) })}
        />
      </div>
      <div className="grid gap-1">
        <Label>Selling Price</Label>
        <Input
          type="number"
          step="0.01"
          value={form.sellingPrice}
          onChange={(e) => setForm({ ...form, sellingPrice: Number(e.target.value) })}
        />
      </div>
      <div className="md:col-span-6">
        <Button type="submit">Add Product</Button>
      </div>
    </form>
  )
}

function PurchasesSection() {
  const { data: products } = useSWR<ProductWithComputed[]>("/api/products", jsonFetcher)
  const { data: purchases, error, isLoading } = useSWR<Purchase[]>("/api/purchases", jsonFetcher)

  return (
    <section className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Record Purchase</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <PurchaseForm products={products ?? []} />
          {isLoading ? (
            <p>Loading...</p>
          ) : error ? (
            <p className="text-destructive">Failed to load purchases</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead className="text-right">Qty</TableHead>
                  <TableHead className="text-right">Unit Cost</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {purchases?.map((r) => {
                  const p = products?.find((x) => x.id === r.productId)
                  return (
                    <TableRow key={r.id}>
                      <TableCell>{p?.name ?? r.productId}</TableCell>
                      <TableCell className="text-right">{r.quantity}</TableCell>
                      <TableCell className="text-right">{r.unitCost.toFixed(2)}</TableCell>
                      <TableCell>{new Date(r.date).toLocaleString()}</TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </section>
  )
}

function PurchaseForm({ products }: { products: ProductWithComputed[] }) {
  const [productId, setProductId] = useState<string>("")
  const [quantity, setQuantity] = useState<number>(1)
  const [unitCost, setUnitCost] = useState<number>(0)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const res = await fetch("/api/purchases", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, quantity, unitCost }),
    })
    if (!res.ok) {
      alert("Failed to record purchase")
      return
    }
    setProductId("")
    setQuantity(1)
    setUnitCost(0)
    await Promise.all([mutate("/api/purchases"), mutate("/api/products"), mutate("/api/reports")])
  }

  return (
    <form onSubmit={onSubmit} className="grid md:grid-cols-4 gap-3">
      <div className="grid gap-1">
        <Label>Product</Label>
        <Select value={productId} onValueChange={setProductId}>
          <SelectTrigger>
            <SelectValue placeholder="Select a product" />
          </SelectTrigger>
          <SelectContent>
            {products.map((p) => (
              <SelectItem key={p.id} value={p.id}>
                {p.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-1">
        <Label>Quantity</Label>
        <Input type="number" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} min={1} />
      </div>
      <div className="grid gap-1">
        <Label>Unit Cost</Label>
        <Input type="number" step="0.01" value={unitCost} onChange={(e) => setUnitCost(Number(e.target.value))} />
      </div>
      <div className="flex items-end">
        <Button type="submit" disabled={!productId}>
          Add Purchase
        </Button>
      </div>
    </form>
  )
}

function SalesSection() {
  const { data: products } = useSWR<ProductWithComputed[]>("/api/products", jsonFetcher)
  const { data: sales, error, isLoading } = useSWR<Sale[]>("/api/sales", jsonFetcher)

  return (
    <section className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Record Sale</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <SaleForm products={products ?? []} />
          {isLoading ? (
            <p>Loading...</p>
          ) : error ? (
            <p className="text-destructive">Failed to load sales</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead className="text-right">Qty</TableHead>
                  <TableHead className="text-right">Unit Price</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sales?.map((r) => {
                  const p = products?.find((x) => x.id === r.productId)
                  return (
                    <TableRow key={r.id}>
                      <TableCell>{p?.name ?? r.productId}</TableCell>
                      <TableCell className="text-right">{r.quantity}</TableCell>
                      <TableCell className="text-right">{r.unitPrice.toFixed(2)}</TableCell>
                      <TableCell>{new Date(r.date).toLocaleString()}</TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </section>
  )
}

function SaleForm({ products }: { products: ProductWithComputed[] }) {
  const [productId, setProductId] = useState<string>("")
  const [quantity, setQuantity] = useState<number>(1)
  const selected = useMemo(() => products.find((p) => p.id === productId), [products, productId])
  const [unitPrice, setUnitPrice] = useState<number>(selected?.sellingPrice ?? 0)

  useEffect(() => {
    setUnitPrice(selected?.sellingPrice ?? 0)
    // Optionally clamp quantity to available stock when product changes
    // if (selected) setQuantity((q) => Math.max(1, Math.min(q, selected.stock)))
  }, [selected?.sellingPrice, selected])

  const available = selected?.stock ?? 0
  const canSubmit = Boolean(productId) && quantity >= 1 && quantity <= (available || Number.POSITIVE_INFINITY)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    // Preemptive client-side guard against overselling
    if (quantity > available) {
      alert(`Insufficient stock. Available: ${available}`)
      return
    }
    const res = await fetch("/api/sales", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, quantity, unitPrice }),
    })
    if (!res.ok) {
      const msg = await res.text()
      alert(msg || "Failed to record sale")
      return
    }
    setProductId("")
    setQuantity(1)
    await Promise.all([mutate("/api/sales"), mutate("/api/products"), mutate("/api/reports")])
  }

  return (
    <form onSubmit={onSubmit} className="grid md:grid-cols-4 gap-3">
      <div className="grid gap-1">
        <Label>Product</Label>
        <Select value={productId} onValueChange={setProductId}>
          <SelectTrigger>
            <SelectValue placeholder="Select a product" />
          </SelectTrigger>
          <SelectContent>
            {products.map((p) => (
              <SelectItem key={p.id} value={p.id}>
                {p.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {/* Show available stock for the selected product */}
        {productId ? <p className="text-sm text-muted-foreground">{`Available: ${available}`}</p> : null}
      </div>
      <div className="grid gap-1">
        <Label>Quantity</Label>
        <Input
          type="number"
          value={quantity}
          min={1}
          max={available || undefined}
          onChange={(e) => setQuantity(Number(e.target.value))}
        />
      </div>
      <div className="grid gap-1">
        <Label>Unit Price</Label>
        <Input type="number" step="0.01" value={unitPrice} onChange={(e) => setUnitPrice(Number(e.target.value))} />
      </div>
      <div className="flex items-end">
        <Button type="submit" disabled={!canSubmit}>
          Add Sale
        </Button>
      </div>
    </form>
  )
}

function ReportsSection() {
  const { data, error, isLoading } = useSWR<any>("/api/reports", jsonFetcher)
  if (isLoading) return <p>Loading...</p>
  if (error) return <p className="text-destructive">Failed to load reports</p>

  const totals = data?.totals ?? { revenue: 0, cost: 0, profit: 0 }
  const byCategory = data?.byCategory ?? []
  const byBrand = data?.byBrand ?? []

  return (
    <section className="grid gap-6">
      <div className="grid md:grid-cols-3 gap-4">
        <StatCard title="Revenue" value={totals.revenue.toFixed(2)} />
        <StatCard title="Cost" value={totals.cost.toFixed(2)} />
        <StatCard title="Profit" value={totals.profit.toFixed(2)} />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Category-wise Sales</CardTitle>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byCategory}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="revenue" fill="var(--color-chart-3)" name="Revenue" />
                <Bar dataKey="profit" fill="var(--color-chart-5)" name="Profit" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Brand-wise Sales</CardTitle>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byBrand}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="brand" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="revenue" fill="var(--color-chart-2)" name="Revenue" />
                <Bar dataKey="profit" fill="var(--color-chart-4)" name="Profit" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

function StatCard({ title, value }: { title: string; value: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-pretty">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-3xl font-semibold">{value}</p>
      </CardContent>
    </Card>
  )
}
