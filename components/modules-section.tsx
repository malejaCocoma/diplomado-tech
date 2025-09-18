"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Code, Database, Cloud, Shield, Brain, Smartphone } from "lucide-react"

const modules = [
  {
    id: "modulo-1",
    icon: Code,
    title: "Fundamentos de Programación",
    duration: "2 semanas",
    description:
      "Aprende los conceptos básicos de programación con JavaScript, Python y mejores prácticas de desarrollo.",
    topics: [
      "Sintaxis y estructuras de control",
      "Programación orientada a objetos",
      "Algoritmos y estructuras de datos",
      "Control de versiones con Git",
    ],
  },
  {
    id: "modulo-2",
    icon: Database,
    title: "Bases de Datos y Backend",
    duration: "2 semanas",
    description: "Domina el diseño de bases de datos y desarrollo de APIs robustas y escalables.",
    topics: [
      "Diseño de bases de datos relacionales",
      "SQL avanzado y optimización",
      "APIs RESTful y GraphQL",
      "Autenticación y autorización",
    ],
  },
  {
    id: "modulo-3",
    icon: Cloud,
    title: "Cloud Computing y DevOps",
    duration: "2 semanas",
    description: "Implementa soluciones en la nube y automatiza procesos de desarrollo y despliegue.",
    topics: ["AWS, Azure y Google Cloud", "Contenedores con Docker", "CI/CD y automatización", "Monitoreo y logging"],
  },
  {
    id: "modulo-4",
    icon: Shield,
    title: "Ciberseguridad",
    duration: "2 semanas",
    description: "Protege aplicaciones y datos con las mejores prácticas de seguridad informática.",
    topics: [
      "Principios de seguridad",
      "Criptografía aplicada",
      "Seguridad en aplicaciones web",
      "Gestión de vulnerabilidades",
    ],
  },
  {
    id: "modulo-5",
    icon: Brain,
    title: "Inteligencia Artificial",
    duration: "2 semanas",
    description: "Explora el mundo de la IA y machine learning con aplicaciones prácticas.",
    topics: [
      "Fundamentos de Machine Learning",
      "Redes neuronales y Deep Learning",
      "Procesamiento de lenguaje natural",
      "Visión por computadora",
    ],
  },
  {
    id: "modulo-6",
    icon: Smartphone,
    title: "Desarrollo Mobile",
    duration: "2 semanas",
    description: "Crea aplicaciones móviles nativas y multiplataforma para iOS y Android.",
    topics: [
      "React Native y Flutter",
      "Desarrollo nativo iOS/Android",
      "UI/UX para móviles",
      "Publicación en app stores",
    ],
  },
]

export function ModulesSection() {
  return (
    <section id="modulos" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Módulos del Programa</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Un curriculum completo diseñado para llevarte desde los fundamentos hasta las tecnologías más avanzadas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {modules.map((module, index) => (
            <Card key={module.id} className="group hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <module.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-xl text-card-foreground">{module.title}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">{module.duration}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 text-pretty">{module.description}</p>
                <Accordion type="single" collapsible>
                  <AccordionItem value={module.id}>
                    <AccordionTrigger className="text-sm font-medium">Ver temario completo</AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-2">
                        {module.topics.map((topic, topicIndex) => (
                          <li key={topicIndex} className="flex items-center text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0" />
                            {topic}
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
