import Link from "next/link"
import Button from "../../atoms/Button/Button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://res.cloudinary.com/dcfkgepmp/image/upload/v1764715316/20251202_1938_Organic_Grocery_Store_remix_01kbgkcge2eyx9b46qy5xrwnxx_wfxaww.png"
          alt="Mini Market 24/7"
          className="h-full w-full object-cover blur-xs scale-105"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* content */}
      <div className="relative z-10">
        <div className="container mx-auto px-4 md:px-0 md:pl-30 py-24 md:py-28">
          <div className="max-w-xl space-y-8 text-center md:text-left mx-auto md:mx-0">
            <h1
              className="
                text-balance
                text-4xl md:text-5xl lg:text-6xl
                font-bold leading-tight tracking-tight
                text-white
              "
            >
              Todo lo que necesitás,{" "}
              <span className="text-secondary">a un clic de distancia</span>
            </h1>

            <p className="text-pretty text-base md:text-lg text-white/80">
              Hacés tu pedido en minutos y lo preparamos al toque. Pasás a
              retirarlo o coordinamos el envío. Simple, rápido y siempre
              disponible.
            </p>

            {/* cta */}
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <Link href="/products">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/40 bg-transparent text-white hover:bg-white/10"
                >
                  Ver categorías
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
