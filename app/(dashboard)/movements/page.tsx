"use client"

import { useState, useMemo } from "react"
import { ArrowDownLeft, ArrowUpRight, Search, RotateCcw, Settings2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { MovementsList } from "@/components/movements/movements-list"
import { MovementForm } from "@/components/movements/movement-form"
import { useStore } from "@/lib/store"
import type { MovementType } from "@/lib/types"

export default function MovementsPage() {
  const { stockMovements, products } = useStore()
  const [searchQuery, setSearchQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [formDefaultType, setFormDefaultType] = useState<MovementType>("ENTRY")

  const filteredMovements = useMemo(() => {
    return stockMovements.filter((movement) => {
      const product = products.find((p) => p.id === movement.productId)
      const productName = product?.name || ""
      
      const matchesSearch =
        productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        movement.reason.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (movement.reference?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false)

      const matchesType = typeFilter === "all" || movement.type === typeFilter

      return matchesSearch && matchesType
    })
  }, [stockMovements, products, searchQuery, typeFilter])

  const handleOpenForm = (type: MovementType) => {
    setFormDefaultType(type)
    setIsFormOpen(true)
  }

  const stats = useMemo(() => {
    const entries = stockMovements.filter((m) => m.type === "ENTRY")
    const exits = stockMovements.filter((m) => m.type === "EXIT")
    const returns = stockMovements.filter((m) => m.type === "RETURN")
    const adjustments = stockMovements.filter((m) => m.type === "ADJUSTMENT")
    
    return {
      totalEntries: entries.reduce((sum, m) => sum + Math.abs(m.quantity), 0),
      totalExits: exits.reduce((sum, m) => sum + Math.abs(m.quantity), 0),
      totalReturns: returns.reduce((sum, m) => sum + Math.abs(m.quantity), 0),
      totalAdjustments: adjustments.length,
      entriesCount: entries.length,
      exitsCount: exits.length,
    }
  }, [stockMovements])

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Mouvements de Stock
          </h1>
          <p className="text-muted-foreground">
            Historique complet des entrées, sorties et ajustements
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
            onClick={() => handleOpenForm("ENTRY")}
          >
            <ArrowDownLeft className="mr-2 h-4 w-4" />
            Entrée
          </Button>
          <Button
            variant="outline"
            onClick={() => handleOpenForm("EXIT")}
          >
            <ArrowUpRight className="mr-2 h-4 w-4" />
            Sortie
          </Button>
          <Button
            variant="outline"
            onClick={() => handleOpenForm("RETURN")}
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            Retour
          </Button>
          <Button
            variant="secondary"
            onClick={() => handleOpenForm("ADJUSTMENT")}
          >
            <Settings2 className="mr-2 h-4 w-4" />
            Ajustement
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Entrées
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-accent">+{stats.totalEntries}</p>
            <p className="text-xs text-muted-foreground">
              {stats.entriesCount} opération(s)
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Sorties
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-destructive">
              -{stats.totalExits}
            </p>
            <p className="text-xs text-muted-foreground">
              {stats.exitsCount} opération(s)
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Retours
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-chart-2">+{stats.totalReturns}</p>
            <p className="text-xs text-muted-foreground">articles retournés</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Ajustements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.totalAdjustments}</p>
            <p className="text-xs text-muted-foreground">corrections</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Rechercher par produit, raison ou référence..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les types</SelectItem>
                <SelectItem value="ENTRY">Entrées</SelectItem>
                <SelectItem value="EXIT">Sorties</SelectItem>
                <SelectItem value="RETURN">Retours</SelectItem>
                <SelectItem value="ADJUSTMENT">Ajustements</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-4 text-sm text-muted-foreground">
            {filteredMovements.length} mouvement(s)
          </div>
          <MovementsList movements={filteredMovements} />
        </CardContent>
      </Card>

      <MovementForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        defaultType={formDefaultType}
      />
    </div>
  )
}
