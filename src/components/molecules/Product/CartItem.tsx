"use client"

import { Plus, Minus, Trash2 } from "lucide-react"
import { type Product, useCart } from "@/src/utils/CartContext"

interface CartItemProps {
  item: Product & { quantity: number }
}

export function CartItem({ item }: CartItemProps) {
  const { addToCart, removeFromCart, updateQuantity } = useCart()

  const handleIncrease = () => {
    if (item.quantity < item.stock) {
      updateQuantity(item.id, item.quantity + 1)
    }
  }

  const handleDecrease = () => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1)
    } else {
      removeFromCart(item.id)
    }
  }

  const handleRemove = () => {
    removeFromCart(item.id)
  }

  const itemTotal = item.price * item.quantity

  return (
    <div className="flex gap-4 p-4 bg-card rounded-lg border-2 border-border">
      <div className="w-20 h-20 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
        <img src={item.image || "/placeholder.svg"} alt={item.name} className="h-full w-full object-cover" />
      </div>

      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-bold text-foreground">{item.name}</h3>
              <p className="text-xs text-muted-foreground mt-0.5">{item.category}</p>
            </div>
            <button
              onClick={handleRemove}
              className="p-1 rounded-lg hover:bg-destructive/10 text-destructive transition-colors"
              aria-label="Remove item"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          <p className="text-lg font-bold text-secondary mt-2">${item.price.toFixed(2)}</p>
        </div>

        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-2">
            <button
              onClick={handleDecrease}
              className="w-8 h-8 flex items-center justify-center rounded-lg border-2 border-border bg-background hover:bg-muted transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-12 text-center font-bold text-foreground">{item.quantity}</span>
            <button
              onClick={handleIncrease}
              disabled={item.quantity >= item.stock}
              className="w-8 h-8 flex items-center justify-center rounded-lg border-2 border-border bg-background hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Increase quantity"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xl font-bold text-foreground">${itemTotal.toFixed(2)}</p>
        </div>
      </div>
    </div>
  )
}
