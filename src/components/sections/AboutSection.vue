<script setup>
import { CheckCircle, Users, Shield, TrendingUp } from 'lucide-vue-next'
import { useScrollAnimation } from '../../composables/useScrollAnimation'

const { target: imageRef, isVisible: imageVisible } = useScrollAnimation()
const { target: contentRef, isVisible: contentVisible } = useScrollAnimation()

const values = [
  {
    icon: Users,
    title: 'Equipo Profesional',
    description: 'Personal calificado y comprometido con cada proyecto'
  },
  {
    icon: Shield,
    title: 'Seguridad Garantizada',
    description: 'Cumplimiento estricto de normativas y protocolos'
  },
  {
    icon: TrendingUp,
    title: 'Crecimiento Sostenido',
    description: '20 años de expansión continua en el mercado'
  },
  {
    icon: CheckCircle,
    title: 'Calidad Comprobada',
    description: 'Excelencia en cada uno de nuestros trabajos'
  }
]
</script>

<template>
  <section class="py-16 md:py-24 bg-base-200">
    <div class="container mx-auto px-4 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <!-- Imagen -->
        <div
          ref="imageRef"
          class="order-2 lg:order-1"
          :class="imageVisible ? 'animate-fade-in-left' : 'before-animate-left'"
        >
          <div class="relative">
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2076"
              alt="Equipo de trabajo"
              class="rounded-2xl shadow-2xl w-full h-[400px] md:h-[500px] object-cover"
              loading="lazy"
            />
            <!-- Badge flotante -->
            <div class="absolute -bottom-6 -right-6 bg-primary text-white p-6 rounded-2xl shadow-xl">
              <div class="text-4xl font-bold">20+</div>
              <div class="text-sm font-semibold">Años</div>
              <div class="text-xs">de Experiencia</div>
            </div>
          </div>
        </div>

        <!-- Contenido -->
        <div
          ref="contentRef"
          class="order-1 lg:order-2"
          :class="contentVisible ? 'animate-fade-in-right' : 'before-animate-right'"
        >
          <div class="badge badge-primary badge-lg mb-4">Sobre Nosotros</div>
          <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral mb-6">
            Expertos en Demolición y Movimiento de Tierra
          </h2>

          <p class="text-lg text-gray-700 mb-6 leading-relaxed">
            Somos una empresa <strong>profesional y experimentada</strong> en el rubro de demoliciones,
            excavaciones y movimientos de tierra. Estamos conformados por un grupo humano
            <strong>responsable y comprometido</strong> con las necesidades de nuestros clientes.
          </p>

          <p class="text-lg text-gray-700 mb-8 leading-relaxed">
            Nuestra experiencia de <strong>20 años en el mercado</strong>, con destacada gestión y desarrollo
            en cada uno de nuestros trabajos, nos ha permitido tener un <strong>crecimiento sostenido</strong>
            durante el tiempo, gracias a la confianza de nuestros clientes y a nuestra
            <strong>excelencia y calidad en servicio</strong>.
          </p>

          <!-- Valores en grid -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <div
              v-for="value in values"
              :key="value.title"
              class="flex items-start gap-3 p-4 bg-base-100 rounded-lg hover:shadow-md transition-all duration-300"
            >
              <div class="flex-shrink-0">
                <div class="bg-primary bg-opacity-10 p-2 rounded-lg">
                  <component :is="value.icon" :size="24" class="text-primary" />
                </div>
              </div>
              <div>
                <h4 class="font-bold text-neutral text-sm mb-1">{{ value.title }}</h4>
                <p class="text-xs text-gray-600">{{ value.description }}</p>
              </div>
            </div>
          </div>

          <!-- CTA -->
          <div class="flex flex-col sm:flex-row gap-4">
            <a
              href="#servicios"
              @click.prevent="$parent.$parent.$el.querySelector('#servicios')?.scrollIntoView({ behavior: 'smooth' })"
              class="btn btn-primary text-white font-semibold"
            >
              Ver Nuestros Servicios
            </a>
            <a
              href="#proyectos"
              @click.prevent="$parent.$parent.$el.querySelector('#proyectos')?.scrollIntoView({ behavior: 'smooth' })"
              class="btn btn-outline btn-neutral font-semibold"
            >
              Ver Proyectos Realizados
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
