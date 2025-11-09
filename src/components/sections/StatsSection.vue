<script setup>
import { ref, onMounted } from 'vue'
import { useIntersectionObserver } from '@vueuse/core'
import { Award, Briefcase, MapPin, Target } from 'lucide-vue-next'

const statsRef = ref(null)
const hasAnimated = ref(false)

const stats = [
  {
    icon: Award,
    value: 20,
    suffix: '+',
    label: 'Años de Experiencia',
    description: 'En el mercado chileno'
  },
  {
    icon: Briefcase,
    value: 200,
    suffix: '+',
    label: 'Proyectos Realizados',
    description: 'Con éxito garantizado'
  },
  {
    icon: MapPin,
    value: 5000,
    suffix: '+',
    label: 'Kilómetros Recorridos',
    description: 'Cobertura nacional'
  },
  {
    icon: Target,
    value: 10,
    suffix: '+',
    label: 'Hectáreas Demolidas',
    description: 'De proyectos completados'
  }
]

const animatedValues = ref(stats.map(() => 0))

const animateValue = (index, start, end, duration) => {
  const range = end - start
  const increment = range / (duration / 16) // 60fps
  let current = start

  const timer = setInterval(() => {
    current += increment
    if (current >= end) {
      animatedValues.value[index] = end
      clearInterval(timer)
    } else {
      animatedValues.value[index] = Math.floor(current)
    }
  }, 16)
}

onMounted(() => {
  useIntersectionObserver(
    statsRef,
    ([{ isIntersecting }]) => {
      if (isIntersecting && !hasAnimated.value) {
        hasAnimated.value = true
        stats.forEach((stat, index) => {
          animateValue(index, 0, stat.value, 2000)
        })
      }
    },
    { threshold: 0.3 }
  )
})
</script>

<template>
  <section ref="statsRef" class="py-16 md:py-24 bg-neutral text-neutral-content">
    <div class="container mx-auto px-4 lg:px-8">
      <!-- Section Header -->
      <div class="text-center mb-12 md:mb-16">
        <div class="badge badge-primary badge-lg mb-4">Nuestros Números</div>
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
          Experiencia que Habla por Sí Misma
        </h2>
        <p class="text-lg text-gray-300 max-w-2xl mx-auto">
          Años de trayectoria nos respaldan. Conoce las cifras que demuestran nuestro
          compromiso y profesionalismo.
        </p>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        <div
          v-for="(stat, index) in stats"
          :key="stat.label"
          class="relative bg-base-100 bg-opacity-10 rounded-2xl backdrop-blur-sm border border-white border-opacity-20 hover:bg-opacity-20 transition-all duration-300 p-6 md:p-8 overflow-hidden group"
        >
          <!-- Icono decorativo de fondo -->
          <div class="absolute top-4 right-4 text-primary opacity-10 group-hover:opacity-20 transition-opacity">
            <component :is="stat.icon" :size="64" class="w-16 h-16 md:w-20 md:h-20" />
          </div>

          <!-- Contenido -->
          <div class="relative z-10">
            <!-- Valor -->
            <div class="text-primary text-4xl sm:text-5xl font-bold mb-4 whitespace-nowrap">
              {{ animatedValues[index] }}{{ stat.suffix }}
            </div>

            <!-- Label -->
            <div class="text-white font-semibold text-base md:text-lg mb-2">
              {{ stat.label }}
            </div>

            <!-- Descripción -->
            <div class="text-gray-300 text-sm">
              {{ stat.description }}
            </div>
          </div>
        </div>
      </div>

      <!-- Trust Section -->
      <div class="mt-16 text-center">
        <div class="bg-white bg-opacity-5 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white border-opacity-10">
          <h3 class="text-2xl md:text-3xl font-bold text-white mb-4">
            La Confianza de Nuestros Clientes es Nuestra Mayor Recompensa
          </h3>
          <p class="text-lg text-gray-300 mb-6 max-w-3xl mx-auto">
            Trabajamos con empresas constructoras, instituciones públicas y clientes particulares.
            Cada proyecto es ejecutado con la máxima responsabilidad y compromiso.
          </p>
          <div class="flex flex-wrap justify-center gap-6 text-sm text-gray-200">
            <div class="flex items-center gap-2">
              <span class="text-primary text-2xl">✓</span>
              <span class="font-medium">Certificación ISO</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-primary text-2xl">✓</span>
              <span class="font-medium">Personal Calificado</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-primary text-2xl">✓</span>
              <span class="font-medium">Equipos Modernos</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-primary text-2xl">✓</span>
              <span class="font-medium">Cumplimiento Normativo</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
