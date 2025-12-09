"use client"

import { categories } from "@/src/utils/mockData"
import { Card } from "../../atoms/Card/Card"
import Image from "next/image"

type CategoryGridProps = {
  selectedCategory: string | null
  onSelectCategory: (category: string | null) => void
}

export function CategoryGrid({
  selectedCategory,
  onSelectCategory,
}: CategoryGridProps) {
  return (
    <section className="bg-background mt-6 rounded-xl py-4 sm:py-6">
      <div className="container mx-auto px-4">
        <div
          className="
            flex flex-nowrap gap-3 overflow-x-auto pb-2 [-webkit-overflow-scrolling:touch]
            sm:grid sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 sm:gap-4 sm:overflow-visible
          "
        >
          {categories.map((category) => {
            const isSelected = selectedCategory === category.name

            return (
              <button
                key={category.name}
                type="button"
                onClick={() =>
                  onSelectCategory(isSelected ? null : category.name)
                }
                className="text-left flex-none w-28 sm:w-auto"
              >
                <Card
                  className={`
                    group relative aspect-[3/4] cursor-pointer overflow-hidden
                    rounded-lg border-0 bg-transparent p-0 shadow-none
                    transition
                    ${isSelected ? "ring-2 ring-amber-400" : ""}
                  `}
                >
                  <div className="relative h-full w-full">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="
                        object-cover transition
                        duration-500
                        group-hover:scale-110
                        group-hover:blur-sm
                      "
                    />

                    <div
                      className="
                        absolute inset-0
                        bg-black/30
                        transition
                        group-hover:bg-black/60
                      "
                    />

                    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-2 text-center">
                      <h3
                        className={`
                          text-sm sm:text-base md:text-lg font-extrabold uppercase tracking-wide
                          text-white drop-shadow
                          transition duration-300
                          group-hover:scale-110
                          group-hover:text-amber-400
                          ${isSelected ? "text-amber-400 scale-110" : ""}
                        `}
                      >
                        {category.name}
                      </h3>
                    </div>
                  </div>
                </Card>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
