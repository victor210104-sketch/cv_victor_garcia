"use client"

import { useState } from "react"
import Image from "next/image"
import { ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

const categories = ["Todos", "Branding", "Editorial", "Packaging", "Digital"]

const projects = [
  {
    id: 1,
    title: "Identidad Corporativa Lumina",
    category: "Branding",
    description: "Diseño completo de identidad visual para startup de tecnología sostenible.",
    image: "/projects/project1.jpg",
    tags: ["Logo", "Papelería", "Guía de Marca"],
  },
  {
    id: 2,
    title: "Revista Cultura Viva",
    category: "Editorial",
    description: "Diseño editorial para revista cultural trimestral con enfoque artístico.",
    image: "/projects/project2.jpg",
    tags: ["Editorial", "Tipografía", "Maquetación"],
  },
  {
    id: 3,
    title: "Packaging Natura Eco",
    category: "Packaging",
    description: "Diseño de empaque sostenible para línea de productos orgánicos.",
    image: "/projects/project3.jpg",
    tags: ["Packaging", "Sostenible", "Ilustración"],
  },
  {
    id: 4,
    title: "Campaña Digital Bloom",
    category: "Digital",
    description: "Diseño de campaña para redes sociales de marca de cosméticos.",
    image: "/projects/project4.jpg",
    tags: ["Social Media", "Motion", "Banners"],
  },
  {
    id: 5,
    title: "Poster Festival Aurora",
    category: "Editorial",
    description: "Cartelería artística para festival de música independiente.",
    image: "/projects/project5.jpg",
    tags: ["Poster", "Ilustración", "Tipografía"],
  },
  {
    id: 6,
    title: "UI/UX App Wellness",
    category: "Digital",
    description: "Diseño de interfaz para aplicación de bienestar y meditación.",
    image: "/projects/project6.jpg",
    tags: ["UI/UX", "App Design", "Prototipo"],
  },
]

export function Projects() {
  const [activeCategory, setActiveCategory] = useState("Todos")

  const filteredProjects = activeCategory === "Todos"
    ? projects
    : projects.filter((p) => p.category === activeCategory)

  return (
    <section id="proyectos" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-primary font-medium mb-2">Portafolio</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-8">
            Proyectos Seleccionados
          </h2>

          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(category)}
                className={
                  activeCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group bg-card rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-foreground/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button
                    size="sm"
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Ver Proyecto
                  </Button>
                </div>
              </div>
              <div className="p-6">
                <span className="text-xs font-medium text-primary uppercase tracking-wide">
                  {project.category}
                </span>
                <h3 className="font-serif text-xl font-semibold text-foreground mt-2 mb-2">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
