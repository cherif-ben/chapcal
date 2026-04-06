"use client"

import Link from "next/link"
import { Plus, Warehouse, ArrowDownLeft, Receipt, Users, FolderTree } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function QuickActions() {
  const actions = [
    {
      title: "Nouveau Produit",
      description: "Ajouter au catalogue",
      icon: Plus,
      href: "/products",
      color: "bg-primary text-primary-foreground hover:bg-primary/90",
    },
    {
      title: "Entrée Stock",
      description: "Enregistrer une réception",
      icon: ArrowDownLeft,
      href: "/movements",
      color: "bg-accent text-accent-foreground hover:bg-accent/90",
    },
    {
      title: "Inventaire",
      description: "Voir les niveaux",
      icon: Warehouse,
      href: "/inventory",
      color: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    },
    {
      title: "Commandes",
      description: "Gérer les commandes",
      icon: Receipt,
      href: "/orders",
      color: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    },
    {
      title: "Clients",
      description: "Base clients",
      icon: Users,
      href: "/customers",
      color: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    },
    {
      title: "Catégories",
      description: "Organiser le catalogue",
      icon: FolderTree,
      href: "/categories",
      color: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    },
  ]

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="text-lg">Actions Rapides</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 sm:grid-cols-2">
          {actions.map((action) => (
            <Button
              key={action.title}
              variant="ghost"
              className={`h-auto flex-col items-start gap-1 p-4 ${action.color}`}
              asChild
            >
              <Link href={action.href}>
                <div className="flex w-full items-center gap-2">
                  <action.icon className="h-5 w-5" />
                  <span className="font-medium">{action.title}</span>
                </div>
                <span className="text-xs opacity-80">{action.description}</span>
              </Link>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
