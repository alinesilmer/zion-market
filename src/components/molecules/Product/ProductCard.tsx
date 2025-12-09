"use client"

import { ShoppingCart } from "lucide-react"
import { type Product, useCart } from "@/src/utils/CartContext"
import { useState } from "react"
import Button from "@/src/components/atoms/Button/Button"

interface ProductCardProps {
  product: Product
  variant?: "grid" | "list"
}

export function ProductCard({ product, variant = "grid" }: ProductCardProps) {
  const { addToCart } = useCart()
  const [isAdding, setIsAdding] = useState(false)

  const handleAddToCart = () => {
    setIsAdding(true)
    addToCart(product)
    setTimeout(() => setIsAdding(false), 500)
  }

  if (variant === "list") {
    return (
      <div className="flex gap-4 p-4 bg-card rounded-lg border-2 border-border hover:shadow-lg transition-all duration-200">
        <div className="relative w-32 h-32 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
          <img src={product.image || "https://imgs.search.brave.com/U0E2zOsqEE7H2wJULdn-6FEsqxEUg6Be35qMqD7BNQE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/dmVjdG9yLXByZW1p/dW0vZXJyb3ItNDA0/LXBhZ2luYS1uby1l/bmNvbnRyYWRhLWVy/cm9yLWNvbmNlcHRv/LWZhbGxhLWFjY2Vz/by1hbC1vcmRlbmFk/b3ItY3V0ZS1jYXQt/c2l0aW8td2ViLXBy/b2JsZW1hLWNvbmV4/aW9uLXBhZ2luYS13/ZWItaW50ZXJuZXQt/ZGVzY2FyZ2FkYS1p/bHVzdHJhY2lvbi12/ZWN0b3JpYWwtZ3Jh/ZmljYS1wbGFuYS1h/aXNsYWRhLWZvbmRv/LWJsYW5jb18xOTgy/NzgtMjg5MzYuanBn/P3NlbXQ9YWlzX2lu/Y29taW5nJnc9NzQw/JnE9ODA"} alt={product.name} className="h-full w-full object-cover" />
          {product.stock < 10 && product.stock > 0 && (
            <span className="absolute right-2 top-2 rounded-full bg-destructive px-4 py-5 text-xs font-medium text-destructive-foreground">
              Bajo stock
            </span>
          )}
        </div>
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              {product.category}
            </p>
            <h3 className="mt-1 text-lg font-bold text-foreground">{product.name}</h3>
            <p className="mt-2 text-2xl font-bold text-secondary">
              ${product.price.toFixed(2)}
            </p>
          </div>
          <Button
            variant="secondary"
            size="md"
            onClick={handleAddToCart}
            disabled={isAdding || product.stock === 0}
            className="w-full sm:w-auto"
          >
            <ShoppingCart className="w-4 h-4" />
            {isAdding
              ? "¡Agregado!"
              : product.stock === 0
              ? "Sin stock"
              : "Agregar al carrito"}
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="group overflow-hidden bg-card rounded-lg border-1 border-gray-500 transition-all hover:shadow-xl hover:border-secondary/50">
      <div className="p-4">
        <div className="relative mb-4 aspect-square overflow-hidden rounded-lg bg-muted">
          <img
            src={product.image || "https://imgs.search.brave.com/U0E2zOsqEE7H2wJULdn-6FEsqxEUg6Be35qMqD7BNQE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/dmVjdG9yLXByZW1p/dW0vZXJyb3ItNDA0/LXBhZ2luYS1uby1l/bmNvbnRyYWRhLWVy/cm9yLWNvbmNlcHRv/LWZhbGxhLWFjY2Vz/by1hbC1vcmRlbmFk/b3ItY3V0ZS1jYXQt/c2l0aW8td2ViLXBy/b2JsZW1hLWNvbmV4/aW9uLXBhZ2luYS13/ZWItaW50ZXJuZXQt/ZGVzY2FyZ2FkYS1p/bHVzdHJhY2lvbi12/ZWN0b3JpYWwtZ3Jh/ZmljYS1wbGFuYS1h/aXNsYWRhLWZvbmRv/LWJsYW5jb18xOTgy/NzgtMjg5MzYuanBn/P3NlbXQ9YWlzX2lu/Y29taW5nJnc9NzQw/JnE9ODA"}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
          {product.stock < 10 && product.stock > 0 && (
            <span className="absolute right-2 top-2 rounded-full bg-destructive px-4 py-6 text-xs font-medium text-destructive-foreground shadow-sm">
              Bajo stock
            </span>
          )}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <span className="text-white font-bold text-lg">Sin stock</span>
            </div>
          )}
        </div>
        <div>
          <h3 className="mt-1 font-bold text- text-foreground line-clamp-2">
            {product.name}
          </h3>
          <p className="mt-2 text-2xl font-bold text-secondary">
            ${product.price.toFixed(2)}
          </p>
        </div>
      </div>
      <div className="p-4 pt-0">
        <Button
          variant="secondary"
          size="md"
          onClick={handleAddToCart}
          disabled={isAdding || product.stock === 0}
          className="w-full"
        >
          <ShoppingCart className="w-4 h-4" />
          {isAdding
            ? "Agregado!"
            : product.stock === 0
            ? "Sin stock"
            : "Agregar"}
        </Button>
      </div>
    </div>
  )
}
