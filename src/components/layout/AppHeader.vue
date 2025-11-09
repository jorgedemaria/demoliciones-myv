<script setup>
import { ref } from 'vue'
import { Menu, X } from 'lucide-vue-next'
import logo from '../../assets/logo2.png'

const isMenuOpen = ref(false)

const menuItems = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Contacto', href: '#contacto' }
]

const closeMenu = () => {
  isMenuOpen.value = false
}

const scrollToSection = (href) => {
  closeMenu()
  const element = document.querySelector(href)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<template>
  <div class="drawer">
    <input
      id="main-drawer"
      type="checkbox"
      class="drawer-toggle"
      v-model="isMenuOpen"
    />
    <div class="drawer-content">
      <!-- Navbar -->
      <div class="navbar bg-base-100 shadow-md fixed top-0 z-50 px-4 lg:px-8">
        <div class="navbar-start">
          <label for="main-drawer" class="btn btn-ghost lg:hidden">
            <Menu :size="24" />
          </label>
          <a href="#inicio" class="flex items-center gap-2">
            <img :src="logo" alt="Demoliciones M&V" class="h-10 lg:h-12 w-auto" />
          </a>
        </div>

        <!-- Desktop Menu -->
        <div class="navbar-center hidden lg:flex">
          <ul class="menu menu-horizontal px-1 gap-2">
            <li v-for="item in menuItems" :key="item.label">
              <a
                :href="item.href"
                @click.prevent="scrollToSection(item.href)"
                class="font-medium hover:text-primary transition-colors"
              >
                {{ item.label }}
              </a>
            </li>
          </ul>
        </div>

        <div class="navbar-end">
          <a
            href="#contacto"
            @click.prevent="scrollToSection('#contacto')"
            class="btn btn-primary text-white font-semibold"
          >
            Cotizar Gratis
          </a>
        </div>
      </div>

      <!-- Spacer para el navbar fixed -->
      <div class="h-16"></div>
    </div>

    <!-- Sidebar Mobile Menu -->
    <div class="drawer-side">
      <label for="main-drawer" class="drawer-overlay"></label>
      <ul class="menu p-4 w-80 min-h-full bg-base-100 text-base-content">
        <!-- Logo en el menú -->
        <li class="mb-4">
          <div class="pointer-events-none flex justify-center">
            <img :src="logo" alt="Demoliciones M&V" class="h-16 w-auto" />
          </div>
        </li>

        <div class="divider my-2"></div>

        <!-- Menu Items -->
        <li v-for="item in menuItems" :key="item.label">
          <a
            :href="item.href"
            @click.prevent="scrollToSection(item.href)"
            class="text-lg font-medium"
          >
            {{ item.label }}
          </a>
        </li>

        <div class="divider my-2"></div>

        <li>
          <a
            href="#contacto"
            @click.prevent="scrollToSection('#contacto')"
            class="btn btn-primary text-white font-semibold"
          >
            Cotizar Gratis
          </a>
        </li>
      </ul>
    </div>
  </div>
</template>
