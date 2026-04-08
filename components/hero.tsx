import Image from "next/image"
import { ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section id="inicio" className="min-h-screen flex items-center pt-20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <p className="text-primary font-medium mb-4 tracking-wide">
              Diseñadora Gráfica
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight text-balance">
              Creando experiencias visuales memorables
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl mb-8 leading-relaxed max-w-xl">
              Soy María López, diseñadora gráfica con más de 5 años de experiencia 
              creando identidades visuales, diseño editorial y soluciones digitales 
              que conectan marcas con su audiencia.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Ver Proyectos
              </Button>
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10">
                Contactar
              </Button>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/20 rounded-full blur-3xl"></div>
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-primary/30">
                <Image
                  src="/profile.jpg"
                  alt="María López - Diseñadora Gráfica"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex justify-center mt-16">
          <a href="#sobre-mi" className="animate-bounce text-primary">
            <ArrowDown size={32} />
          </a>
        </div>
      </div>
    </section>
  )
}
