import Link from "next/link"
import { Store, Instagram } from "lucide-react"
import TikTok from "../../../assets/images/tik-tok.png"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        {/* content*/}
        <div className="flex flex-col items-center gap-10 text-center md:flex-row md:justify-evenly">
          <div className="space-y-4 max-w-xs">
            <div className="flex items-center justify-center gap-2">
              <div className="rounded-lg bg-secondary p-2">
                <Store className="h-6 w-6 text-secondary-foreground" />
              </div>
              <span className="text-xl font-bold">
                Zion Market <span className="text-secondary">24/7</span>
              </span>
            </div>
            <p className="text-sm text-primary-foreground/80">
              Tu 24 de confianza, disponible para todo lo que necesitás en el día.
            </p>
          </div>

          {/* quick links */}
          <div>
            <h3 className="mb-4 font-semibold">Enlaces rápidos</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <Link href="/" className="hover:text-secondary">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-secondary">
                  Productos
                </Link>
              </li>
              <li>
                <Link href="/buy" className="hover:text-secondary">
                  Carrito
                </Link>
              </li>
            </ul>
          </div>

          {/* contact */}
          <div>
            <h3 className="mb-4 font-semibold">Contacto</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>Teléfono: +1 234 567 890</li>
              <li>Dirección: Córdoba 769, Resistencia, Chaco</li>
            </ul>
          </div>

          {/* social media */}
          <div>
            <h3 className="mb-4 font-semibold">Seguinos</h3>
            <div className="flex items-center justify-center gap-4">
              <a href="#" className="text-primary-foreground/80 hover:text-secondary">
                <Image
                  src={TikTok}
                  alt="TikTok"
                  className="h-5 w-5 invert"
                />
              </a>
              <a href="https://www.instagram.com/zionmarket.ok/" className="text-primary-foreground/80 hover:text-secondary">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* bottom line */}
        <div className="mt-8 border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/60">
          © {new Date().getFullYear()} Dev Horizon. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  )
}
