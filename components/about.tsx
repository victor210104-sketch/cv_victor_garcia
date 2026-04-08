import { Palette, Lightbulb, Users, Award } from "lucide-react"

const skills = [
  { name: "Adobe Photoshop", level: 95 },
  { name: "Adobe Illustrator", level: 90 },
  { name: "Adobe InDesign", level: 85 },
  { name: "Figma", level: 92 },
  { name: "After Effects", level: 75 },
]

const stats = [
  { icon: Palette, value: "150+", label: "Proyectos Completados" },
  { icon: Users, value: "80+", label: "Clientes Satisfechos" },
  { icon: Award, value: "12", label: "Premios de Diseño" },
  { icon: Lightbulb, value: "5+", label: "Años de Experiencia" },
]

export function About() {
  return (
    <section id="sobre-mi" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-2">Sobre Mí</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            Conoce mi historia
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">
              Apasionada por el diseño desde siempre
            </h3>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Desde pequeña, el arte y la creatividad han sido parte fundamental de mi vida. 
                Estudié Diseño Gráfico en la Universidad de Buenos Aires, donde descubrí mi 
                pasión por crear experiencias visuales que comunican y conectan.
              </p>
              <p>
                A lo largo de mi carrera, he tenido el privilegio de trabajar con marcas 
                nacionales e internacionales, desde startups innovadoras hasta empresas 
                consolidadas, ayudándolas a contar su historia de manera visual.
              </p>
              <p>
                Mi enfoque combina la estética con la funcionalidad, creando diseños que 
                no solo son hermosos, sino que también cumplen objetivos de negocio y 
                generan resultados medibles.
              </p>
            </div>

            <div className="mt-8">
              <h4 className="font-semibold text-foreground mb-4">Habilidades Técnicas</h4>
              <div className="space-y-4">
                {skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-foreground">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-card p-6 rounded-xl border border-border hover:border-primary/50 transition-colors"
                >
                  <stat.icon className="w-10 h-10 text-primary mb-4" />
                  <p className="font-serif text-3xl font-bold text-foreground mb-1">
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-card p-8 rounded-xl border border-border">
              <h4 className="font-semibold text-foreground mb-4">Educación</h4>
              <div className="space-y-4">
                <div className="border-l-2 border-primary pl-4">
                  <p className="font-medium text-foreground">Licenciatura en Diseño Gráfico</p>
                  <p className="text-sm text-muted-foreground">Universidad de Buenos Aires • 2015 - 2019</p>
                </div>
                <div className="border-l-2 border-primary pl-4">
                  <p className="font-medium text-foreground">Especialización en UX/UI Design</p>
                  <p className="text-sm text-muted-foreground">Domestika • 2020</p>
                </div>
                <div className="border-l-2 border-primary pl-4">
                  <p className="font-medium text-foreground">Certificación en Branding</p>
                  <p className="text-sm text-muted-foreground">Coursera • 2021</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
