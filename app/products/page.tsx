"use client"

import { useState } from "react"
import { Navbar } from "@/src/components/UI/Navbar/Navbar"
import { Footer } from "@/src/components/UI/Footer/Footer"
import { ProductCard } from "@/src/components/molecules/Product/ProductCard"
import { mockProducts } from "@/src/utils/mockData"
import Button from "@/src/components/atoms/Button/Button"
import Input from "@/src/components/atoms/Input/Input"
import { Search } from "lucide-react"
import { CategoryGrid } from "@/src/components/molecules/CategoryGrid/CategoryGrid"

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const filteredProducts = mockProducts.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
    const matchesCategory =
      !selectedCategory || product.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8 sm:py-12">
        <div className="mb-6 space-y-4 text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
            ¿Qué estás buscando hoy?
          </h1>

          {/* search bar */}
          <div className="flex w-full justify-center">
            <div className="flex w-full max-w-xl flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Input
                  placeholder="Buscar productos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10"
                />
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              </div>

              
            </div>
          </div>
        </div>

        {/* categories filter */}
        <CategoryGrid
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* products grid */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-base sm:text-lg text-muted-foreground">
              No se encontraron productos
            </p>
          </div>
        )}
      </div>

      <Footer />
    </main>
  )
}
