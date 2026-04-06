"use client"

import { useState, useMemo } from "react"
import { Search, Filter, Warehouse, Package, AlertTriangle, MapPin } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { useStore } from "@/lib/store"

export default function InventoryPage() {
  const { products, stockItems, categories } = useStore()
  const [search, setSearch] = useState("")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const stockWithProducts = useMemo(() => {
    return stockItems.map((stock) => {
      const product = products.find((p) => p.id === stock.productId)
      return { ...stock, product }
    }).filter((s) => s.product)
  }, [stockItems, products])

  const filteredStock = useMemo(() => {
    return stockWithProducts.filter((item) => {
      const product = item.product!
      
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.sku.toLowerCase().includes(search.toLowerCase()) ||
        item.location.toLowerCase().includes(search.toLowerCase())

      const matchesCategory =
        categoryFilter === "all" || product.categoryId === categoryFilter

      let matchesStatus = true
      if (statusFilter === "out") {
        matchesStatus = item.quantity === 0
      } else if (statusFilter === "low") {
        matchesStatus = item.quantity > 0 && item.quantity < item.minQuantity
      } else if (statusFilter === "ok") {
        matchesStatus = item.quantity >= item.minQuantity
      }

      return matchesSearch && matchesCategory && matchesStatus
    })
  }, [stockWithProducts, search, categoryFilter, statusFilter])

  const stats = useMemo(() => {
    const total = stockItems.length
    const outOfStock = stockItems.filter((s) => s.quantity === 0).length
    const lowStock = stockItems.filter((s) => s.quantity > 0 && s.quantity < s.minQuantity).length
    const totalItems = stockItems.reduce((sum, s) => sum + s.quantity, 0)
    return { total, outOfStock, lowStock, totalItems }
  }, [stockItems])

  const getStockStatus = (quantity: number, minQuantity: number) => {
    if (quantity === 0) return { label: "Rupture", variant: "destructive" as const }
    if (quantity < minQuantity) return { label: "Bas", variant: "destructive" as const }
    if (quantity < minQuantity * 1.5) return { label: "Attention", variant: "secondary" as const }
    return { label: "OK", variant: "default" as const }
  }

  const getStockProgress = (quantity: number, maxQuantity: number) => {
    return Math.min((quantity / maxQuantity) * 100, 100)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Inventaire</h1>
        <p className="text-muted-foreground">
          Vue d&apos;ensemble des niveaux de stock par produit
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Références
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">produits suivis</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Articles en stock
            </CardTitle>
            <Warehouse className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalItems}</div>
            <p className="text-xs text-muted-foreground">unités totales</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Stock bas
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{stats.lowStock}</div>
            <p className="text-xs text-muted-foreground">sous le seuil minimum</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Ruptures
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{stats.outOfStock}</div>
            <p className="text-xs text-muted-foreground">produits épuisés</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Rechercher par produit, SKU ou emplacement..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-[160px]">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Catégorie" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes</SelectItem>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Statut" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous</SelectItem>
                  <SelectItem value="ok">Stock OK</SelectItem>
                  <SelectItem value="low">Stock bas</SelectItem>
                  <SelectItem value="out">Rupture</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-4 text-sm text-muted-foreground">
            {filteredStock.length} article(s) affiché(s)
          </div>
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow className="bg-secondary/50">
                  <TableHead>Produit</TableHead>
                  <TableHead>SKU</TableHead>
                  <TableHead className="text-center">Quantité</TableHead>
                  <TableHead>Niveau</TableHead>
                  <TableHead className="text-center">Min / Max</TableHead>
                  <TableHead>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      Emplacement
                    </div>
                  </TableHead>
                  <TableHead>Statut</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStock.map((item) => {
                  const status = getStockStatus(item.quantity, item.minQuantity)
                  const progress = getStockProgress(item.quantity, item.maxQuantity)
                  return (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">
                        {item.product?.name}
                      </TableCell>
                      <TableCell className="font-mono text-sm text-muted-foreground">
                        {item.product?.sku}
                      </TableCell>
                      <TableCell className="text-center font-bold">
                        {item.quantity}
                      </TableCell>
                      <TableCell className="w-[150px]">
                        <Progress 
                          value={progress} 
                          className="h-2"
                        />
                      </TableCell>
                      <TableCell className="text-center text-sm text-muted-foreground">
                        {item.minQuantity} / {item.maxQuantity}
                      </TableCell>
                      <TableCell className="font-mono text-sm">
                        {item.location}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={status.variant}
                          className={
                            status.variant === "default"
                              ? "bg-accent text-accent-foreground"
                              : ""
                          }
                        >
                          {status.label}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
