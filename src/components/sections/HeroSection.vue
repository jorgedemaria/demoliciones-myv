<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { ArrowRight, Phone } from 'lucide-vue-next'
import bgImage from '../../assets/bg.jpg'

const isLoaded = ref(false)
const showScrollIndicator = ref(false)
const isScrolled = ref(false)

onMounted(() => {
  // Activar animaciones después de que el componente esté montado
  setTimeout(() => {
    isLoaded.value = true
  }, 100)

  // Mostrar el scroll indicator después de todas las animaciones
  setTimeout(() => {
    showScrollIndicator.value = true
  }, 2100)

  // Escuchar el scroll para ocultar el indicador
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

const handleScroll = () => {
  // Ocultar el indicador si el usuario ha scrolleado más de 50px
  if (window.scrollY > 50) {
    isScrolled.value = true
  } else {
    isScrolled.value = false
  }
}

const scrollToSection = (href) => {
  const element = document.querySelector(href)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<template>
  <div class="hero min-h-screen relative" :style="{ backgroundImage: `url(${bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }">
    <!-- Overlay oscuro -->
    <div class="hero-overlay bg-neutral bg-opacity-75"></div>

    <div class="hero-content text-center text-neutral-content z-10">
      <div class="max-w-4xl">
        <!-- Badge -->
        <div
          class="badge badge-primary badge-lg mb-6 px-6 py-4 text-sm font-semibold transition-all duration-700"
          :class="isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'"
        >
          ✓ 20 Años de Experiencia
        </div>

        <!-- Título Principal -->
        <h1
          class="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 leading-tight transition-all duration-700 delay-100"
          :class="isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
        >
          Especialistas en
          <span class="text-primary">Demoliciones</span> y
          <span class="text-primary">Movimiento de Tierra</span>
        </h1>

        <!-- Subtítulo -->
        <p
          class="text-lg md:text-xl lg:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto transition-all duration-700 delay-200"
          :class="isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
        >
          Empresa profesional con presencia en todo Chile. Experiencia comprobada en demoliciones,
          excavaciones, retiro de escombros y más.
        </p>

        <!-- Estadísticas Rápidas -->
        <div
          class="flex flex-wrap justify-center gap-6 md:gap-12 mb-10 text-white transition-all duration-700 delay-300"
          :class="isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-90'"
        >
          <div class="text-center">
            <div class="text-3xl md:text-4xl font-bold text-primary">+20</div>
            <div class="text-sm md:text-base">Años</div>
          </div>
          <div class="text-center">
            <div class="text-3xl md:text-4xl font-bold text-primary">200+</div>
            <div class="text-sm md:text-base">Proyectos</div>
          </div>
          <div class="text-center">
            <div class="text-3xl md:text-4xl font-bold text-primary">100%</div>
            <div class="text-sm md:text-base">Profesional</div>
          </div>
        </div>

        <!-- CTAs -->
        <div
          class="flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-700 delay-500"
          :class="isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
        >
          <button
            @click="scrollToSection('#contacto')"
            class="btn btn-primary btn-lg text-white font-semibold gap-2 px-8"
          >
            Cotización Gratis en 24 Horas
            <ArrowRight :size="20" />
          </button>

          <a
            href="tel:+56942379927"
            class="btn btn-outline btn-lg text-white hover:bg-white hover:text-neutral font-semibold gap-2 px-8"
          >
            <Phone :size="20" />
            Llamar Ahora
          </a>
        </div>

        <!-- Trust Badges -->
        <div
          class="mt-12 flex flex-wrap justify-center gap-6 text-sm text-gray-300 transition-all duration-700 delay-700"
          :class="isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
        >
          <div class="flex items-center gap-2">
            <span class="text-primary text-xl">✓</span>
            <span>Empresa Certificada</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-primary text-xl">✓</span>
            <span>Cobertura Nacional</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-primary text-xl">✓</span>
            <span>Trabajo Garantizado</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <div
      class="absolute bottom-20 transition-opacity duration-700"
      style="left: 50%; transform: translateX(-50%);"
      :style="{
        opacity: showScrollIndicator && !isScrolled ? 1 : 0
      }"
      :class="{
        'pointer-events-none': !showScrollIndicator || isScrolled
      }"
    >
      <div
        class="text-white text-center cursor-pointer"
        :class="{ 'animate-bounce': showScrollIndicator && !isScrolled }"
        @click="scrollToSection('#nosotros')"
      >
        <div class="text-xs mb-1">Descubre más</div>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-4 w-4 mx-auto"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </div>
  </div>
</template>
