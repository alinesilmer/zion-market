
import { mockProducts } from "@/src/utils/mockData"
import { ProductCard } from "@/src/components/molecules/Product/ProductCard"

export function FeaturedProducts() {
  const featuredProducts = mockProducts.slice(0, 5)

  return (
    <section className="py-16">
      <div className="container mx-auto px-10">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <h2 className="text-balance text-3xl font-bold text-foreground md:text-4xl">Productos Destacados</h2>
            <p className="mt-4 text-pretty text-gray-400 -foreground">Mirá nuestros productos más pedidos</p>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
