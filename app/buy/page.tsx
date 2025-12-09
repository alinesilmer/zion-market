"use client"

import { Navbar } from "@/src/components/UI/Navbar/Navbar"
import { Footer } from "@/src/components/UI/Footer/Footer"
import { useCart } from "@/src/utils/CartContext"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/src/components/atoms/Card/Card";
import Button from "@/src/components/atoms/Button/Button"
import { Minus, Plus, Trash2, MessageCircle } from "lucide-react"
import Link from "next/link"

export default function BuyPage() {
  const { cart, updateQuantity, removeFromCart, getTotalPrice, clearCart } = useCart()

  // generate wpp msg
  // TODO: Reemplazar con el número real de WhatsApp 
  const generateWhatsAppMessage = () => {
    const phoneNumber = "+1234567890" 
    let message = "¡Hola! Me gustaría hacer un pedido:\n\n"

    cart.forEach((item) => {
      message += `${item.quantity}x ${item.name} - $${(item.price * item.quantity).toFixed(2)}\n`
    })

    message += `\nTotal: $${getTotalPrice().toFixed(2)}\n\n¡Muchas gracias!`

    const encodedMessage = encodeURIComponent(message)
    return `https://wa.me/${phoneNumber}?text=${encodedMessage}`
  }

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20">
          <Card className="mx-auto max-w-md text-center">
            <CardContent className="pt-12 pb-12">
              <div className="mb-6 text-6xl">🛒</div>
              <h2 className="text-2xl font-bold text-foreground">Tu carrito está vacío</h2>
              <p className="mt-2 text-gray-300">
                ¡Agregá algunos productos para comenzar!
              </p>
              <Link href="/products">
                <Button className="mt-6 bg-secondary text-secondary-foreground hover:bg-secondary/90">
                  Ver productos
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        <h1 className="mb-8 text-4xl font-bold text-foreground">Carrito de compras</h1>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* cart items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    {/* product img */}
                    <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    {/* product info */}
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <h3 className="font-semibold text-foreground">{item.name}</h3>
                        <p className="mt-1 font-bold text-secondary">
                          ${item.price.toFixed(2)}
                        </p>
                      </div>

                      {/* quantity mgmt */}
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-10 w-10 text-white bg-transparent"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus className="h-8 w-8" />
                          </Button>
                          <span className="w-12 text-center text-gray-300 font-semibold">
                            {item.quantity}
                          </span>
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-10 w-10 text-white bg-transparent"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            disabled={item.quantity >= item.stock}
                          >
                            <Plus className="h-8 w-8" />
                          </Button>
                        </div>

                        <Button
                          size="sm"
                          variant="ghost"
                          className="ml-auto text-destructive hover:bg-destructive/10"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <Trash2 className="h-6 w-6" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* order summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="text-white text-2xl">Resumen del pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-300">
                      {item.quantity}x {item.name}
                    </span>
                    <span className="font-semibold text-foreground">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}

                <div className="border-t border-border pt-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-secondary text-2xl">
                      ${getTotalPrice().toFixed(2)}
                    </span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-3">
                {/* TODO: change w/ real WhatsApp  */}
                <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90">
                  <a href={generateWhatsAppMessage()} target="_blank" rel="noopener noreferrer">
                    Finalizar compra por WhatsApp
                  </a>
                </Button>
                <Button
                  variant="outline"
                  className="w-full bg-transparent"
                  onClick={clearCart}
                >
                  Vaciar carrito
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
