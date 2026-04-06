"use client"

import { Package, DollarSign, AlertTriangle, Users, ShoppingCart, Receipt } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useStore } from "@/lib/store"

export function StatsCards() {
  const { products, stockItems, customers, orders, carts, cartItems } = useStore()

  const totalProducts = products.filter(p => p.isActive).length
  const totalValue = stockItems.reduce((sum, s) => {
    const product = products.find(p => p.id === s.productId)
    return sum + (product ? s.quantity * product.price : 0)
  }, 0)
  const lowStockCount = stockItems.filter((s) => s.quantity < s.minQuantity).length
  const totalCustomers = customers.length
  const pendingOrders = orders.filter(o => o.status === 'PENDING' || o.status === 'CONFIRMED').length
  const activeCarts = carts.filter(c => cartItems.some(ci => ci.cartId === c.id)).length

  const stats = [
    {
      title: "Produits Actifs",
      value: totalProducts.toString(),
      description: `${stockItems.reduce((sum, s) => sum + s.quantity, 0)} articles en stock`,
      icon: Package,
      color: "text-foreground",
      bgColor: "bg-secondary",
    },
    {
      title: "Valeur du Stock",
      value: new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: "EUR",
        maximumFractionDigits: 0,
      }).format(totalValue),
      description: "Valeur totale estimée",
      icon: DollarSign,
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      title: "Alertes Stock",
      value: lowStockCount.toString(),
      description: "Produits sous le seuil",
      icon: AlertTriangle,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
    },
    {
      title: "Clients",
      value: totalCustomers.toString(),
      description: "Clients enregistrés",
      icon: Users,
      color: "text-chart-2",
      bgColor: "bg-chart-2/10",
    },
    {
      title: "Paniers Actifs",
      value: activeCarts.toString(),
      description: "En attente de commande",
      icon: ShoppingCart,
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
    },
    {
      title: "Commandes en Cours",
      value: pendingOrders.toString(),
      description: "A traiter",
      icon: Receipt,
      color: "text-chart-1",
      bgColor: "bg-chart-1/10",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {stats.map((stat) => (
        <Card key={stat.title} className="border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <div className={`rounded-lg p-2 ${stat.bgColor}`}>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
