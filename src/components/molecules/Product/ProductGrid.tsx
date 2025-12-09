"use client"

import type { Product } from "@/src/utils/CartContext"
import { ProductCard } from "./ProductCard"

interface ProductGridProps {
  products: Product[]
  variant?: "grid" | "list"
}

export function ProductGrid({ products, variant = "grid" }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="col-span-full py-16 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
          <svg className="w-8 h-8 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
            />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-foreground mb-2">No se encontraron productos</h3>
        <p className="text-muted-foreground">Tratá de ajustar tu búsqueda o criterio de filtro</p>
      </div>
    )
  }

  if (variant === "list") {
    return (
      <div className="space-y-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} variant="list" />
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} variant="grid" />
      ))}
    </div>
  )
}
