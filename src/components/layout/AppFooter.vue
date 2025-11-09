<script setup>
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-vue-next'

const currentYear = new Date().getFullYear()

const contactInfo = [
  {
    icon: Phone,
    label: 'Teléfonos',
    values: ['+56 9 4237 9927', '+56 9 7453 4643']
  },
  {
    icon: Mail,
    label: 'Email',
    values: ['contacto@myvdemoliciones.cl']
  }
]

const quickLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Contacto', href: '#contacto' }
]

const services = [
  'Demoliciones',
  'Mejoramiento de Terreno',
  'Retiro de Asbesto',
  'Retiro de Escombros',
  'Venta de Áridos',
  'Servicio de Limpieza'
]

const scrollToSection = (href) => {
  const element = document.querySelector(href)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<template>
  <footer class="bg-neutral text-neutral-content">
    <div class="container mx-auto px-4 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- Información de la Empresa -->
        <div>
          <h3 class="text-2xl font-bold mb-4 text-white">Demoliciones M&V</h3>
          <p class="text-sm leading-relaxed mb-4">
            20 años de experiencia en demoliciones, excavaciones y movimiento de tierra.
            Servicio profesional en todo Chile.
          </p>
          <div class="flex gap-3 mt-4">
            <a href="#" class="btn btn-circle btn-sm btn-ghost hover:btn-primary">
              <Facebook :size="20" />
            </a>
            <a href="#" class="btn btn-circle btn-sm btn-ghost hover:btn-primary">
              <Instagram :size="20" />
            </a>
            <a href="#" class="btn btn-circle btn-sm btn-ghost hover:btn-primary">
              <Linkedin :size="20" />
            </a>
          </div>
        </div>

        <!-- Enlaces Rápidos -->
        <div>
          <h4 class="font-bold text-lg mb-4 text-white">Enlaces Rápidos</h4>
          <ul class="space-y-2">
            <li v-for="link in quickLinks" :key="link.label">
              <a
                :href="link.href"
                @click.prevent="scrollToSection(link.href)"
                class="hover:text-primary transition-colors text-sm"
              >
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Servicios -->
        <div>
          <h4 class="font-bold text-lg mb-4 text-white">Nuestros Servicios</h4>
          <ul class="space-y-2">
            <li v-for="service in services" :key="service">
              <span class="text-sm">{{ service }}</span>
            </li>
          </ul>
        </div>

        <!-- Información de Contacto -->
        <div>
          <h4 class="font-bold text-lg mb-4 text-white">Contacto</h4>
          <div class="space-y-4">
            <div v-for="contact in contactInfo" :key="contact.label" class="flex gap-3">
              <component :is="contact.icon" :size="20" class="text-primary flex-shrink-0 mt-1" />
              <div>
                <p class="font-semibold text-sm mb-1">{{ contact.label }}</p>
                <p v-for="value in contact.values" :key="value" class="text-sm">
                  <a
                    v-if="contact.label === 'Email'"
                    :href="`mailto:${value}`"
                    class="hover:text-primary transition-colors"
                  >
                    {{ value }}
                  </a>
                  <a
                    v-else-if="contact.label === 'Teléfonos'"
                    :href="`tel:${value.replace(/\s/g, '')}`"
                    class="hover:text-primary transition-colors"
                  >
                    {{ value }}
                  </a>
                  <span v-else>{{ value }}</span>
                </p>
              </div>
            </div>

            <div class="flex gap-3">
              <MapPin :size="20" class="text-primary flex-shrink-0 mt-1" />
              <div>
                <p class="font-semibold text-sm mb-1">Cobertura</p>
                <p class="text-sm">Todo Chile</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="divider"></div>

      <!-- Copyright -->
      <div class="text-center text-sm">
        <p>
          &copy; {{ currentYear }} Demoliciones M&V. Todos los derechos reservados.
        </p>
        <p class="mt-2 text-xs opacity-70">
          Desarrollado con Vue 3 + Tailwind CSS + DaisyUI
        </p>
      </div>
    </div>
  </footer>
</template>
