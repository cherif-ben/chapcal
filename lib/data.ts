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
  OrderItem,
} from './types'

// ============================================
// MODULE: CATALOG
// ============================================
export const categories: Category[] = [
  {
    id: 'cat-1',
    name: 'Électronique',
    description: 'Appareils électroniques et accessoires',
    slug: 'electronique',
    imageUrl: '/categories/electronics.jpg',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: 'cat-2',
    name: 'Vêtements',
    description: 'Mode et habillement',
    slug: 'vetements',
    imageUrl: '/categories/clothing.jpg',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: 'cat-3',
    name: 'Maison & Jardin',
    description: 'Décoration et équipements pour la maison',
    slug: 'maison-jardin',
    imageUrl: '/categories/home.jpg',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: 'cat-4',
    name: 'Sport & Loisirs',
    description: 'Équipements sportifs et articles de loisirs',
    slug: 'sport-loisirs',
    imageUrl: '/categories/sports.jpg',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
]

export const products: Product[] = [
  {
    id: 'prod-1',
    categoryId: 'cat-1',
    name: 'Smartphone Galaxy Pro',
    description: 'Smartphone haut de gamme avec écran AMOLED 6.7"',
    sku: 'ELEC-001',
    price: 899.99,
    imageUrl: '/products/smartphone.jpg',
    isActive: true,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: 'prod-2',
    categoryId: 'cat-1',
    name: 'Laptop UltraBook',
    description: 'Ordinateur portable 14" Intel i7, 16Go RAM',
    sku: 'ELEC-002',
    price: 1299.99,
    imageUrl: '/products/laptop.jpg',
    isActive: true,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: 'prod-3',
    categoryId: 'cat-1',
    name: 'Casque Audio Premium',
    description: 'Casque sans fil avec réduction de bruit active',
    sku: 'ELEC-003',
    price: 249.99,
    imageUrl: '/products/headphones.jpg',
    isActive: true,
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-20'),
  },
  {
    id: 'prod-4',
    categoryId: 'cat-2',
    name: 'Veste en Cuir Classic',
    description: 'Veste en cuir véritable, coupe ajustée',
    sku: 'VET-001',
    price: 299.99,
    imageUrl: '/products/jacket.jpg',
    isActive: true,
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-01'),
  },
  {
    id: 'prod-5',
    categoryId: 'cat-2',
    name: 'Jean Slim Fit',
    description: 'Jean stretch confortable, coupe slim',
    sku: 'VET-002',
    price: 79.99,
    imageUrl: '/products/jeans.jpg',
    isActive: true,
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-01'),
  },
  {
    id: 'prod-6',
    categoryId: 'cat-3',
    name: 'Lampe Design LED',
    description: 'Lampe de bureau LED avec variateur',
    sku: 'MAI-001',
    price: 89.99,
    imageUrl: '/products/lamp.jpg',
    isActive: true,
    createdAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-02-10'),
  },
  {
    id: 'prod-7',
    categoryId: 'cat-3',
    name: 'Fauteuil Ergonomique',
    description: 'Fauteuil de bureau ergonomique, réglable',
    sku: 'MAI-002',
    price: 449.99,
    imageUrl: '/products/chair.jpg',
    isActive: true,
    createdAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-02-10'),
  },
  {
    id: 'prod-8',
    categoryId: 'cat-4',
    name: 'Vélo de Route Carbon',
    description: 'Vélo de route cadre carbone, 22 vitesses',
    sku: 'SPO-001',
    price: 1899.99,
    imageUrl: '/products/bike.jpg',
    isActive: true,
    createdAt: new Date('2024-02-15'),
    updatedAt: new Date('2024-02-15'),
  },
  {
    id: 'prod-9',
    categoryId: 'cat-4',
    name: 'Tapis de Yoga Premium',
    description: 'Tapis antidérapant épaisseur 6mm',
    sku: 'SPO-002',
    price: 49.99,
    imageUrl: '/products/yoga-mat.jpg',
    isActive: true,
    createdAt: new Date('2024-02-15'),
    updatedAt: new Date('2024-02-15'),
  },
  {
    id: 'prod-10',
    categoryId: 'cat-1',
    name: 'Tablette Pro 12"',
    description: 'Tablette tactile 12" avec stylet inclus',
    sku: 'ELEC-004',
    price: 699.99,
    imageUrl: '/products/tablet.jpg',
    isActive: false,
    createdAt: new Date('2024-02-20'),
    updatedAt: new Date('2024-02-20'),
  },
]

// ============================================
// MODULE: INVENTORY
// ============================================
export const stockItems: StockItem[] = [
  { id: 'stock-1', productId: 'prod-1', quantity: 45, minQuantity: 10, maxQuantity: 100, location: 'A1-01', createdAt: new Date('2024-01-15'), updatedAt: new Date('2024-03-01') },
  { id: 'stock-2', productId: 'prod-2', quantity: 8, minQuantity: 5, maxQuantity: 50, location: 'A1-02', createdAt: new Date('2024-01-15'), updatedAt: new Date('2024-03-01') },
  { id: 'stock-3', productId: 'prod-3', quantity: 120, minQuantity: 20, maxQuantity: 200, location: 'A2-01', createdAt: new Date('2024-01-20'), updatedAt: new Date('2024-03-01') },
  { id: 'stock-4', productId: 'prod-4', quantity: 3, minQuantity: 10, maxQuantity: 80, location: 'B1-01', createdAt: new Date('2024-02-01'), updatedAt: new Date('2024-03-01') },
  { id: 'stock-5', productId: 'prod-5', quantity: 85, minQuantity: 30, maxQuantity: 150, location: 'B1-02', createdAt: new Date('2024-02-01'), updatedAt: new Date('2024-03-01') },
  { id: 'stock-6', productId: 'prod-6', quantity: 0, minQuantity: 15, maxQuantity: 100, location: 'C1-01', createdAt: new Date('2024-02-10'), updatedAt: new Date('2024-03-01') },
  { id: 'stock-7', productId: 'prod-7', quantity: 12, minQuantity: 5, maxQuantity: 40, location: 'C1-02', createdAt: new Date('2024-02-10'), updatedAt: new Date('2024-03-01') },
  { id: 'stock-8', productId: 'prod-8', quantity: 6, minQuantity: 3, maxQuantity: 20, location: 'D1-01', createdAt: new Date('2024-02-15'), updatedAt: new Date('2024-03-01') },
  { id: 'stock-9', productId: 'prod-9', quantity: 200, minQuantity: 50, maxQuantity: 300, location: 'D1-02', createdAt: new Date('2024-02-15'), updatedAt: new Date('2024-03-01') },
  { id: 'stock-10', productId: 'prod-10', quantity: 0, minQuantity: 10, maxQuantity: 60, location: 'A3-01', createdAt: new Date('2024-02-20'), updatedAt: new Date('2024-03-01') },
]

export const stockMovements: StockMovement[] = [
  { id: 'mov-1', stockItemId: 'stock-1', productId: 'prod-1', type: 'ENTRY', quantity: 50, reason: 'Réapprovisionnement fournisseur', reference: 'PO-2024-001', movementDate: new Date('2024-02-28') },
  { id: 'mov-2', stockItemId: 'stock-1', productId: 'prod-1', type: 'EXIT', quantity: 5, reason: 'Vente en ligne', reference: 'ORD-2024-001', movementDate: new Date('2024-03-01') },
  { id: 'mov-3', stockItemId: 'stock-3', productId: 'prod-3', type: 'ENTRY', quantity: 100, reason: 'Réapprovisionnement', reference: 'PO-2024-002', movementDate: new Date('2024-02-25') },
  { id: 'mov-4', stockItemId: 'stock-4', productId: 'prod-4', type: 'EXIT', quantity: 7, reason: 'Vente boutique', reference: 'ORD-2024-002', movementDate: new Date('2024-02-28') },
  { id: 'mov-5', stockItemId: 'stock-6', productId: 'prod-6', type: 'EXIT', quantity: 15, reason: 'Rupture - Ventes', reference: 'ORD-2024-003', movementDate: new Date('2024-03-01') },
  { id: 'mov-6', stockItemId: 'stock-2', productId: 'prod-2', type: 'ADJUSTMENT', quantity: -2, reason: 'Correction inventaire', movementDate: new Date('2024-02-27') },
  { id: 'mov-7', stockItemId: 'stock-5', productId: 'prod-5', type: 'RETURN', quantity: 5, reason: 'Retour client - défaut', reference: 'RET-2024-001', movementDate: new Date('2024-02-26') },
  { id: 'mov-8', stockItemId: 'stock-9', productId: 'prod-9', type: 'ENTRY', quantity: 150, reason: 'Nouveau stock', reference: 'PO-2024-003', movementDate: new Date('2024-02-20') },
]

// ============================================
// MODULE: CUSTOMER
// ============================================
export const customers: Customer[] = [
  { id: 'cust-1', firstName: 'Marie', lastName: 'Dupont', email: 'marie.dupont@email.com', phone: '+33 6 12 34 56 78', createdAt: new Date('2024-01-10'), updatedAt: new Date('2024-01-10') },
  { id: 'cust-2', firstName: 'Jean', lastName: 'Martin', email: 'jean.martin@email.com', phone: '+33 6 98 76 54 32', createdAt: new Date('2024-01-15'), updatedAt: new Date('2024-01-15') },
  { id: 'cust-3', firstName: 'Sophie', lastName: 'Bernard', email: 'sophie.bernard@email.com', createdAt: new Date('2024-02-01'), updatedAt: new Date('2024-02-01') },
  { id: 'cust-4', firstName: 'Pierre', lastName: 'Leroy', email: 'pierre.leroy@email.com', phone: '+33 6 11 22 33 44', createdAt: new Date('2024-02-10'), updatedAt: new Date('2024-02-10') },
  { id: 'cust-5', firstName: 'Claire', lastName: 'Moreau', email: 'claire.moreau@email.com', phone: '+33 6 55 66 77 88', createdAt: new Date('2024-02-20'), updatedAt: new Date('2024-02-20') },
]

export const addresses: Address[] = [
  { id: 'addr-1', customerId: 'cust-1', type: 'SHIPPING', street: '15 Rue de la Paix', city: 'Paris', postalCode: '75002', country: 'France', isDefault: true },
  { id: 'addr-2', customerId: 'cust-1', type: 'BILLING', street: '15 Rue de la Paix', city: 'Paris', postalCode: '75002', country: 'France', isDefault: true },
  { id: 'addr-3', customerId: 'cust-2', type: 'SHIPPING', street: '8 Avenue des Champs', city: 'Lyon', postalCode: '69001', country: 'France', isDefault: true },
  { id: 'addr-4', customerId: 'cust-3', type: 'SHIPPING', street: '22 Boulevard Victor Hugo', city: 'Nice', postalCode: '06000', country: 'France', isDefault: true },
  { id: 'addr-5', customerId: 'cust-4', type: 'SHIPPING', street: '5 Place de la République', city: 'Marseille', postalCode: '13001', country: 'France', isDefault: true },
]

// ============================================
// MODULE: CART
// ============================================
export const carts: Cart[] = [
  { id: 'cart-1', customerId: 'cust-1', createdAt: new Date('2024-03-01'), updatedAt: new Date('2024-03-01') },
  { id: 'cart-2', customerId: 'cust-3', createdAt: new Date('2024-03-01'), updatedAt: new Date('2024-03-01') },
]

export const cartItems: CartItem[] = [
  { id: 'ci-1', cartId: 'cart-1', productId: 'prod-1', quantity: 1, unitPrice: 899.99 },
  { id: 'ci-2', cartId: 'cart-1', productId: 'prod-3', quantity: 2, unitPrice: 249.99 },
  { id: 'ci-3', cartId: 'cart-2', productId: 'prod-5', quantity: 3, unitPrice: 79.99 },
  { id: 'ci-4', cartId: 'cart-2', productId: 'prod-9', quantity: 1, unitPrice: 49.99 },
]

// ============================================
// MODULE: ORDER
// ============================================
export const orders: Order[] = [
  { id: 'ord-1', customerId: 'cust-2', status: 'DELIVERED', total: 1549.98, shippingAddressId: 'addr-3', orderDate: new Date('2024-02-15'), createdAt: new Date('2024-02-15'), updatedAt: new Date('2024-02-20') },
  { id: 'ord-2', customerId: 'cust-4', status: 'SHIPPED', total: 299.99, shippingAddressId: 'addr-5', orderDate: new Date('2024-02-25'), createdAt: new Date('2024-02-25'), updatedAt: new Date('2024-02-27') },
  { id: 'ord-3', customerId: 'cust-1', status: 'PROCESSING', total: 529.98, shippingAddressId: 'addr-1', billingAddressId: 'addr-2', orderDate: new Date('2024-02-28'), createdAt: new Date('2024-02-28'), updatedAt: new Date('2024-03-01') },
  { id: 'ord-4', customerId: 'cust-5', status: 'CONFIRMED', total: 1899.99, shippingAddressId: 'addr-5', orderDate: new Date('2024-03-01'), createdAt: new Date('2024-03-01'), updatedAt: new Date('2024-03-01') },
  { id: 'ord-5', customerId: 'cust-3', status: 'PENDING', total: 159.98, orderDate: new Date('2024-03-01'), createdAt: new Date('2024-03-01'), updatedAt: new Date('2024-03-01') },
  { id: 'ord-6', customerId: 'cust-2', status: 'CANCELLED', total: 449.99, notes: 'Annulée par le client', orderDate: new Date('2024-02-10'), createdAt: new Date('2024-02-10'), updatedAt: new Date('2024-02-12') },
]

export const orderItems: OrderItem[] = [
  { id: 'oi-1', orderId: 'ord-1', productId: 'prod-2', quantity: 1, unitPrice: 1299.99, totalPrice: 1299.99 },
  { id: 'oi-2', orderId: 'ord-1', productId: 'prod-3', quantity: 1, unitPrice: 249.99, totalPrice: 249.99 },
  { id: 'oi-3', orderId: 'ord-2', productId: 'prod-4', quantity: 1, unitPrice: 299.99, totalPrice: 299.99 },
  { id: 'oi-4', orderId: 'ord-3', productId: 'prod-5', quantity: 2, unitPrice: 79.99, totalPrice: 159.98 },
  { id: 'oi-5', orderId: 'ord-3', productId: 'prod-9', quantity: 2, unitPrice: 49.99, totalPrice: 99.98 },
  { id: 'oi-6', orderId: 'ord-3', productId: 'prod-6', quantity: 3, unitPrice: 89.99, totalPrice: 269.97 },
  { id: 'oi-7', orderId: 'ord-4', productId: 'prod-8', quantity: 1, unitPrice: 1899.99, totalPrice: 1899.99 },
  { id: 'oi-8', orderId: 'ord-5', productId: 'prod-5', quantity: 2, unitPrice: 79.99, totalPrice: 159.98 },
  { id: 'oi-9', orderId: 'ord-6', productId: 'prod-7', quantity: 1, unitPrice: 449.99, totalPrice: 449.99 },
]

// ============================================
// HELPER FUNCTIONS
// ============================================
export function getProductById(id: string) {
  return products.find(p => p.id === id)
}

export function getCategoryById(id: string) {
  return categories.find(c => c.id === id)
}

export function getStockByProductId(productId: string) {
  return stockItems.find(s => s.productId === productId)
}

export function getCustomerById(id: string) {
  return customers.find(c => c.id === id)
}

export function getOrdersByCustomerId(customerId: string) {
  return orders.filter(o => o.customerId === customerId)
}

export function getOrderItemsByOrderId(orderId: string) {
  return orderItems.filter(oi => oi.orderId === orderId)
}
