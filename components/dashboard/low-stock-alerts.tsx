"use client"

import { useMemo } from "react"
import Link from "next/link"
import { AlertTriangle, ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { useStore } from "@/lib/store"

export function LowStockAlerts() {
  const { products, stockItems } = useStore()

  const lowStockItems = useMemo(() => {
    return stockItems
      .map((stock) => {
        const product = products.find((p) => p.id === stock.productId)
        return { ...stock, product }
      })
      .filter((s) => s.product && s.product.isActive && s.quantity < s.minQuantity)
      .sort((a, b) => a.quantity / a.minQuantity - b.quantity / b.minQuantity)
      .slice(0, 4)
  }, [stockItems, products])

  return (
    <Card className="border-border">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-destructive" />
          Alertes Stock Bas
        </CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/alerts" className="text-muted-foreground">
            Voir tout
            <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        {lowStockItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="rounded-full bg-accent/10 p-3 mb-3">
              <AlertTriangle className="h-6 w-6 text-accent" />
            </div>
            <p className="text-sm text-muted-foreground">
              Aucune alerte de stock bas
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {lowStockItems.map((item) => {
              const percentage = Math.round(
                (item.quantity / item.minQuantity) * 100
              )
              return (
                <div key={item.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="font-medium truncate">{item.product?.name}</p>
                      <p className="text-sm text-muted-foreground">
                        SKU: {item.product?.sku}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-medium text-destructive">
                        {item.quantity}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {" "}
                        / {item.minQuantity}
                      </span>
                    </div>
                  </div>
                  <Progress
                    value={percentage}
                    className="h-2 bg-secondary"
                  />
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
