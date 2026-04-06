"use client"

import { useMemo } from "react"
import { ShoppingCart, Trash2, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { useStore } from "@/lib/store"
import { toast } from "sonner"

export default function CartsPage() {
  const { carts, cartItems, customers, products, removeFromCart, clearCart, createOrder } = useStore()

  const cartsWithItems = useMemo(() => {
    return carts.map((cart) => {
      const customer = customers.find((c) => c.id === cart.customerId)
      const items = cartItems.filter((ci) => ci.cartId === cart.id)
      const totalAmount = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
      return { ...cart, customer, items, totalAmount }
    }).filter((c) => c.items.length > 0)
  }, [carts, cartItems, customers])

  const getProductName = (productId: string) => {
    const product = products.find((p) => p.id === productId)
    return product?.name || "Produit inconnu"
  }

  const handleRemoveItem = (cartItemId: string) => {
    removeFromCart(cartItemId)
    toast.success("Article retiré du panier")
  }

  const handleClearCart = (customerId: string, customerName: string) => {
    clearCart(customerId)
    toast.success(`Panier de ${customerName} vidé`)
  }

  const handleCreateOrder = (customerId: string, customerName: string) => {
    const orderId = createOrder(customerId)
    if (orderId) {
      toast.success(`Commande créée pour ${customerName}`)
    } else {
      toast.error("Erreur lors de la création de la commande")
    }
  }

  const stats = useMemo(() => {
    const totalValue = cartsWithItems.reduce((sum, cart) => sum + cart.totalAmount, 0)
    const totalItems = cartsWithItems.reduce((sum, cart) => sum + cart.items.length, 0)
    return { activeCarts: cartsWithItems.length, totalValue, totalItems }
  }, [cartsWithItems])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Paniers</h1>
        <p className="text-muted-foreground">
          Paniers clients en attente de commande
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Paniers actifs
            </CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeCarts}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Articles en attente
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalItems}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Valeur totale
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">
              {new Intl.NumberFormat("fr-FR", {
                style: "currency",
                currency: "EUR",
              }).format(stats.totalValue)}
            </div>
          </CardContent>
        </Card>
      </div>

      {cartsWithItems.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <ShoppingCart className="h-12 w-12 text-muted-foreground/50" />
            <h3 className="mt-4 text-lg font-medium">Aucun panier actif</h3>
            <p className="text-sm text-muted-foreground">
              Les paniers clients avec des articles apparaîtront ici
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {cartsWithItems.map((cart) => {
            const customerName = cart.customer
              ? `${cart.customer.firstName} ${cart.customer.lastName}`
              : "Client inconnu"

            return (
              <Card key={cart.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                        <User className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{customerName}</CardTitle>
                        <CardDescription>
                          {cart.customer?.email}
                        </CardDescription>
                      </div>
                    </div>
                    <Badge variant="secondary">{cart.items.length} article(s)</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    {cart.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between rounded-lg border p-3"
                      >
                        <div className="flex-1">
                          <p className="font-medium">{getProductName(item.productId)}</p>
                          <p className="text-sm text-muted-foreground">
                            {item.quantity} x{" "}
                            {new Intl.NumberFormat("fr-FR", {
                              style: "currency",
                              currency: "EUR",
                            }).format(item.unitPrice)}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <p className="font-medium">
                            {new Intl.NumberFormat("fr-FR", {
                              style: "currency",
                              currency: "EUR",
                            }).format(item.unitPrice * item.quantity)}
                          </p>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive"
                            onClick={() => handleRemoveItem(item.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <p className="font-medium">Total</p>
                    <p className="text-xl font-bold">
                      {new Intl.NumberFormat("fr-FR", {
                        style: "currency",
                        currency: "EUR",
                      }).format(cart.totalAmount)}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => handleClearCart(cart.customerId, customerName)}
                    >
                      Vider le panier
                    </Button>
                    <Button
                      className="flex-1"
                      onClick={() => handleCreateOrder(cart.customerId, customerName)}
                    >
                      Créer la commande
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
