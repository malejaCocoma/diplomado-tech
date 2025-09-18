import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">TechDiploma</h3>
            <p className="text-primary-foreground/80 mb-6 text-pretty">
              Transformamos carreras profesionales a través de la educación tecnológica de vanguardia. Únete a nuestra
              comunidad de más de 500 graduados exitosos.
            </p>
            <div className="flex space-x-4">
              <button className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-colors">
                <Facebook className="h-5 w-5" />
              </button>
              <button className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-colors">
                <Twitter className="h-5 w-5" />
              </button>
              <button className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-colors">
                <Linkedin className="h-5 w-5" />
              </button>
              <button className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-colors">
                <Instagram className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#inicio"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Inicio
                </a>
              </li>
              <li>
                <a
                  href="#beneficios"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Beneficios
                </a>
              </li>
              <li>
                <a
                  href="#modulos"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Módulos
                </a>
              </li>
              <li>
                <a
                  href="#instructores"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Instructores
                </a>
              </li>
              <li>
                <a
                  href="#inscripcion"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Inscripción
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contacto</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4" />
                <span className="text-primary-foreground/80 text-sm">info@techdiploma.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4" />
                <span className="text-primary-foreground/80 text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4" />
                <span className="text-primary-foreground/80 text-sm">Ciudad de México, México</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/60 text-sm">
            © 2024 TechDiploma. Todos los derechos reservados. | Términos y Condiciones | Política de Privacidad
          </p>
        </div>
      </div>
    </footer>
  )
}
