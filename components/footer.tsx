import Link from "next/link"
import { Heart } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <Link href="/" className="font-serif text-2xl font-bold">
              María López
            </Link>
            <p className="text-background/70 mt-2">
              Diseñadora Gráfica especializada en branding e identidad visual.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Enlaces Rápidos</h4>
            <nav className="space-y-2">
              <Link href="#inicio" className="block text-background/70 hover:text-background transition-colors">
                Inicio
              </Link>
              <Link href="#sobre-mi" className="block text-background/70 hover:text-background transition-colors">
                Sobre Mí
              </Link>
              <Link href="#proyectos" className="block text-background/70 hover:text-background transition-colors">
                Proyectos
              </Link>
              <Link href="#contacto" className="block text-background/70 hover:text-background transition-colors">
                Contacto
              </Link>
            </nav>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Servicios</h4>
            <ul className="space-y-2 text-background/70">
              <li>Branding e Identidad</li>
              <li>Diseño Editorial</li>
              <li>Packaging</li>
              <li>Diseño Digital</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/70 text-sm">
            © {currentYear} María López. Todos los derechos reservados.
          </p>
          <p className="text-background/70 text-sm flex items-center gap-1">
            Hecho con <Heart className="w-4 h-4 text-primary fill-primary" /> en Buenos Aires
          </p>
        </div>
      </div>
    </footer>
  )
}
