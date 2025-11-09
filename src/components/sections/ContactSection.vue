<script setup>
import { ref } from 'vue'
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-vue-next'
import { useScrollAnimation } from '../../composables/useScrollAnimation'

const { target: formRef, isVisible: formVisible } = useScrollAnimation()
const { target: infoRef, isVisible: infoVisible } = useScrollAnimation()

const formData = ref({
  name: '',
  email: '',
  phone: '',
  service: '',
  message: ''
})

const isLoading = ref(false)
const showSuccess = ref(false)
const showError = ref(false)

const services = [
  'Demoliciones',
  'Mejoramiento de Terreno',
  'Retiro de Asbesto',
  'Retiro de Escombros',
  'Venta de Áridos',
  'Servicio de Limpieza',
  'Otro'
]

const handleSubmit = async () => {
  isLoading.value = true
  showSuccess.value = false
  showError.value = false

  // Simulación de envío (aquí integrarías con tu backend)
  try {
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Éxito
    showSuccess.value = true
    formData.value = {
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    }

    setTimeout(() => {
      showSuccess.value = false
    }, 5000)
  } catch (error) {
    showError.value = true
    setTimeout(() => {
      showError.value = false
    }, 5000)
  } finally {
    isLoading.value = false
  }
}

const contactInfo = [
  {
    icon: Phone,
    title: 'Teléfonos',
    values: ['+56 9 4237 9927', '+56 9 7453 4643'],
    links: ['tel:+56942379927', 'tel:+56974534643']
  },
  {
    icon: Mail,
    title: 'Email',
    values: ['contacto@myvdemoliciones.cl'],
    links: ['mailto:contacto@myvdemoliciones.cl']
  },
  {
    icon: MapPin,
    title: 'Cobertura',
    values: ['Todo Chile'],
    links: []
  },
  {
    icon: Clock,
    title: 'Horario',
    values: ['Lunes a Viernes: 8:00 - 18:00', 'Sábados: 9:00 - 14:00'],
    links: []
  }
]
</script>

<template>
  <section class="py-16 md:py-24 bg-base-200">
    <div class="container mx-auto px-4 lg:px-8">
      <!-- Section Header -->
      <div class="text-center mb-12 md:mb-16">
        <div class="badge badge-primary badge-lg mb-4">Contáctenos</div>
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral mb-4">
          Solicite su Cotización Gratuita
        </h2>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
          Responderemos en menos de 24 horas. Cuéntenos sobre su proyecto y le entregaremos
          una cotización personalizada sin compromiso.
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Formulario -->
        <div
          ref="formRef"
          class="lg:col-span-2"
          :class="formVisible ? 'animate-fade-in-left' : 'before-animate-left'"
        >
          <div class="card bg-base-100 shadow-xl">
            <div class="card-body">
              <h3 class="card-title text-2xl text-neutral mb-4">
                Formulario de Cotización
              </h3>

              <!-- Alertas -->
              <div v-if="showSuccess" class="alert alert-success mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="stroke-current shrink-0 h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>¡Mensaje enviado! Nos contactaremos pronto.</span>
              </div>

              <div v-if="showError" class="alert alert-error mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="stroke-current shrink-0 h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>Error al enviar. Intente nuevamente.</span>
              </div>

              <form @submit.prevent="handleSubmit" class="space-y-4">
                <!-- Nombre -->
                <div class="form-control">
                  <label class="label">
                    <span class="label-text font-semibold">Nombre Completo *</span>
                  </label>
                  <input
                    type="text"
                    v-model="formData.name"
                    placeholder="Ingrese su nombre completo"
                    class="input input-bordered w-full"
                    required
                  />
                </div>

                <!-- Email y Teléfono en grid -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div class="form-control">
                    <label class="label">
                      <span class="label-text font-semibold">Email *</span>
                    </label>
                    <input
                      type="email"
                      v-model="formData.email"
                      placeholder="correo@ejemplo.com"
                      class="input input-bordered w-full"
                      required
                    />
                  </div>

                  <div class="form-control">
                    <label class="label">
                      <span class="label-text font-semibold">Teléfono *</span>
                    </label>
                    <input
                      type="tel"
                      v-model="formData.phone"
                      placeholder="+56 9 1234 5678"
                      class="input input-bordered w-full"
                      required
                    />
                  </div>
                </div>

                <!-- Servicio -->
                <div class="form-control">
                  <label class="label">
                    <span class="label-text font-semibold">Tipo de Servicio *</span>
                  </label>
                  <select
                    v-model="formData.service"
                    class="select select-bordered w-full"
                    required
                  >
                    <option value="" disabled>Seleccione un servicio</option>
                    <option v-for="service in services" :key="service" :value="service">
                      {{ service }}
                    </option>
                  </select>
                </div>

                <!-- Mensaje -->
                <div class="form-control">
                  <label class="label">
                    <span class="label-text font-semibold">Mensaje *</span>
                  </label>
                  <textarea
                    v-model="formData.message"
                    class="textarea textarea-bordered h-32"
                    placeholder="Cuéntenos sobre su proyecto..."
                    required
                  ></textarea>
                </div>

                <!-- Privacidad -->
                <div class="form-control">
                  <label class="label cursor-pointer justify-start gap-3">
                    <input type="checkbox" class="checkbox checkbox-primary" required />
                    <span class="label-text text-sm">
                      Acepto la política de privacidad y el tratamiento de mis datos
                    </span>
                  </label>
                </div>

                <!-- Botón Submit -->
                <button
                  type="submit"
                  class="btn btn-primary w-full text-white font-semibold"
                  :disabled="isLoading"
                >
                  <span v-if="!isLoading" class="flex items-center gap-2">
                    <Send :size="20" />
                    Enviar Cotización
                  </span>
                  <span v-else class="loading loading-spinner loading-md"></span>
                </button>
              </form>
            </div>
          </div>
        </div>

        <!-- Información de Contacto -->
        <div
          ref="infoRef"
          class="space-y-6"
          :class="infoVisible ? 'animate-fade-in-right' : 'before-animate-right'"
        >
          <!-- Cards de información -->
          <div
            v-for="info in contactInfo"
            :key="info.title"
            class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
          >
            <div class="card-body p-6">
              <div class="flex items-start gap-4">
                <div class="bg-primary bg-opacity-10 p-3 rounded-lg flex-shrink-0">
                  <component :is="info.icon" :size="24" class="text-primary" />
                </div>
                <div class="flex-grow">
                  <h4 class="font-bold text-neutral mb-2">{{ info.title }}</h4>
                  <div class="space-y-1">
                    <p
                      v-for="(value, index) in info.values"
                      :key="value"
                      class="text-sm text-gray-600"
                    >
                      <a
                        v-if="info.links[index]"
                        :href="info.links[index]"
                        class="hover:text-primary transition-colors"
                      >
                        {{ value }}
                      </a>
                      <span v-else>{{ value }}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- CTA WhatsApp -->
          <div class="card bg-success text-success-content shadow-lg">
            <div class="card-body p-6 text-center">
              <h4 class="font-bold text-lg mb-2">¿Necesita Respuesta Inmediata?</h4>
              <p class="text-sm mb-4">Escríbanos por WhatsApp y le atendemos al instante</p>
              <a
                href="https://wa.me/56942379927"
                target="_blank"
                class="btn btn-neutral text-white font-semibold"
              >
                Chatear por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Mapa (Placeholder) -->
      <div class="mt-12">
        <div class="card bg-base-100 shadow-xl overflow-hidden">
          <div class="h-96 bg-base-300 flex items-center justify-center">
            <div class="text-center p-8">
              <MapPin :size="48" class="text-primary mx-auto mb-4" />
              <h3 class="text-xl font-bold text-neutral mb-2">Cobertura en Todo Chile</h3>
              <p class="text-gray-600">
                Prestamos servicios en todas las regiones del país
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
