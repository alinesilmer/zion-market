"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/atoms/Card/Card"
import Input from "@/src/components/atoms/Input/Input"
import Button from "@/src/components/atoms/Button/Button"
import { Label } from "@/src/components/atoms/Label/Label"
import { TextArea } from "@/src/components/atoms/TextArea/TextArea"
import { mockProducts } from "@/src/utils/mockData"
import {
  Store,
  LogOut,
  Package,
  Plus,
  Pencil,
  Trash2,
} from "lucide-react"
import { Navbar } from "@/src/components/UI/Navbar/Navbar"


type Product = (typeof mockProducts)[number]

const EMPTY_FORM = {
  name: "",
  price: "",
  category: "",
  stock: "",
  description: "",
  image: "",
}

export default function AdminDashboardPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const [products, setProducts] = useState<Product[]>(mockProducts)
  const [search, setSearch] = useState("")

  const [editingId, setEditingId] = useState<Product["id"] | null>(null)
  const [formData, setFormData] = useState({
    ...EMPTY_FORM,
  })

  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [productToDelete, setProductToDelete] = useState<Product | null>(null)

  // Verificar autenticación
  useEffect(() => {
    const token = localStorage.getItem("admin-token")
    if (!token) {
      router.push("/administrador/login")
    } else {
      setIsAuthenticated(true)
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("admin-token")
    router.push("/administrador/login")
  }

  const handleChange =
    (field: keyof typeof formData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData((prev) => ({
        ...prev,
        [field]: e.target.value,
      }))
    }

  const resetForm = () => {
    setFormData({ ...EMPTY_FORM })
    setEditingId(null)
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const parsedPrice = Number(formData.price || 0)
    const parsedStock = Number(formData.stock || 0)

    if (editingId !== null) {
      // edit product
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingId
            ? {
                ...p,
                name: formData.name,
                price: parsedPrice,
                category: formData.category,
                stock: parsedStock,
                description: formData.description,
                image: formData.image || p.image,
              }
            : p
        )
      )
    } else {
      // add product
      const newProduct: Product = {
        id: Date.now(),
        name: formData.name,
        price: parsedPrice,
        category: formData.category,
        stock: parsedStock,
        description: formData.description,
        image: formData.image || "/placeholder.svg",
      } as unknown as Product

      setProducts((prev) => [newProduct, ...prev])
    }

    resetForm()
  }

  const handleEditProduct = (product: Product) => {
    setEditingId(product.id)
    setFormData({
      name: product.name ?? "",
      price: String(product.price ?? ""),
      category: product.category ?? "",
      stock: String(product.stock ?? ""),
      description: (product as any).description ?? "",
      image: product.image ?? "",
    })
    // mobile form view
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const openDeleteModal = (product: Product) => {
    setProductToDelete(product)
    setDeleteModalOpen(true)
  }

  const closeDeleteModal = () => {
    setDeleteModalOpen(false)
    setProductToDelete(null)
  }

  const handleConfirmDelete = () => {
    if (!productToDelete) return

    setProducts((prev) =>
      prev.filter((p) => p.id !== productToDelete.id)
    )

    if (editingId === productToDelete.id) {
      resetForm()
    }

    closeDeleteModal()
  }

  const filteredProducts = products.filter((p) => {
    const term = search.toLowerCase()
    if (!term) return true
    return (
      p.name.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term)
    )
  })

  if (!isAuthenticated) return null

  return (
    <main className="min-h-screen bg-background">
      {/* header */}
       <Navbar/>

      <section className="container mx-auto px-4 py-8">
         <Button variant="outline" onClick={handleLogout}>
            <LogOut className="mr-2 sh-4 w-4" />
            Cerrar sesión
          </Button>
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight mt-10">
              Gestión de productos
            </h1>
            <p className="mt-3 text-sm text-gray-400">
              A la izquierda ves el listado actual, a la derecha podés
              crear o editar un producto.
            </p>
          </div>

          
        </div>

        <div className="grid gap-8 lg:grid-cols-3 items-start">
          {/* products list */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2">
                <div className="rounded-lg bg-secondary/15 p-2">
                  <Package className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <CardTitle>Productos actuales</CardTitle>
                  <CardDescription className="text-gray-300">
                    {products.length} producto
                    {products.length !== 1 && "s"} en inventario
                  </CardDescription>
                </div>
              </div>

              <div className="w-full max-w-xs">
                <Label
                  htmlFor="search"
                  className="sr-only"
                >
                  Buscar producto
                </Label>
                <Input
                  id="search"
                  placeholder="Buscar por nombre o categoría..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </CardHeader>

            <CardContent>
              {filteredProducts.length === 0 ? (
                <div className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-gray-400">
                  No se encontraron productos con ese criterio.  
                  Probá limpiando el buscador o creando uno nuevo.
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      className="flex flex-col gap-4 rounded-xl border border-secondary bg-primary p-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-start gap-4">
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className="h-14 w-14 rounded-lg object-cover shadow-sm"
                        />
                        <div>
                          <p className="font-semibold text-foreground">
                            {product.name}
                          </p>
                          <p className="text-xs uppercase tracking-wide text-secondary">
                            {product.category}
                          </p>

                         
                        </div>
                      </div>

                      <div className="flex items-end justify-between gap-4 sm:flex-col sm:items-end">
                        <div className="text-right">
                          <p className="text-sm font-semibold text-foreground">
                            ${product.price}
                          </p>
                          <p className="text-xs text-gray-300">
                            {product.stock}{" "}
                            {product.stock === 1
                              ? "unidad"
                              : "unidades"}
                          </p>
                        </div>

                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEditProduct(product)}
                            className="flex items-center gap-1"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            Editar
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openDeleteModal(product)}
                            className="flex items-center gap-1 border-destructive/40 text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Eliminar
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* add / edit product form */}
          <Card className="lg:col-span-1 sticky top-[5.5rem]">
            <CardHeader>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    {editingId ? "Editar producto" : "Agregar producto"}
                  </CardTitle>
                  <CardDescription className="text-gray-300">
                    Completá los datos del producto. Todos los campos
                    marcados con * son obligatorios.
                  </CardDescription>
                </div>

                {editingId && (
                  <span className="rounded-full bg-secondary/15 px-3 py-1 text-xs font-medium text-secondary">
                    Modo edición
                  </span>
                )}
              </div>
            </CardHeader>

            <CardContent>
              {/* TODO: conectar el formulario con el endpoint real de la API */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre *</Label>
                  <Input
                    id="name"
                    placeholder="Ej: Coca Cola 1.5L"
                    required
                    value={formData.name}
                    onChange={handleChange("name")}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="price">Precio *</Label>
                    <Input
                      id="price"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      required
                      value={formData.price}
                      onChange={handleChange("price")}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="stock">Stock *</Label>
                    <Input
                      id="stock"
                      type="number"
                      min={0}
                      placeholder="0"
                      required
                      value={formData.stock}
                      onChange={handleChange("stock")}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">Categoría *</Label>
                  <Input
                    id="category"
                    placeholder="Ej: Bebidas, Snacks, Limpieza..."
                    required
                    value={formData.category}
                    onChange={handleChange("category")}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="image">
                    URL de imagen*
                  </Label>
                  <Input
                    id="image"
                    placeholder="https://..."
                    value={formData.image}
                    onChange={handleChange("image")}
                  />
                </div>

                

                <div className="flex flex-wrap gap-3 pt-2">
                  <Button
                    type="submit"
                    className="flex-1 min-w-[140px] bg-secondary text-secondary-foreground hover:bg-secondary/90"
                  >
                    {editingId ? "Guardar cambios" : "Agregar producto"}
                  </Button>
                  {editingId && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={resetForm}
                      className="min-w-[140px]"
                    >
                      Cancelar edición
                    </Button>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* delete product modal */}
      {deleteModalOpen && productToDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl border border-border bg-background p-6 shadow-xl">
            <h2 className="text-lg font-semibold">
              Eliminar producto
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              ¿Seguro que querés eliminar{" "}
              <span className="font-medium text-foreground">
                {productToDelete.name}
              </span>
              ? Esta acción no se puede deshacer.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={closeDeleteModal}
              >
                Cancelar
              </Button>
              <Button
                onClick={handleConfirmDelete}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90 flex items-center gap-1"
              >
                <Trash2 className="h-4 w-4" />
                Sí, eliminar
              </Button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
