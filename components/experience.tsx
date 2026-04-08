import { Briefcase } from "lucide-react"

const experiences = [
  {
    id: 1,
    role: "Diseñadora Gráfica Senior",
    company: "Estudio Creativo Vanguardia",
    period: "2022 - Presente",
    description:
      "Lidero proyectos de branding e identidad visual para clientes corporativos. Gestiono un equipo de 3 diseñadores y colaboro directamente con clientes en la conceptualización de campañas.",
    achievements: [
      "Incrementé la satisfacción del cliente en un 40%",
      "Diseñé más de 30 identidades de marca",
      "Implementé nuevos procesos de trabajo colaborativo",
    ],
  },
  {
    id: 2,
    role: "Diseñadora Gráfica",
    company: "Agencia Digital Pixel",
    period: "2020 - 2022",
    description:
      "Desarrollo de piezas gráficas para campañas digitales, diseño web y material publicitario para diversos clientes del sector retail y tecnología.",
    achievements: [
      "Participé en más de 50 campañas digitales",
      "Mejoré la identidad visual de 15 marcas",
      "Recibí el premio interno al Mejor Diseño 2021",
    ],
  },
  {
    id: 3,
    role: "Diseñadora Jr.",
    company: "Imprenta Gráfica Sur",
    period: "2019 - 2020",
    description:
      "Diseño de material impreso, preparación de archivos para producción y asistencia en proyectos de packaging y editorial.",
    achievements: [
      "Aprendí técnicas avanzadas de preimpresión",
      "Colaboré en el rediseño del catálogo anual",
      "Optimicé los tiempos de entrega en un 25%",
    ],
  },
]

export function Experience() {
  return (
    <section id="experiencia" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-2">Trayectoria</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            Experiencia Profesional
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-1/2 transform md:-translate-x-px h-full w-0.5 bg-border" />

            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                className={`relative flex flex-col md:flex-row gap-8 mb-12 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background" />

                {/* Content */}
                <div className={`ml-8 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pl-12" : "md:pr-12 md:text-right"}`}>
                  <div className={`bg-card p-6 rounded-xl border border-border hover:border-primary/50 transition-colors ${index % 2 === 0 ? "" : "md:ml-auto"}`}>
                    <div className={`flex items-center gap-3 mb-3 ${index % 2 === 0 ? "" : "md:flex-row-reverse"}`}>
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Briefcase className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-sm text-primary font-medium">{exp.period}</span>
                    </div>
                    
                    <h3 className="font-serif text-xl font-semibold text-foreground mb-1">
                      {exp.role}
                    </h3>
                    <p className="text-muted-foreground font-medium mb-3">{exp.company}</p>
                    <p className="text-muted-foreground text-sm mb-4">{exp.description}</p>
                    
                    <div className={`space-y-2 ${index % 2 === 0 ? "" : "md:text-left"}`}>
                      {exp.achievements.map((achievement, i) => (
                        <div key={i} className={`flex items-start gap-2 text-sm ${index % 2 === 0 ? "" : "md:flex-row-reverse"}`}>
                          <span className="text-primary mt-1">•</span>
                          <span className="text-muted-foreground">{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Spacer for the other side */}
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
