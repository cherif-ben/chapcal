"use client"

import { create } from 'zustand'
import type { 
  Category, 
  Product, 
  StockItem, 
  StockMovement, 
  Customer, 
  Address, 
  Cart, 
  CartItem, 
  Order, 
  OrderItem 
} from './types'
import { 
  categories as initialCategories,
  products as initialProducts, 
  stockItems as initialStockItems,
  stockMovements as initialMovements,
  customers as initialCustomers,
  addresses as initialAddresses,
  carts as initialCarts,
  cartItems as initialCartItems,
  orders as initialOrders,
  orderItems as initialOrderItems,
} from './data'

interface StoreState {
  // Catalog
  categories: Category[]
  products: Product[]
  addCategory: (category: Omit<Category, 'id' | 'createdAt' | 'updatedAt'>) => void
  updateCategory: (id: string, updates: Partial<Category>) => void
  deleteCategory: (id: string) => void
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => void
  updateProduct: (id: string, updates: Partial<Product>) => void
  deleteProduct: (id: string) => void
  
  // Inventory
  stockItems: StockItem[]
  stockMovements: StockMovement[]
  updateStock: (productId: string, quantity: number) => void
  addStockMovement: (movement: Omit<StockMovement, 'id' | 'movementDate'>) => void
  
  // Customer
  customers: Customer[]
  addresses: Address[]
  addCustomer: (customer: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>) => void
  updateCustomer: (id: string, updates: Partial<Customer>) => void
  deleteCustomer: (id: string) => void
  addAddress: (address: Omit<Address, 'id'>) => void
  
  // Cart
  carts: Cart[]
  cartItems: CartItem[]
  addToCart: (customerId: string, productId: string, quantity: number, unitPrice: number) => void
  removeFromCart: (cartItemId: string) => void
  clearCart: (customerId: string) => void
  
  // Order
  orders: Order[]
  orderItems: OrderItem[]
  createOrder: (customerId: string) => string | null
  updateOrderStatus: (orderId: string, status: Order['status']) => void
}

const generateId = () => Math.random().toString(36).substring(2, 11)

export const useStore = create<StoreState>((set, get) => ({
  // Initial data
  categories: initialCategories,
  products: initialProducts,
  stockItems: initialStockItems,
  stockMovements: initialMovements,
  customers: initialCustomers,
  addresses: initialAddresses,
  carts: initialCarts,
  cartItems: initialCartItems,
  orders: initialOrders,
  orderItems: initialOrderItems,
  
  // Catalog actions
  addCategory: (categoryData) => {
    const now = new Date()
    const newCategory: Category = {
      ...categoryData,
      id: `cat-${generateId()}`,
      createdAt: now,
      updatedAt: now,
    }
    set((state) => ({ categories: [...state.categories, newCategory] }))
  },
  
  updateCategory: (id, updates) => {
    set((state) => ({
      categories: state.categories.map((c) =>
        c.id === id ? { ...c, ...updates, updatedAt: new Date() } : c
      ),
    }))
  },
  
  deleteCategory: (id) => {
    set((state) => ({
      categories: state.categories.filter((c) => c.id !== id),
    }))
  },
  
  addProduct: (productData) => {
    const now = new Date()
    const newProduct: Product = {
      ...productData,
      id: `prod-${generateId()}`,
      createdAt: now,
      updatedAt: now,
    }
    // Also create a stock item for this product
    const newStockItem: StockItem = {
      id: `stock-${generateId()}`,
      productId: newProduct.id,
      quantity: 0,
      minQuantity: 10,
      maxQuantity: 100,
      location: 'TBD',
      createdAt: now,
      updatedAt: now,
    }
    set((state) => ({ 
      products: [...state.products, newProduct],
      stockItems: [...state.stockItems, newStockItem],
    }))
  },
  
  updateProduct: (id, updates) => {
    set((state) => ({
      products: state.products.map((p) =>
        p.id === id ? { ...p, ...updates, updatedAt: new Date() } : p
      ),
    }))
  },
  
  deleteProduct: (id) => {
    set((state) => ({
      products: state.products.filter((p) => p.id !== id),
      stockItems: state.stockItems.filter((s) => s.productId !== id),
    }))
  },
  
  // Inventory actions
  updateStock: (productId, quantity) => {
    set((state) => ({
      stockItems: state.stockItems.map((s) =>
        s.productId === productId ? { ...s, quantity, updatedAt: new Date() } : s
      ),
    }))
  },
  
  addStockMovement: (movementData) => {
    const newMovement: StockMovement = {
      ...movementData,
      id: `mov-${generateId()}`,
      movementDate: new Date(),
    }
    
    // Update stock quantity
    const stockItem = get().stockItems.find(s => s.productId === movementData.productId)
    if (stockItem) {
      let newQuantity = stockItem.quantity
      if (movementData.type === 'ENTRY' || movementData.type === 'RETURN') {
        newQuantity += Math.abs(movementData.quantity)
      } else if (movementData.type === 'EXIT') {
        newQuantity -= Math.abs(movementData.quantity)
      } else if (movementData.type === 'ADJUSTMENT') {
        newQuantity += movementData.quantity
      }
      get().updateStock(movementData.productId, Math.max(0, newQuantity))
    }
    
    set((state) => ({ stockMovements: [newMovement, ...state.stockMovements] }))
  },
  
  // Customer actions
  addCustomer: (customerData) => {
    const now = new Date()
    const newCustomer: Customer = {
      ...customerData,
      id: `cust-${generateId()}`,
      createdAt: now,
      updatedAt: now,
    }
    set((state) => ({ customers: [...state.customers, newCustomer] }))
  },
  
  updateCustomer: (id, updates) => {
    set((state) => ({
      customers: state.customers.map((c) =>
        c.id === id ? { ...c, ...updates, updatedAt: new Date() } : c
      ),
    }))
  },
  
  deleteCustomer: (id) => {
    set((state) => ({
      customers: state.customers.filter((c) => c.id !== id),
      addresses: state.addresses.filter((a) => a.customerId !== id),
    }))
  },
  
  addAddress: (addressData) => {
    const newAddress: Address = {
      ...addressData,
      id: `addr-${generateId()}`,
    }
    set((state) => ({ addresses: [...state.addresses, newAddress] }))
  },
  
  // Cart actions
  addToCart: (customerId, productId, quantity, unitPrice) => {
    const state = get()
    let cart = state.carts.find(c => c.customerId === customerId)
    
    if (!cart) {
      cart = {
        id: `cart-${generateId()}`,
        customerId,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      set((s) => ({ carts: [...s.carts, cart!] }))
    }
    
    const existingItem = state.cartItems.find(
      ci => ci.cartId === cart!.id && ci.productId === productId
    )
    
    if (existingItem) {
      set((s) => ({
        cartItems: s.cartItems.map(ci =>
          ci.id === existingItem.id
            ? { ...ci, quantity: ci.quantity + quantity }
            : ci
        ),
      }))
    } else {
      const newCartItem: CartItem = {
        id: `ci-${generateId()}`,
        cartId: cart.id,
        productId,
        quantity,
        unitPrice,
      }
      set((s) => ({ cartItems: [...s.cartItems, newCartItem] }))
    }
  },
  
  removeFromCart: (cartItemId) => {
    set((state) => ({
      cartItems: state.cartItems.filter(ci => ci.id !== cartItemId),
    }))
  },
  
  clearCart: (customerId) => {
    const cart = get().carts.find(c => c.customerId === customerId)
    if (cart) {
      set((state) => ({
        cartItems: state.cartItems.filter(ci => ci.cartId !== cart.id),
      }))
    }
  },
  
  // Order actions
  createOrder: (customerId) => {
    const state = get()
    const cart = state.carts.find(c => c.customerId === customerId)
    if (!cart) return null
    
    const items = state.cartItems.filter(ci => ci.cartId === cart.id)
    if (items.length === 0) return null
    
    const total = items.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0)
    const now = new Date()
    
    const newOrder: Order = {
      id: `ord-${generateId()}`,
      customerId,
      status: 'PENDING',
      total,
      orderDate: now,
      createdAt: now,
      updatedAt: now,
    }
    
    const newOrderItems: OrderItem[] = items.map(item => ({
      id: `oi-${generateId()}`,
      orderId: newOrder.id,
      productId: item.productId,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      totalPrice: item.unitPrice * item.quantity,
    }))
    
    set((s) => ({
      orders: [...s.orders, newOrder],
      orderItems: [...s.orderItems, ...newOrderItems],
      cartItems: s.cartItems.filter(ci => ci.cartId !== cart.id),
    }))
    
    return newOrder.id
  },
  
  updateOrderStatus: (orderId, status) => {
    set((state) => ({
      orders: state.orders.map((o) =>
        o.id === orderId ? { ...o, status, updatedAt: new Date() } : o
      ),
    }))
  },
}))
