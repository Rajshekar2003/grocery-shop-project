import type { Product, Purchase, Sale, ID, ProductWithComputed, Reports } from "./types"

const _products: Product[] = []
const _purchases: Purchase[] = []
const _sales: Sale[] = []

const genId = () => Math.random().toString(36).slice(2, 10)

export const db = {
  // PRODUCTS
  listProducts(): ProductWithComputed[] {
    return _products.map((p) => {
      const stock = this.getStock(p.id)
      const { revenue, cost, profit } = this.getTotalsForProduct(p.id)
      return { ...p, stock, revenue, cost, profit }
    })
  },

  addProduct(input: Omit<Product, "id">): Product {
    const product: Product = { id: genId(), ...input }
    _products.push(product)
    return product
  },

  updateProduct(id: ID, updates: Partial<Omit<Product, "id">>): Product | null {
    const idx = _products.findIndex((p) => p.id === id)
    if (idx === -1) return null
    const updated = { ..._products[idx], ...updates }
    _products[idx] = updated
    return updated
  },

  hasTransactions(productId: ID): boolean {
    return _purchases.some((r) => r.productId === productId) || _sales.some((r) => r.productId === productId)
  },

  deleteProduct(id: ID): boolean {
    if (this.hasTransactions(id)) return false
    const idx = _products.findIndex((p) => p.id === id)
    if (idx === -1) return false
    _products.splice(idx, 1)
    return true
  },

  // INVENTORY
  getStock(productId: ID): number {
    const purchased = _purchases.filter((r) => r.productId === productId).reduce((sum, r) => sum + r.quantity, 0)
    const sold = _sales.filter((r) => r.productId === productId).reduce((sum, r) => sum + r.quantity, 0)
    return purchased - sold
  },

  // PURCHASES
  listPurchases(): Purchase[] {
    return _purchases.slice().sort((a, b) => a.date.localeCompare(b.date))
  },

  addPurchase(input: Omit<Purchase, "id">): Purchase {
    const purchase: Purchase = { id: genId(), ...input }
    _purchases.push(purchase)
    // Update latest product purchasePrice to reflect newest wholesaler rate
    const prod = _products.find((x) => x.id === purchase.productId)
    if (prod) {
      prod.purchasePrice = purchase.unitCost
    }
    return purchase
  },

  // SALES
  listSales(): Sale[] {
    return _sales.slice().sort((a, b) => a.date.localeCompare(b.date))
  },

  addSale(input: Omit<Sale, "id">): Sale {
    const sale: Sale = { id: genId(), ...input }
    _sales.push(sale)
    return sale
  },

  // TOTALS
  getTotalsForProduct(productId: ID) {
    const prod = _products.find((p) => p.id === productId)
    const sales = _sales.filter((s) => s.productId === productId)
    const revenue = sales.reduce((sum, s) => sum + s.unitPrice * s.quantity, 0)
    // Cost of goods: using product's latest purchasePrice for simplicity
    const unitCost = prod?.purchasePrice ?? 0
    const cost = sales.reduce((sum, s) => sum + unitCost * s.quantity, 0)
    const profit = revenue - cost
    return { revenue, cost, profit }
  },

  getReports(): Reports {
    const totals = _products.reduce(
      (acc, p) => {
        const t = this.getTotalsForProduct(p.id)
        acc.revenue += t.revenue
        acc.cost += t.cost
        acc.profit += t.profit
        return acc
      },
      { revenue: 0, cost: 0, profit: 0 },
    )

    const catMap = new Map<string, { revenue: number; cost: number; profit: number }>()
    const brandMap = new Map<string, { revenue: number; cost: number; profit: number }>()

    for (const p of _products) {
      const t = this.getTotalsForProduct(p.id)
      const cat = catMap.get(p.category) ?? { revenue: 0, cost: 0, profit: 0 }
      cat.revenue += t.revenue
      cat.cost += t.cost
      cat.profit += t.profit
      catMap.set(p.category, cat)

      const br = brandMap.get(p.brand) ?? { revenue: 0, cost: 0, profit: 0 }
      br.revenue += t.revenue
      br.cost += t.cost
      br.profit += t.profit
      brandMap.set(p.brand, br)
    }

    return {
      totals,
      byCategory: Array.from(catMap.entries()).map(([category, v]) => ({ category, ...v })),
      byBrand: Array.from(brandMap.entries()).map(([brand, v]) => ({ brand, ...v })),
    }
  },
}

// Seed a couple of example products for initial UX
if (_products.length === 0) {
  db.addProduct({
    name: "Organic Apples 1kg",
    sku: "APL-1KG",
    category: "Fruits",
    brand: "FarmFresh",
    purchasePrice: 2.0,
    sellingPrice: 3.5,
  })
  db.addProduct({
    name: "Whole Milk 1L",
    sku: "MLK-1L",
    category: "Dairy",
    brand: "DailyDairy",
    purchasePrice: 0.6,
    sellingPrice: 1.2,
  })
  // seed a sample purchase and sale
  const p = db.listProducts()
  if (p[0]) db.addPurchase({ productId: p[0].id, quantity: 50, unitCost: 2.1, date: new Date().toISOString() })
  if (p[1]) db.addPurchase({ productId: p[1].id, quantity: 40, unitCost: 0.65, date: new Date().toISOString() })
  if (p[1]) db.addSale({ productId: p[1].id, quantity: 10, unitPrice: 1.2, date: new Date().toISOString() })
}
