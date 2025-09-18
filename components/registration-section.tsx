"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { CheckCircle, Clock, Users, Award } from "lucide-react"

export function RegistrationSection() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    education: "",
    experience: "",
    motivation: "",
    terms: false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
    alert("¡Gracias por tu interés! Te contactaremos pronto.")
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <section id="inscripcion" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">¡Inscríbete Ahora!</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Da el primer paso hacia tu transformación profesional. Plazas limitadas disponibles.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Registration Form */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-center text-card-foreground">Formulario de Inscripción</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">Nombre *</Label>
                    <Input
                      id="firstName"
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => handleInputChange("firstName", e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Apellido *</Label>
                    <Input
                      id="lastName"
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) => handleInputChange("lastName", e.target.value)}
                      className="mt-1"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">Correo Electrónico *</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Teléfono *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="education">Nivel de Educación *</Label>
                  <Select onValueChange={(value) => handleInputChange("education", value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Selecciona tu nivel de educación" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bachillerato">Bachillerato</SelectItem>
                      <SelectItem value="tecnico">Técnico</SelectItem>
                      <SelectItem value="universitario">Universitario</SelectItem>
                      <SelectItem value="posgrado">Posgrado</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="experience">Experiencia en Tecnología</Label>
                  <Select onValueChange={(value) => handleInputChange("experience", value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Selecciona tu nivel de experiencia" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="principiante">Principiante</SelectItem>
                      <SelectItem value="intermedio">Intermedio</SelectItem>
                      <SelectItem value="avanzado">Avanzado</SelectItem>
                      <SelectItem value="experto">Experto</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="motivation">¿Por qué quieres tomar este diplomado?</Label>
                  <Textarea
                    id="motivation"
                    placeholder="Cuéntanos sobre tus objetivos y motivaciones..."
                    value={formData.motivation}
                    onChange={(e) => handleInputChange("motivation", e.target.value)}
                    className="mt-1"
                    rows={4}
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="terms"
                    checked={formData.terms}
                    onCheckedChange={(checked) => handleInputChange("terms", checked as boolean)}
                  />
                  <Label htmlFor="terms" className="text-sm">
                    Acepto los términos y condiciones y la política de privacidad *
                  </Label>
                </div>

                <Button type="submit" className="w-full text-lg py-3" disabled={!formData.terms}>
                  Enviar Solicitud de Inscripción
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Program Details */}
          <div className="space-y-8">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl text-card-foreground">Detalles del Programa</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Duración</p>
                    <p className="text-sm text-muted-foreground">12 semanas intensivas</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Modalidad</p>
                    <p className="text-sm text-muted-foreground">100% online con sesiones en vivo</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Award className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Certificación</p>
                    <p className="text-sm text-muted-foreground">Diploma con validez internacional</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl text-card-foreground">Lo que incluye</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {[
                    "Acceso a todas las clases grabadas",
                    "Sesiones en vivo con instructores",
                    "Proyectos prácticos y portafolio",
                    "Mentorías personalizadas",
                    "Certificado de finalización",
                    "Acceso de por vida al material",
                    "Comunidad exclusiva de estudiantes",
                    "Bolsa de trabajo especializada",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-lg bg-primary text-primary-foreground">
              <CardContent className="p-6 text-center">
                <h3 className="text-2xl font-bold mb-2">Precio Especial</h3>
                <div className="text-4xl font-bold mb-2">$1,299</div>
                <p className="text-sm opacity-90 mb-4">Precio regular: $1,899 (Ahorra $600)</p>
                <p className="text-sm opacity-90">¡Oferta limitada! Solo quedan 15 cupos disponibles</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
