export type ID = string

export type Product = {
  id: ID
  name: string
  sku: string
  category: string
  brand: string
  purchasePrice: number // latest wholesaler rate
  sellingPrice: number // retail price
}

export type Purchase = {
  id: ID
  productId: ID
  quantity: number
  unitCost: number
  date: string // ISO
}

export type Sale = {
  id: ID
  productId: ID
  quantity: number
  unitPrice: number
  date: string // ISO
}

export type ProductWithComputed = Product & {
  stock: number
  revenue: number
  cost: number
  profit: number
}

export type Reports = {
  totals: {
    revenue: number
    cost: number
    profit: number
  }
  byCategory: Array<{ category: string; revenue: number; cost: number; profit: number }>
  byBrand: Array<{ brand: string; revenue: number; cost: number; profit: number }>
}
