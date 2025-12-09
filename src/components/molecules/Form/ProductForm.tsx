"use client"

import type React from "react"
import { useState } from "react"
import Input from "@/src/components/atoms/Input/Input"
import Button from "@/src/components/atoms/Button/Button"
import Alert from "@/src/components/atoms/Alert/Alert"
import { Package, DollarSign, Hash, List } from "lucide-react"

export interface ProductFormData {
  name: string
  price: number
  stock: number
  category: string
  image: string
  description?: string
}

interface ProductFormProps {
  initialData?: Partial<ProductFormData>
  onSubmit: (data: ProductFormData) => Promise<void>
  onCancel?: () => void
}

const ProductForm: React.FC<ProductFormProps> = ({ initialData, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<ProductFormData>({
    name: initialData?.name || "",
    price: initialData?.price || 0,
    stock: initialData?.stock || 0,
    category: initialData?.category || "",
    image: initialData?.image || "",
    description: initialData?.description || "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  const handleChange = (field: keyof ProductFormData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess(false)

    // validation
    if (!formData.name || !formData.price || !formData.category) {
      setError("Please fill in all required fields")
      return
    }

    if (formData.price <= 0) {
      setError("Price must be greater than 0")
      return
    }

    setIsLoading(true)
    try {
      // TODO: Replace with actual API call 
      await onSubmit(formData)
      setSuccess(true)

      if (!initialData) {
        setFormData({
          name: "",
          price: 0,
          stock: 0,
          category: "",
          image: "",
          description: "",
        })
      }
    } catch (err) {
      setError("Failed to save product. Please try again.")
      console.error("Product form error:", err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <Alert variant="error" title="Error">
          {error}
        </Alert>
      )}

      {success && (
        <Alert variant="success" title="Success">
          ¡Producto {initialData ? "updated" : "created"} exitosamente!
        </Alert>
      )}

      <Input
        label="Product Name"
        placeholder="e.g., Fresh Milk"
        value={formData.name}
        onChange={(e) => handleChange("name", e.target.value)}
        icon={<Package className="w-5 h-5" />}
        required
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          type="number"
          label="Price"
          placeholder="0.00"
          value={formData.price}
          onChange={(e) => handleChange("price", Number.parseFloat(e.target.value) || 0)}
          icon={<DollarSign className="w-5 h-5" />}
          step="0.01"
          min="0"
          required
        />

        <Input
          type="number"
          label="Stock Quantity"
          placeholder="0"
          value={formData.stock}
          onChange={(e) => handleChange("stock", Number.parseInt(e.target.value) || 0)}
          icon={<Hash className="w-5 h-5" />}
          min="0"
        />
      </div>

      <Input
        label="Category"
        placeholder="e.g., Dairy, Snacks, Beverages"
        value={formData.category}
        onChange={(e) => handleChange("category", e.target.value)}
        icon={<List className="w-5 h-5" />}
        required
      />

      <Input
        label="Image URL"
        placeholder="https://example.com/image.jpg"
        value={formData.image}
        onChange={(e) => handleChange("image", e.target.value)}
        helperText="Enter the URL of the product image"
      />

      <div className="w-full">
        <label className="block text-sm font-medium text-foreground mb-2">Descripción</label>
        <textarea
          className="w-full px-4 py-2.5 bg-background border-2 border-input rounded-lg text-foreground placeholder:text-muted-foreground transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent min-h-[100px]"
          placeholder="Enter product description..."
          value={formData.description}
          onChange={(e) => handleChange("description", e.target.value)}
        />
      </div>

      <div className="flex gap-3 pt-4">
        <Button type="submit" variant="primary" size="lg" isLoading={isLoading} className="flex-1">
          {initialData ? "Update Product" : "Create Product"}
        </Button>

        {onCancel && (
          <Button type="button" variant="outline" size="lg" onClick={onCancel} className="flex-1 bg-transparent">
            Cancel
          </Button>
        )}
      </div>
    </form>
  )
}

export default ProductForm
