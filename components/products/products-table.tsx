"use client"

import { useState } from "react"
import { MoreHorizontal, Pencil, Trash2, ArrowUpDown, Check, X } from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useStore } from "@/lib/store"
import type { Product } from "@/lib/types"
import { toast } from "sonner"

interface ProductsTableProps {
  products: Product[]
  onEdit: (product: Product) => void
}

type SortField = "name" | "sku" | "price"

export function ProductsTable({ products, onEdit }: ProductsTableProps) {
  const { deleteProduct, categories, stockItems } = useStore()
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [sortField, setSortField] = useState<SortField>("name")
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc")

  const sortedProducts = [...products].sort((a, b) => {
    const aVal = a[sortField]
    const bVal = b[sortField]
    if (typeof aVal === "string" && typeof bVal === "string") {
      return sortDirection === "asc"
        ? aVal.localeCompare(bVal)
        : bVal.localeCompare(aVal)
    }
    if (typeof aVal === "number" && typeof bVal === "number") {
      return sortDirection === "asc" ? aVal - bVal : bVal - aVal
    }
    return 0
  })

  const handleSort = (field: SortField) => {
    if (field === sortField) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const handleDelete = () => {
    if (deleteId) {
      deleteProduct(deleteId)
      toast.success("Produit supprimé avec succès")
      setDeleteId(null)
    }
  }

  const getStockStatus = (productId: string) => {
    const stock = stockItems.find((s) => s.productId === productId)
    if (!stock || stock.quantity === 0) {
      return { label: "Rupture", variant: "destructive" as const, quantity: 0, location: "-" }
    }
    if (stock.quantity < stock.minQuantity) {
      return { label: "Stock bas", variant: "destructive" as const, quantity: stock.quantity, location: stock.location }
    }
    if (stock.quantity < stock.minQuantity * 1.5) {
      return { label: "Attention", variant: "secondary" as const, quantity: stock.quantity, location: stock.location }
    }
    return { label: "OK", variant: "default" as const, quantity: stock.quantity, location: stock.location }
  }

  const getCategoryName = (categoryId: string) => {
    const cat = categories.find((c) => c.id === categoryId)
    return cat?.name || "Non classé"
  }

  const SortHeader = ({
    field,
    children,
  }: {
    field: SortField
    children: React.ReactNode
  }) => (
    <Button
      variant="ghost"
      size="sm"
      className="-ml-3 h-8 text-muted-foreground hover:text-foreground"
      onClick={() => handleSort(field)}
    >
      {children}
      <ArrowUpDown className="ml-2 h-4 w-4" />
    </Button>
  )

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-12 text-center">
        <p className="text-lg font-medium">Aucun produit trouvé</p>
        <p className="text-sm text-muted-foreground">
          Ajustez vos filtres ou ajoutez un nouveau produit
        </p>
      </div>
    )
  }

  return (
    <>
      <div className="rounded-lg border border-border">
        <Table>
          <TableHeader>
            <TableRow className="bg-secondary/50">
              <TableHead>
                <SortHeader field="name">Produit</SortHeader>
              </TableHead>
              <TableHead>
                <SortHeader field="sku">SKU</SortHeader>
              </TableHead>
              <TableHead>Catégorie</TableHead>
              <TableHead className="text-center">Quantité</TableHead>
              <TableHead className="text-right">
                <SortHeader field="price">Prix</SortHeader>
              </TableHead>
              <TableHead>Stock</TableHead>
              <TableHead>Emplacement</TableHead>
              <TableHead className="text-center">Actif</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedProducts.map((product) => {
              const stockStatus = getStockStatus(product.id)
              return (
                <TableRow key={product.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{product.name}</p>
                      <p className="text-xs text-muted-foreground line-clamp-1">
                        {product.description}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-sm text-muted-foreground">
                    {product.sku}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{getCategoryName(product.categoryId)}</Badge>
                  </TableCell>
                  <TableCell className="text-center font-medium">
                    {stockStatus.quantity}
                  </TableCell>
                  <TableCell className="text-right">
                    {new Intl.NumberFormat("fr-FR", {
                      style: "currency",
                      currency: "EUR",
                    }).format(product.price)}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={stockStatus.variant}
                      className={
                        stockStatus.variant === "default"
                          ? "bg-accent text-accent-foreground"
                          : ""
                      }
                    >
                      {stockStatus.label}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono text-sm">
                    {stockStatus.location}
                  </TableCell>
                  <TableCell className="text-center">
                    {product.isActive ? (
                      <Check className="mx-auto h-4 w-4 text-accent" />
                    ) : (
                      <X className="mx-auto h-4 w-4 text-muted-foreground" />
                    )}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Actions</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => onEdit(product)}>
                          <Pencil className="mr-2 h-4 w-4" />
                          Modifier
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => setDeleteId(product.id)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Supprimer
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmer la suppression</AlertDialogTitle>
            <AlertDialogDescription>
              Cette action est irréversible. Le produit et son stock associé seront définitivement supprimés.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Supprimer
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
