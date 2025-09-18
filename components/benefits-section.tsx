import { Card, CardContent } from "@/components/ui/card"
import { Trophy, Users, Briefcase, Briefcase as Certificate, Clock, Globe } from "lucide-react"

const benefits = [
  {
    icon: Trophy,
    title: "Excelencia Académica",
    description: "Programa diseñado por expertos de la industria con contenido actualizado y relevante.",
  },
  {
    icon: Users,
    title: "Mentorías Personalizadas",
    description: "Acceso directo a instructores expertos para resolver dudas y guiar tu aprendizaje.",
  },
  {
    icon: Briefcase,
    title: "Proyectos Reales",
    description: "Desarrolla un portafolio sólido trabajando en proyectos del mundo real.",
  },
  {
    icon: Certificate,
    title: "Certificación Reconocida",
    description: "Obtén un diploma con validez internacional respaldado por instituciones líderes.",
  },
  {
    icon: Clock,
    title: "Horarios Flexibles",
    description: "Estudia a tu ritmo con clases grabadas y sesiones en vivo opcionales.",
  },
  {
    icon: Globe,
    title: "Red Global",
    description: "Conecta con profesionales de todo el mundo y expande tu red de contactos.",
  },
]

export function BenefitsSection() {
  return (
    <section id="beneficios" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            ¿Por qué elegir nuestro diplomado?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Descubre las ventajas que te convertirán en un profesional altamente demandado en el sector tecnológico.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground text-pretty">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
