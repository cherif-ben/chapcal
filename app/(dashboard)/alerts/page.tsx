"use client"

import { useMemo } from "react"
import { AlertTriangle, Package, ArrowRight, MapPin } from "lucide-react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useStore } from "@/lib/store"

export default function AlertsPage() {
  const { products, stockItems, categories } = useStore()

  const stockWithProducts = useMemo(() => {
    return stockItems.map((stock) => {
      const product = products.find((p) => p.id === stock.productId)
      const category = product ? categories.find((c) => c.id === product.categoryId) : null
      return { ...stock, product, category }
    }).filter((s) => s.product && s.product.isActive)
  }, [stockItems, products, categories])
  
  const lowStockItems = stockWithProducts
    .filter((s) => s.quantity < s.minQuantity)
    .sort((a, b) => a.quantity / a.minQuantity - b.quantity / b.minQuantity)

  const outOfStockItems = stockWithProducts.filter((s) => s.quantity === 0)
  const criticalItems = stockWithProducts.filter(
    (s) => s.quantity > 0 && s.quantity <= s.minQuantity * 0.5
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Alertes Stock</h1>
        <p className="text-muted-foreground">
          Surveillez les niveaux de stock critiques
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-destructive/50 bg-destructive/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Rupture de stock
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-destructive">
              {outOfStockItems.length}
            </div>
            <p className="text-xs text-muted-foreground">produit(s)</p>
          </CardContent>
        </Card>

        <Card className="border-warning/50 bg-warning/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Stock critique
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-warning">
              {criticalItems.length}
            </div>
            <p className="text-xs text-muted-foreground">
              sous 50% du seuil
            </p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total alertes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{lowStockItems.length}</div>
            <p className="text-xs text-muted-foreground">produit(s) concerné(s)</p>
          </CardContent>
        </Card>
      </div>

      {lowStockItems.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="rounded-full bg-accent/10 p-4 mb-4">
              <Package className="h-8 w-8 text-accent" />
            </div>
            <h3 className="text-lg font-medium">Aucune alerte</h3>
            <p className="text-muted-foreground mt-1 text-center">
              Tous vos produits ont un niveau de stock suffisant
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {lowStockItems.map((item) => {
            const percentage = Math.round(
              (item.quantity / item.minQuantity) * 100
            )
            const isOutOfStock = item.quantity === 0
            const isCritical = percentage <= 50

            return (
              <Card
                key={item.id}
                className={
                  isOutOfStock
                    ? "border-destructive/50"
                    : isCritical
                    ? "border-warning/50"
                    : "border-border"
                }
              >
                <CardContent className="p-4">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-4">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                          isOutOfStock
                            ? "bg-destructive/10 text-destructive"
                            : "bg-warning/10 text-warning"
                        }`}
                      >
                        <AlertTriangle className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium">{item.product?.name}</h3>
                          <Badge
                            variant={isOutOfStock ? "destructive" : "secondary"}
                          >
                            {isOutOfStock ? "Rupture" : "Stock bas"}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          SKU: {item.product?.sku} | Catégorie: {item.category?.name || "Non classé"}
                        </p>
                        <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          {item.location}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 sm:ml-auto">
                      <div className="w-32">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Stock</span>
                          <span
                            className={
                              isOutOfStock
                                ? "text-destructive font-medium"
                                : "font-medium"
                            }
                          >
                            {item.quantity} / {item.minQuantity}
                          </span>
                        </div>
                        <Progress
                          value={percentage}
                          className="h-2 bg-secondary"
                        />
                      </div>
                      <Button variant="outline" size="sm" asChild>
                        <Link href="/movements">
                          Réapprovisionner
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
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
