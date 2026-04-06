// ============================================
// MODULE: CATALOG
// ============================================
export interface Category {
  id: string
  name: string
  description: string
  slug: string
  imageUrl?: string
  createdAt: Date
  updatedAt: Date
}

export interface Product {
  id: string
  categoryId: string
  name: string
  description: string
  sku: string
  price: number
  imageUrl?: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

// ============================================
// MODULE: INVENTORY
// ============================================
export interface StockItem {
  id: string
  productId: string
  quantity: number
  minQuantity: number
  maxQuantity: number
  location: string
  createdAt: Date
  updatedAt: Date
}

export type MovementType = 'ENTRY' | 'EXIT' | 'ADJUSTMENT' | 'RETURN'

export interface StockMovement {
  id: string
  stockItemId: string
  productId: string
  type: MovementType
  quantity: number
  reason: string
  reference?: string
  movementDate: Date
}

// ============================================
// MODULE: CUSTOMER
// ============================================
export interface Customer {
  id: string
  firstName: string
  lastName: string
  email: string
  phone?: string
  createdAt: Date
  updatedAt: Date
}

export type AddressType = 'SHIPPING' | 'BILLING'

export interface Address {
  id: string
  customerId: string
  type: AddressType
  street: string
  city: string
  postalCode: string
  country: string
  isDefault: boolean
}

// ============================================
// MODULE: CART
// ============================================
export interface Cart {
  id: string
  customerId: string
  createdAt: Date
  updatedAt: Date
}

export interface CartItem {
  id: string
  cartId: string
  productId: string
  quantity: number
  unitPrice: number
}

// ============================================
// MODULE: ORDER
// ============================================
export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED'

export interface Order {
  id: string
  customerId: string
  status: OrderStatus
  total: number
  shippingAddressId?: string
  billingAddressId?: string
  notes?: string
  orderDate: Date
  createdAt: Date
  updatedAt: Date
}

export interface OrderItem {
  id: string
  orderId: string
  productId: string
  quantity: number
  unitPrice: number
  totalPrice: number
}

// ============================================
// VIEW MODELS (pour l'affichage)
// ============================================
export interface ProductWithCategory extends Product {
  category: Category
}

export interface ProductWithStock extends Product {
  stock: StockItem | null
}

export interface OrderWithItems extends Order {
  items: OrderItem[]
  customer: Customer
}

export interface CartWithItems extends Cart {
  items: CartItem[]
  totalAmount: number
}
