import { ref, onMounted } from 'vue'
import { useIntersectionObserver } from '@vueuse/core'

export function useScrollAnimation(options = {}) {
  const {
    threshold = 0.4,
    once = true
  } = options

  const target = ref(null)
  const isVisible = ref(false)

  onMounted(() => {
    useIntersectionObserver(
      target,
      ([{ isIntersecting }]) => {
        if (isIntersecting) {
          isVisible.value = true
        } else if (!once) {
          isVisible.value = false
        }
      },
      { threshold }
    )
  })

  return {
    target,
    isVisible
  }
}
