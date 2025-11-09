<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { MessageCircle, X } from 'lucide-vue-next'

const whatsappNumber = '56942379927'
const defaultMessage = '¡Hola! Me gustaría solicitar información sobre sus servicios.'
const isVisible = ref(false)
const showTooltip = ref(false)

const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(defaultMessage)}`

// Mostrar el botón después de hacer scroll
const handleScroll = () => {
  isVisible.value = window.scrollY > 300
}

// Mostrar tooltip después de unos segundos
let tooltipTimeout
onMounted(() => {
  window.addEventListener('scroll', handleScroll)

  // Mostrar tooltip después de 3 segundos
  tooltipTimeout = setTimeout(() => {
    showTooltip.value = true
    // Ocultar tooltip después de 5 segundos
    setTimeout(() => {
      showTooltip.value = false
    }, 5000)
  }, 3000)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  if (tooltipTimeout) {
    clearTimeout(tooltipTimeout)
  }
})

const closeTooltip = () => {
  showTooltip.value = false
}
</script>

<template>
  <div>
    <!-- Botón flotante de WhatsApp -->
    <transition
      enter-active-class="transition-all duration-300"
      enter-from-class="opacity-0 translate-y-8"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-300"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-8"
    >
      <a
        v-if="isVisible"
        :href="whatsappLink"
        target="_blank"
        rel="noopener noreferrer"
        class="fixed bottom-6 right-6 z-40 btn btn-circle btn-lg bg-green-500 hover:bg-green-600 border-none text-white shadow-2xl animate-pulse-slow hover:scale-110 transition-transform"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle :size="32" />
      </a>
    </transition>

    <!-- Tooltip informativo -->
    <transition
      enter-active-class="transition-all duration-300"
      enter-from-class="opacity-0 translate-x-8"
      enter-to-class="opacity-100 translate-x-0"
      leave-active-class="transition-all duration-300"
      leave-from-class="opacity-100 translate-x-0"
      leave-to-class="opacity-0 translate-x-8"
    >
      <div
        v-if="showTooltip && isVisible"
        class="fixed bottom-24 right-6 z-40 bg-white shadow-2xl rounded-2xl p-4 max-w-xs border border-base-300"
      >
        <button
          @click="closeTooltip"
          class="btn btn-ghost btn-xs btn-circle absolute top-2 right-2"
        >
          <X :size="16" />
        </button>

        <div class="flex items-start gap-3 pr-6">
          <div class="bg-green-500 p-2 rounded-full flex-shrink-0">
            <MessageCircle :size="20" class="text-white" />
          </div>
          <div>
            <h4 class="font-bold text-sm text-neutral mb-1">
              ¿Necesita ayuda?
            </h4>
            <p class="text-xs text-gray-600">
              Chatea con nosotros por WhatsApp y obtén respuesta inmediata
            </p>
          </div>
        </div>

        <a
          :href="whatsappLink"
          target="_blank"
          class="btn btn-success btn-sm w-full mt-3 text-white font-semibold"
        >
          Iniciar Conversación
        </a>
      </div>
    </transition>
  </div>
</template>

<style scoped>
/* Animación personalizada para el pulso */
@keyframes pulse {
  0%, 100% {
    box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7);
  }
  50% {
    box-shadow: 0 0 0 15px rgba(34, 197, 94, 0);
  }
}
</style>
