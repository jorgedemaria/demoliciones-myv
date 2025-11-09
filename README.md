# Demoliciones M&V - Sitio Web Moderno

Sitio web moderno y profesional para Demoliciones M&V, empresa especializada en demoliciones, excavaciones y movimiento de tierra con 20 años de experiencia en Chile.

## Características

- **Diseño Moderno**: Interfaz limpia y profesional con diseño responsive
- **Tecnologías Actuales**: Vue 3 + Vite + Tailwind CSS + DaisyUI
- **Animaciones Suaves**: Contadores animados, transiciones y efectos de scroll
- **Optimizado**: Performance optimizado con lazy loading de imágenes
- **Componentes Reutilizables**: Arquitectura modular y mantenible
- **Mobile First**: Diseño responsive que funciona en todos los dispositivos

## Stack Tecnológico

- **Framework**: Vue 3 (Composition API)
- **Build Tool**: Vite
- **Estilos**: Tailwind CSS
- **Componentes UI**: DaisyUI
- **Iconos**: Lucide Vue Next
- **Utilidades**: VueUse

## Requisitos Previos

- Node.js 20.19+ o 22.12+ (recomendado)
- npm o yarn

## Instalación

1. **Clonar o descargar el proyecto**

```bash
cd demoliciones-myv
```

2. **Instalar dependencias**

```bash
npm install
```

3. **Iniciar servidor de desarrollo**

```bash
npm run dev
```

El sitio estará disponible en [http://localhost:5173/](http://localhost:5173/)

## Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Inicia servidor de desarrollo

# Producción
npm run build        # Genera build de producción
npm run preview      # Previsualiza build de producción
```

## Estructura del Proyecto

```
demoliciones-myv/
├── public/              # Archivos estáticos
├── src/
│   ├── assets/          # Recursos (imágenes, etc.)
│   │   └── images/
│   ├── components/
│   │   ├── layout/      # Componentes de layout
│   │   │   ├── AppHeader.vue
│   │   │   └── AppFooter.vue
│   │   ├── sections/    # Secciones de la página
│   │   │   ├── HeroSection.vue
│   │   │   ├── AboutSection.vue
│   │   │   ├── ServicesSection.vue
│   │   │   ├── StatsSection.vue
│   │   │   ├── ProjectsSection.vue
│   │   │   └── ContactSection.vue
│   │   └── ui/          # Componentes UI reutilizables
│   │       └── WhatsAppButton.vue
│   ├── composables/     # Composables personalizados
│   ├── App.vue          # Componente raíz
│   ├── main.js          # Punto de entrada
│   └── style.css        # Estilos globales
├── index.html
├── package.json
├── tailwind.config.js   # Configuración de Tailwind + DaisyUI
├── vite.config.js       # Configuración de Vite
└── README.md
```

## Secciones del Sitio

### 1. Hero Section
- Título principal impactante
- Estadísticas clave (20 años, 200+ proyectos)
- CTAs prominentes (Cotización + Llamar)
- Imagen de fondo profesional

### 2. About Section
- Descripción de la empresa
- Valores y diferenciadores
- Imagen del equipo
- CTAs a servicios y proyectos

### 3. Services Section
- 6 servicios principales:
  - Demoliciones
  - Mejoramiento de Terreno
  - Retiro de Asbesto
  - Retiro de Escombros
  - Venta de Áridos
  - Servicio de Limpieza
- Cards con iconos y descripciones
- CTA individual por servicio

### 4. Stats Section
- Contadores animados con Intersection Observer
- 4 métricas clave
- Fondo oscuro con contraste

### 5. Projects Section
- Galería de 8 proyectos
- Filtros por categoría
- Modal con detalles al hacer clic
- Lazy loading de imágenes

### 6. Contact Section
- Formulario de cotización funcional
- Información de contacto completa
- Integración con WhatsApp
- Placeholder para mapa

### 7. WhatsApp Button
- Botón flotante con animación pulse
- Aparece después de scroll
- Tooltip informativo
- Link directo a WhatsApp

## Configuración del Tema

El tema personalizado se configura en `tailwind.config.js`:

```javascript
daisyui: {
  themes: [
    {
      demoliciones: {
        "primary": "#f59e0b",      // Amber 500
        "secondary": "#ea580c",    // Orange 600
        "accent": "#64748b",       // Slate 500
        "neutral": "#1e293b",      // Slate 800
        "base-100": "#ffffff",     // Blanco
        // ... más colores
      },
    },
  ],
}
```

## Personalización

### Cambiar Colores

Edita `tailwind.config.js` en la sección `daisyui.themes`:

```javascript
"primary": "#tu-color",
"secondary": "#tu-color",
```

### Cambiar Contenido

Los textos están en los archivos `.vue` de cada sección. Por ejemplo:
- **Servicios**: `src/components/sections/ServicesSection.vue`
- **Estadísticas**: `src/components/sections/StatsSection.vue`
- **Contacto**: `src/components/sections/ContactSection.vue`

### Cambiar Imágenes

Las imágenes actualmente usan Unsplash. Para usar imágenes propias:

1. Coloca las imágenes en `src/assets/images/`
2. Importa en el componente:
```javascript
import heroImage from '../assets/images/hero.jpg'
```
3. Usa en el template:
```html
<img :src="heroImage" alt="..." />
```

### Configurar WhatsApp

Edita el número en `src/components/ui/WhatsAppButton.vue`:

```javascript
const whatsappNumber = '56942379927' // Tu número aquí
```

### Integrar Formulario con Backend

En `src/components/sections/ContactSection.vue`, reemplaza la simulación con tu endpoint:

```javascript
const handleSubmit = async () => {
  isLoading.value = true
  try {
    // Tu lógica aquí
    const response = await fetch('/api/contact', {
      method: 'POST',
      body: JSON.stringify(formData.value)
    })
    // ...
  } catch (error) {
    // ...
  }
}
```

## Optimizaciones Implementadas

- ✅ Lazy loading de imágenes
- ✅ Animaciones con Intersection Observer
- ✅ Code splitting automático
- ✅ Smooth scroll entre secciones
- ✅ Responsive design mobile-first
- ✅ Componentes modulares
- ✅ Tema DaisyUI personalizado
- ✅ Transiciones suaves
- ✅ Performance optimizado

## Próximas Mejoras Sugeridas

1. **SEO**:
   - Meta tags dinámicos
   - Schema.org markup
   - Sitemap XML

2. **Backend**:
   - API para formulario de contacto
   - Sistema de gestión de proyectos
   - Dashboard de administración

3. **Features**:
   - Blog/noticias
   - Testimonios dinámicos
   - Calculadora de cotización
   - Chat en vivo
   - Multiidioma

4. **Performance**:
   - Conversión de imágenes a WebP
   - PWA (Progressive Web App)
   - CDN para assets estáticos

## Información de Contacto (Sitio Original)

- **Sitio Original**: https://www.demolicionesmyv.cl/
- **Teléfonos**:
  - +56 9 4237 9927
  - +56 9 7453 4643
- **Email**: contacto@myvdemoliciones.cl
- **Cobertura**: Todo Chile

## Licencia

Este proyecto fue desarrollado como propuesta de mejora y portafolio.

## Autor

Desarrollado con Vue 3, Tailwind CSS y DaisyUI

---

**Nota**: Las imágenes actuales son de Unsplash (placeholder). Para producción, reemplazar con imágenes reales de proyectos de Demoliciones M&V.
