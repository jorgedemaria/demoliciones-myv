<script setup>
import { ref } from 'vue'
import { X, ZoomIn } from 'lucide-vue-next'
import { useScrollAnimation } from '../../composables/useScrollAnimation'

// Importar todas las imágenes locales
import img1 from '../../assets/proyectos/1.jpg'
import img2 from '../../assets/proyectos/2.jpg'
import img3 from '../../assets/proyectos/3.jpg'
import img4 from '../../assets/proyectos/4.jpg'
import img5 from '../../assets/proyectos/5.jpg'
import img6 from '../../assets/proyectos/6.jpg'
import img7 from '../../assets/proyectos/7.jpg'
import img8 from '../../assets/proyectos/8.jpg'
import img9 from '../../assets/proyectos/9.jpg'
import img10 from '../../assets/proyectos/10.jpg'
import img11 from '../../assets/proyectos/11.jpg'
import img12 from '../../assets/proyectos/12.jpg'

const { target: projectsRef, isVisible: projectsVisible } = useScrollAnimation()

const selectedProject = ref(null)
const selectedFilter = ref('all')

const projects = [
  {
    id: 1,
    title: 'Proyecto 1',
    category: 'demolicion',
    image: img1,
    description: 'Demolición profesional con equipo especializado'
  },
  {
    id: 2,
    title: 'Proyecto 2',
    category: 'excavacion',
    image: img2,
    description: 'Excavación y preparación de terreno'
  },
  {
    id: 3,
    title: 'Proyecto 3',
    category: 'demolicion',
    image: img3,
    description: 'Demolición controlada en zona urbana'
  },
  {
    id: 4,
    title: 'Proyecto 4',
    category: 'movimiento-tierra',
    image: img4,
    description: 'Movimiento de tierra y nivelación'
  },
  {
    id: 5,
    title: 'Proyecto 5',
    category: 'demolicion',
    image: img5,
    description: 'Demolición de estructura industrial'
  },
  {
    id: 6,
    title: 'Proyecto 6',
    category: 'excavacion',
    image: img6,
    description: 'Excavación para fundaciones'
  },
  {
    id: 7,
    title: 'Proyecto 7',
    category: 'movimiento-tierra',
    image: img7,
    description: 'Mejoramiento y compactación de terreno'
  },
  {
    id: 8,
    title: 'Proyecto 8',
    category: 'demolicion',
    image: img8,
    description: 'Demolición y retiro de escombros'
  },
  {
    id: 9,
    title: 'Proyecto 9',
    category: 'demolicion',
    image: img9,
    description: 'Demolición selectiva'
  },
  {
    id: 10,
    title: 'Proyecto 10',
    category: 'excavacion',
    image: img10,
    description: 'Excavación profunda'
  },
  {
    id: 11,
    title: 'Proyecto 11',
    category: 'movimiento-tierra',
    image: img11,
    description: 'Movimiento de tierra a gran escala'
  },
  {
    id: 12,
    title: 'Proyecto 12',
    category: 'demolicion',
    image: img12,
    description: 'Demolición completa de edificación'
  }
]

const filters = [
  { id: 'all', label: 'Todos los Proyectos' },
  { id: 'demolicion', label: 'Demoliciones' },
  { id: 'excavacion', label: 'Excavaciones' },
  { id: 'movimiento-tierra', label: 'Movimiento de Tierra' }
]

const filteredProjects = ref(projects)

const filterProjects = (category) => {
  selectedFilter.value = category
  if (category === 'all') {
    filteredProjects.value = projects
  } else {
    filteredProjects.value = projects.filter((p) => p.category === category)
  }
}

const openModal = (project) => {
  selectedProject.value = project
  document.getElementById('project_modal').showModal()
}

const closeModal = () => {
  selectedProject.value = null
  document.getElementById('project_modal').close()
}
</script>

<template>
  <section class="py-16 md:py-24 bg-base-100">
    <div class="container mx-auto px-4 lg:px-8">
      <!-- Section Header -->
      <div class="text-center mb-12 md:mb-16">
        <div class="badge badge-primary badge-lg mb-4">Nuestros Proyectos</div>
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral mb-4">
          Trabajos Realizados con Éxito
        </h2>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
          Explora algunos de los proyectos que hemos completado con la calidad y profesionalismo
          que nos caracteriza
        </p>
      </div>

      <!-- Filters -->
      <div class="flex flex-wrap justify-center gap-3 mb-12">
        <button
          v-for="filter in filters"
          :key="filter.id"
          @click="filterProjects(filter.id)"
          :class="[
            'btn',
            selectedFilter === filter.id
              ? 'btn-primary text-white'
              : 'btn-outline btn-neutral'
          ]"
        >
          {{ filter.label }}
        </button>
      </div>

      <!-- Projects Grid -->
      <div ref="projectsRef" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <div
          v-for="(project, index) in filteredProjects"
          :key="project.id"
          @click="openModal(project)"
          class="card bg-base-100 shadow-xl hover:shadow-2xl cursor-pointer group overflow-hidden transition-all duration-700"
          :class="projectsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
          :style="{
            transitionDelay: projectsVisible ? `${index * 100}ms` : '0ms'
          }"
        >
          <figure class="relative h-64 overflow-hidden">
            <img
              :src="project.image"
              :alt="project.title"
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
            <!-- Overlay con icono -->
            <div class="absolute inset-0 bg-neutral bg-opacity-0 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center">
              <ZoomIn
                :size="48"
                class="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
            </div>
            <!-- Badge de categoría -->
            <div class="absolute top-4 right-4">
              <div class="badge badge-primary text-white font-semibold capitalize">
                {{ project.category.replace('-', ' ') }}
              </div>
            </div>
          </figure>
          <div class="card-body p-4">
            <h3 class="card-title text-lg text-neutral">{{ project.title }}</h3>
            <p class="text-sm text-gray-600">{{ project.date }}</p>
          </div>
        </div>
      </div>

      <!-- Modal -->
      <dialog id="project_modal" class="modal">
        <div class="modal-box max-w-3xl">
          <form method="dialog">
            <button
              class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
              @click="closeModal"
            >
              <X :size="20" />
            </button>
          </form>

          <div v-if="selectedProject">
            <img
              :src="selectedProject.image"
              :alt="selectedProject.title"
              class="w-full h-96 object-cover rounded-lg mb-6"
            />
            <div class="badge badge-primary mb-3 capitalize">
              {{ selectedProject.category.replace('-', ' ') }}
            </div>
            <h3 class="text-3xl font-bold text-neutral mb-2">
              {{ selectedProject.title }}
            </h3>
            <p class="text-gray-600 mb-4">{{ selectedProject.date }}</p>
            <p class="text-lg text-gray-700 leading-relaxed">
              {{ selectedProject.description }}
            </p>

            <!-- Información adicional -->
            <div class="mt-6 bg-base-200 p-6 rounded-lg">
              <h4 class="font-bold text-lg mb-3">Detalles del Proyecto</h4>
              <ul class="space-y-2">
                <li class="flex items-center gap-2">
                  <span class="text-primary font-bold">✓</span>
                  <span>Cumplimiento de plazos</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="text-primary font-bold">✓</span>
                  <span>Normativas de seguridad aplicadas</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="text-primary font-bold">✓</span>
                  <span>Cliente satisfecho</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="text-primary font-bold">✓</span>
                  <span>Gestión de residuos certificada</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <form method="dialog" class="modal-backdrop">
          <button @click="closeModal">close</button>
        </form>
      </dialog>
    </div>
  </section>
</template>
