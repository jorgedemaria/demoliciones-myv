<script setup>
import AppHeader from './components/layout/AppHeader.vue'
import AppFooter from './components/layout/AppFooter.vue'
import HeroSection from './components/sections/HeroSection.vue'
import AboutSection from './components/sections/AboutSection.vue'
import ServicesSection from './components/sections/ServicesSection.vue'
import StatsSection from './components/sections/StatsSection.vue'
import ProjectsSection from './components/sections/ProjectsSection.vue'
import ContactSection from './components/sections/ContactSection.vue'
import WhatsAppButton from './components/ui/WhatsAppButton.vue'
</script>

<template>
  <div class="min-h-screen" data-theme="demoliciones">
    <AppHeader />

    <main>
      <HeroSection id="inicio" />
      <AboutSection id="nosotros" />
      <ServicesSection id="servicios" />
      <StatsSection />
      <ProjectsSection id="proyectos" />
      <ContactSection id="contacto" />
    </main>

    <AppFooter />
    <WhatsAppButton />
  </div>
</template>
