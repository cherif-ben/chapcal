"use client"

import { ArrowDownLeft, ArrowUpRight, RotateCcw, Settings2 } from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import type { StockMovement, MovementType } from "@/lib/types"
import { useStore } from "@/lib/store"

interface MovementsListProps {
  movements: StockMovement[]
}

const typeConfig: Record<MovementType, { icon: React.ElementType; color: string; bgColor: string; label: string }> = {
  ENTRY: { icon: ArrowDownLeft, color: "text-accent", bgColor: "bg-accent/10", label: "Entrée" },
  EXIT: { icon: ArrowUpRight, color: "text-destructive", bgColor: "bg-destructive/10", label: "Sortie" },
  RETURN: { icon: RotateCcw, color: "text-chart-2", bgColor: "bg-chart-2/10", label: "Retour" },
  ADJUSTMENT: { icon: Settings2, color: "text-muted-foreground", bgColor: "bg-secondary", label: "Ajustement" },
}

export function MovementsList({ movements }: MovementsListProps) {
  const { products } = useStore()

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("fr-FR", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date)
  }

  const getProductName = (productId: string) => {
    const product = products.find((p) => p.id === productId)
    return product?.name || "Produit inconnu"
  }

  if (movements.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center border border-border rounded-lg">
        <div className="rounded-full bg-secondary p-4 mb-4">
          <ArrowDownLeft className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium">Aucun mouvement</h3>
        <p className="text-muted-foreground mt-1">
          Aucun mouvement de stock ne correspond à vos critères
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-border">
      <Table>
        <TableHeader>
          <TableRow className="bg-secondary/50">
            <TableHead>Type</TableHead>
            <TableHead>Produit</TableHead>
            <TableHead className="text-right">Quantité</TableHead>
            <TableHead>Raison</TableHead>
            <TableHead>Référence</TableHead>
            <TableHead>Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {movements.map((movement) => {
            const config = typeConfig[movement.type]
            const Icon = config.icon
            const isPositive = movement.type === "ENTRY" || movement.type === "RETURN"
            const displayQuantity = movement.type === "ADJUSTMENT" 
              ? movement.quantity 
              : Math.abs(movement.quantity)

            return (
              <TableRow key={movement.id}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-lg ${config.bgColor} ${config.color}`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-medium">{config.label}</span>
                  </div>
                </TableCell>
                <TableCell className="font-medium">
                  {getProductName(movement.productId)}
                </TableCell>
                <TableCell className="text-right">
                  <Badge
                    variant={isPositive ? "default" : "destructive"}
                    className={isPositive ? "bg-accent text-accent-foreground" : ""}
                  >
                    {isPositive ? "+" : "-"}{displayQuantity}
                  </Badge>
                </TableCell>
                <TableCell className="max-w-[200px] truncate text-muted-foreground">
                  {movement.reason}
                </TableCell>
                <TableCell className="font-mono text-sm text-muted-foreground">
                  {movement.reference || "-"}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {formatDate(movement.movementDate)}
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
