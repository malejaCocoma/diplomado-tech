import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Linkedin, Twitter } from "lucide-react"

const instructors = [
  {
    name: "Dr. María González",
    role: "Directora Académica",
    specialization: "Inteligencia Artificial",
    experience: "15+ años",
    company: "Google AI",
    image: "/professional-woman-tech-expert.png",
    bio: "Doctora en Ciencias de la Computación con especialización en Machine Learning. Ha liderado proyectos de IA en Google y publicado más de 50 papers académicos.",
    skills: ["Machine Learning", "Deep Learning", "Python", "TensorFlow"],
  },
  {
    name: "Ing. Carlos Rodríguez",
    role: "Instructor Senior",
    specialization: "Cloud Architecture",
    experience: "12+ años",
    company: "Amazon Web Services",
    image: "/professional-cloud-architect.png",
    bio: "Arquitecto de soluciones cloud certificado con amplia experiencia en AWS, Azure y Google Cloud. Especialista en microservicios y DevOps.",
    skills: ["AWS", "Docker", "Kubernetes", "DevOps"],
  },
  {
    name: "Dra. Ana Martínez",
    role: "Instructora",
    specialization: "Ciberseguridad",
    experience: "10+ años",
    company: "Microsoft Security",
    image: "/cybersecurity-expert-woman.png",
    bio: "Especialista en ciberseguridad con certificaciones CISSP y CEH. Ha trabajado en la protección de infraestructuras críticas y consultoría de seguridad.",
    skills: ["Ethical Hacking", "Security Audit", "Cryptography", "Risk Management"],
  },
  {
    name: "Ing. David Chen",
    role: "Instructor",
    specialization: "Desarrollo Full Stack",
    experience: "8+ años",
    company: "Meta (Facebook)",
    image: "/placeholder-meg13.png",
    bio: "Desarrollador full stack con experiencia en React, Node.js y bases de datos. Ha contribuido a productos utilizados por millones de usuarios.",
    skills: ["React", "Node.js", "MongoDB", "GraphQL"],
  },
]

export function InstructorsSection() {
  return (
    <section id="instructores" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Nuestros Instructores Expertos
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Aprende de profesionales que trabajan en las empresas tecnológicas más importantes del mundo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {instructors.map((instructor, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <img
                    src={instructor.image || "/placeholder.svg"}
                    alt={instructor.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-semibold text-card-foreground mb-1">{instructor.name}</h3>
                  <p className="text-primary font-medium mb-1">{instructor.role}</p>
                  <p className="text-sm text-muted-foreground mb-2">{instructor.company}</p>
                  <Badge variant="secondary" className="text-xs">
                    {instructor.experience}
                  </Badge>
                </div>

                <div className="mb-4">
                  <h4 className="font-medium text-card-foreground mb-2">Especialización:</h4>
                  <p className="text-sm text-muted-foreground">{instructor.specialization}</p>
                </div>

                <p className="text-sm text-muted-foreground mb-4 text-pretty">{instructor.bio}</p>

                <div className="mb-4">
                  <h4 className="font-medium text-card-foreground mb-2">Habilidades:</h4>
                  <div className="flex flex-wrap gap-1">
                    {instructor.skills.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex justify-center space-x-3 pt-4 border-t border-border">
                  <button className="p-2 text-muted-foreground hover:text-primary transition-colors">
                    <Linkedin className="h-4 w-4" />
                  </button>
                  <button className="p-2 text-muted-foreground hover:text-primary transition-colors">
                    <Twitter className="h-4 w-4" />
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
