"use client"

import { useState, useEffect } from "react"
import { ArrowDownLeft, ArrowUpRight, RotateCcw, Settings2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useStore } from "@/lib/store"
import type { MovementType } from "@/lib/types"

const typeConfig: Record<MovementType, { icon: React.ElementType; color: string; bgColor: string }> = {
  ENTRY: { icon: ArrowDownLeft, color: "text-accent", bgColor: "bg-accent/10" },
  EXIT: { icon: ArrowUpRight, color: "text-destructive", bgColor: "bg-destructive/10" },
  RETURN: { icon: RotateCcw, color: "text-chart-2", bgColor: "bg-chart-2/10" },
  ADJUSTMENT: { icon: Settings2, color: "text-muted-foreground", bgColor: "bg-secondary" },
}

export function RecentMovements() {
  const { stockMovements = [], products = [] } = useStore()
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])
  
  const recentMovements = stockMovements.slice(0, 5)

  const formatDate = (date: Date) => {
    if (!mounted) {
      // Return a stable format during SSR to avoid hydration mismatch
      return ""
    }
    return new Intl.DateTimeFormat("fr-FR", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date)
  }

  const getProductName = (productId: string) => {
    const product = products.find((p) => p.id === productId)
    return product?.name || "Produit inconnu"
  }

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="text-lg">Mouvements Récents</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentMovements.map((movement) => {
            const config = typeConfig[movement.type]
            const Icon = config.icon
            const isPositive = movement.type === "ENTRY" || movement.type === "RETURN"

            return (
              <div
                key={movement.id}
                className="flex items-center gap-4 rounded-lg border border-border bg-secondary/30 p-3"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${config.bgColor} ${config.color}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{getProductName(movement.productId)}</p>
                  <p className="text-sm text-muted-foreground truncate">
                    {movement.reason}
                  </p>
                </div>
                <div className="text-right">
                  <Badge
                    variant={isPositive ? "default" : "destructive"}
                    className={isPositive ? "bg-accent text-accent-foreground" : ""}
                  >
                    {isPositive ? "+" : "-"}{Math.abs(movement.quantity)}
                  </Badge>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {formatDate(movement.movementDate)}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
