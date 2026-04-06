"use client"

import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { useStore } from "@/lib/store"
import type { MovementType } from "@/lib/types"
import { toast } from "sonner"

const movementSchema = z.object({
  productId: z.string().min(1, "Le produit est requis"),
  type: z.enum(["ENTRY", "EXIT", "RETURN", "ADJUSTMENT"]),
  quantity: z.coerce.number().min(1, "La quantité doit être supérieure à 0"),
  reason: z.string().min(1, "La raison est requise"),
  reference: z.string().optional(),
})

type MovementFormValues = z.infer<typeof movementSchema>

interface MovementFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  defaultType?: MovementType
}

const typeLabels: Record<MovementType, string> = {
  ENTRY: "Entrée de stock",
  EXIT: "Sortie de stock",
  RETURN: "Retour produit",
  ADJUSTMENT: "Ajustement d'inventaire",
}

const reasonPlaceholders: Record<MovementType, string> = {
  ENTRY: "Ex: Réapprovisionnement fournisseur",
  EXIT: "Ex: Commande client, Vente boutique",
  RETURN: "Ex: Retour client - défaut produit",
  ADJUSTMENT: "Ex: Correction suite inventaire",
}

export function MovementForm({
  open,
  onOpenChange,
  defaultType = "ENTRY",
}: MovementFormProps) {
  const { products, stockItems, addStockMovement } = useStore()

  const form = useForm<MovementFormValues>({
    resolver: zodResolver(movementSchema),
    defaultValues: {
      productId: "",
      type: defaultType,
      quantity: 1,
      reason: "",
      reference: "",
    },
  })

  useEffect(() => {
    if (open) {
      form.reset({
        productId: "",
        type: defaultType,
        quantity: 1,
        reason: "",
        reference: "",
      })
    }
  }, [open, defaultType, form])

  const selectedProductId = form.watch("productId")
  const movementType = form.watch("type")
  
  const selectedStock = stockItems.find((s) => s.productId === selectedProductId)
  const selectedProduct = products.find((p) => p.id === selectedProductId)

  const onSubmit = (values: MovementFormValues) => {
    const stock = stockItems.find((s) => s.productId === values.productId)
    
    if (values.type === "EXIT" && stock && values.quantity > stock.quantity) {
      toast.error("Quantité insuffisante en stock")
      return
    }

    addStockMovement({
      productId: values.productId,
      stockItemId: stock?.id || "",
      type: values.type,
      quantity: values.quantity,
      reason: values.reason,
      reference: values.reference || undefined,
    })

    toast.success(`${typeLabels[values.type]} enregistrée`)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[450px]">
        <DialogHeader>
          <DialogTitle>{typeLabels[defaultType]}</DialogTitle>
          <DialogDescription>
            Enregistrez un nouveau mouvement de stock
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Type de mouvement</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="ENTRY">Entrée</SelectItem>
                      <SelectItem value="EXIT">Sortie</SelectItem>
                      <SelectItem value="RETURN">Retour</SelectItem>
                      <SelectItem value="ADJUSTMENT">Ajustement</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="productId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Produit</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner un produit" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {products.filter(p => p.isActive).map((product) => {
                        const stock = stockItems.find(s => s.productId === product.id)
                        return (
                          <SelectItem key={product.id} value={product.id}>
                            {product.name} ({stock?.quantity || 0} en stock)
                          </SelectItem>
                        )
                      })}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="quantity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Quantité
                    {selectedStock && movementType === "EXIT" && (
                      <span className="ml-2 text-muted-foreground font-normal">
                        (max: {selectedStock.quantity})
                      </span>
                    )}
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="1"
                      max={
                        movementType === "EXIT" && selectedStock
                          ? selectedStock.quantity
                          : undefined
                      }
                      {...field}
                    />
                  </FormControl>
                  {movementType === "ADJUSTMENT" && (
                    <FormDescription>
                      Utilisez une valeur négative pour réduire le stock
                    </FormDescription>
                  )}
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="reason"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Raison</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder={reasonPlaceholders[movementType]}
                      rows={2}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="reference"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Référence (optionnel)</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Ex: PO-2024-001, ORD-2024-123"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Numéro de commande, bon de livraison, etc.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Annuler
              </Button>
              <Button
                type="submit"
                className={
                  movementType === "ENTRY" || movementType === "RETURN"
                    ? "bg-accent text-accent-foreground hover:bg-accent/90"
                    : ""
                }
              >
                Enregistrer
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
