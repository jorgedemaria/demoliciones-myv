<script setup>
import { ref, onMounted } from "vue";
import { useIntersectionObserver } from "@vueuse/core";
import {
  Hammer,
  TrendingUp,
  AlertTriangle,
  Trash2,
  Mountain,
  Sparkles,
} from "lucide-vue-next";

const services = [
  {
    icon: Hammer,
    title: "Demoliciones",
    description:
      "Demoliciones profesionales realizadas de acuerdo al tipo de material. Trabajamos con excavadoras y herramientas especializadas como martillos, palas y cizallas.",
    features: [
      "Demolición controlada",
      "Equipos especializados",
      "Permisos municipales",
    ],
  },
  {
    icon: TrendingUp,
    title: "Mejoramiento de Terreno",
    description:
      "Movimiento y remoción de tierra con maquinaria adecuada. Preparamos su terreno para la construcción con los más altos estándares de calidad.",
    features: ["Nivelación de terrenos", "Excavaciones", "Compactación"],
  },
  {
    icon: AlertTriangle,
    title: "Retiro de Asbesto",
    description:
      "Soluciones seguras y efectivas para eliminación de asbesto. Equipo capacitado con tecnología moderna cumpliendo todas las normativas vigentes.",
    features: [
      "Proceso certificado",
      "Equipos de seguridad",
      "Disposición legal",
    ],
  },
  {
    icon: Trash2,
    title: "Retiro de Escombros",
    description:
      "Retiro de electrodomésticos, muebles y residuos no orgánicos. Carga, traslado y disposición en botaderos oficiales autorizados por SESMA.",
    features: ["Carga incluida", "Botaderos oficiales", "Certificados SESMA"],
  },
  {
    icon: Mountain,
    title: "Venta de Áridos",
    description:
      "Venta de arenas, ripio, gravillas, estabilizado, pomacita e integral natural. Materiales de la mejor calidad con despacho garantizado.",
    features: ["Diversos tipos", "Mejor calidad", "Despacho incluido"],
  },
  {
    icon: Sparkles,
    title: "Servicio de Limpieza",
    description:
      "Servicio integral de limpieza y retiro de desechos. Nos encargamos de dejar sus instalaciones impecables tras cualquier proyecto.",
    features: ["Limpieza profunda", "Retiro completo", "Equipo profesional"],
  },
];

// Array para controlar la visibilidad de cada servicio
const servicesVisible = ref(new Array(services.length).fill(false));
const servicesContainerRef = ref(null);
const hasTriggered = ref(false);

onMounted(() => {
  // Observer para el contenedor
  if (servicesContainerRef.value) {
    useIntersectionObserver(
      servicesContainerRef,
      ([{ isIntersecting }]) => {
        if (isIntersecting && !hasTriggered.value) {
          hasTriggered.value = true;
          // Activar cada servicio con un delay escalonado
          services.forEach((_, index) => {
            setTimeout(() => {
              servicesVisible.value[index] = true;
            }, index * 250); // 250ms entre cada card
          });
        }
      },
      { threshold: 0.1 }
    );
  }
});

const scrollToContact = () => {
  const element = document.querySelector("#contacto");
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};
</script>

<template>
  <section class="py-16 md:py-24 bg-base-100">
    <div class="container mx-auto px-4 lg:px-8">
      <!-- Section Header -->
      <div class="text-center mb-12 md:mb-16">
        <div class="badge badge-primary badge-lg mb-4">Nuestros Servicios</div>
        <h2
          class="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral mb-4"
        >
          Soluciones Integrales para sus Proyectos
        </h2>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
          Ofrecemos una amplia gama de servicios especializados con la calidad y
          profesionalismo que nos caracteriza
        </p>
      </div>

      <!-- Services Grid -->
      <div
        ref="servicesContainerRef"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
      >
        <div
          v-for="(service, index) in services"
          :key="service.title"
          class="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-base-300"
          :class="
            servicesVisible[index] ? 'animate-fade-in-up' : 'before-animate'
          "
        >
          <div class="card-body">
            <!-- Icon -->
            <div class="mb-4">
              <div
                class="bg-primary bg-opacity-10 w-16 h-16 rounded-lg flex items-center justify-center"
              >
                <component :is="service.icon" :size="32" class="text-primary" />
              </div>
            </div>

            <!-- Title -->
            <h3 class="card-title text-xl font-bold text-neutral mb-2">
              {{ service.title }}
            </h3>

            <!-- Description -->
            <p class="text-gray-600 mb-4 flex-grow">
              {{ service.description }}
            </p>

            <!-- Features -->
            <div class="space-y-2 mb-4">
              <div
                v-for="feature in service.features"
                :key="feature"
                class="flex items-center gap-2 text-sm text-gray-700"
              >
                <span class="text-primary font-bold">✓</span>
                <span>{{ feature }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom CTA -->
      <div class="text-center mt-12 md:mt-16">
        <div class="bg-base-200 rounded-2xl p-8 md:p-12">
          <h3 class="text-2xl md:text-3xl font-bold text-neutral mb-4">
            ¿No encuentra el servicio que busca?
          </h3>
          <p class="text-lg text-gray-600 mb-6">
            Contáctenos y con gusto evaluaremos su proyecto. Tenemos soluciones
            personalizadas para cada necesidad.
          </p>
          <button
            @click="scrollToContact"
            class="btn btn-primary btn-lg text-white font-semibold"
          >
            Consultar Ahora
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
