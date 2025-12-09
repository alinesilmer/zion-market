"use client"

import { Search, SlidersHorizontal, X } from "lucide-react"
import { useState } from "react"
import Input from "@/src/components/atoms/Input/Input"
import Button from "@/src/components/atoms/Button/Button"

interface ProductSearchProps {
  onSearch: (query: string) => void
  onCategoryFilter: (category: string) => void
  categories: string[]
  selectedCategory: string
}

export function ProductSearch({ onSearch, onCategoryFilter, categories, selectedCategory }: ProductSearchProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [showFilters, setShowFilters] = useState(false)

  const handleSearch = (value: string) => {
    setSearchQuery(value)
    onSearch(value)
  }

  const handleCategorySelect = (category: string) => {
    onCategoryFilter(category)
  }

  const clearFilters = () => {
    setSearchQuery("")
    onSearch("")
    onCategoryFilter("All")
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        <div className="flex-1">
          <Input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            icon={<Search className="w-5 h-5" />}
          />
        </div>
        <Button variant="outline" size="md" onClick={() => setShowFilters(!showFilters)} className="px-4">
          <SlidersHorizontal className="w-5 h-5" />
        </Button>
        {(searchQuery || selectedCategory !== "All") && (
          <Button variant="ghost" size="md" onClick={clearFilters} className="px-4">
            <X className="w-5 h-5" />
          </Button>
        )}
      </div>

      {showFilters && (
        <div className="p-4 bg-muted/50 rounded-lg border-2 border-border animate-in slide-in-from-top-2 duration-200">
          <h3 className="font-semibold text-foreground mb-3">Filtrar por Categoría</h3>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategorySelect(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  selectedCategory === category
                    ? "bg-secondary text-secondary-foreground shadow-sm"
                    : "bg-background text-foreground border-2 border-border hover:border-secondary"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
