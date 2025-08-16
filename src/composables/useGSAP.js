import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { onMounted, onUnmounted, nextTick } from 'vue'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

export function useGSAP() {
  let animations = []

  // Page load animations
  const fadeInElements = (selector, delay = 0) => {
    return nextTick(() => {
      const elements = document.querySelectorAll(selector)
      if (elements.length === 0) return
      
      gsap.set(elements, { opacity: 0, y: 30 })
      
      const tl = gsap.timeline()
      tl.to(elements, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        delay,
        ease: "power2.out"
      })
      animations.push(tl)
      return tl
    })
  }

  // Parallax effect
  const parallaxEffect = (selector, speed = 0.5) => {
    return nextTick(() => {
      const elements = document.querySelectorAll(selector)
      if (elements.length === 0) return
      
      elements.forEach(element => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            refreshPriority: -1
          }
        })
        tl.to(element, {
          y: (i, target) => -window.innerHeight * speed,
          ease: "none"
        })
        animations.push(tl)
      })
    })
  }

  // Reveal cards on scroll
  const revealCards = (selector) => {
    return nextTick(() => {
      const elements = document.querySelectorAll(selector)
      if (elements.length === 0) return
      
      gsap.set(elements, { opacity: 0, y: 50, scale: 0.9 })
      
      elements.forEach((element, index) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            end: "bottom 15%",
            toggleActions: "play none none reverse",
            refreshPriority: -1
          }
        })
        tl.to(element, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          delay: index * 0.1,
          ease: "back.out(1.7)"
        })
        animations.push(tl)
      })
    })
  }

  // Hover effects
  const addHoverEffects = (selector) => {
    return nextTick(() => {
      const elements = document.querySelectorAll(selector)
      elements.forEach(element => {
        element.addEventListener('mouseenter', () => {
          gsap.to(element, {
            scale: 1.05,
            y: -5,
            duration: 0.3,
            ease: "power2.out"
          })
        })
        
        element.addEventListener('mouseleave', () => {
          gsap.to(element, {
            scale: 1,
            y: 0,
            duration: 0.3,
            ease: "power2.out"
          })
        })
      })
    })
  }

  // Loading spinner
  const createLoadingSpinner = (container) => {
    const spinner = document.createElement('div')
    spinner.className = 'fixed inset-0 bg-white bg-opacity-90 flex items-center justify-center z-50'
    spinner.innerHTML = `
      <div class="relative">
        <div class="w-12 h-12 border-4 border-blue-200 rounded-full"></div>
        <div class="w-12 h-12 border-4 border-blue-600 rounded-full border-t-transparent absolute top-0 left-0 animate-spin"></div>
      </div>
    `
    container.appendChild(spinner)
    
    // Animate spinner
    gsap.from(spinner, {
      opacity: 0,
      duration: 0.3
    })
    
    return spinner
  }

  // Remove loading spinner
  const removeLoadingSpinner = (spinner) => {
    gsap.to(spinner, {
      opacity: 0,
      duration: 0.3,
      onComplete: () => spinner.remove()
    })
  }

  // Form focus animations
  const animateFormInputs = (selector) => {
    return nextTick(() => {
      const inputs = document.querySelectorAll(selector)
      inputs.forEach(input => {
        input.addEventListener('focus', () => {
          gsap.to(input, {
            scale: 1.02,
            duration: 0.2,
            ease: "power2.out"
          })
        })
        
        input.addEventListener('blur', () => {
          gsap.to(input, {
            scale: 1,
            duration: 0.2,
            ease: "power2.out"
          })
        })
      })
    })
  }

  // Page transition
  const pageTransition = (element, direction = 'right') => {
    const x = direction === 'right' ? 100 : -100
    
    return gsap.timeline()
      .to(element, {
        opacity: 0,
        x: -x,
        duration: 0.3,
        ease: "power2.in"
      })
      .set(element, { x })
      .to(element, {
        opacity: 1,
        x: 0,
        duration: 0.3,
        ease: "power2.out"
      })
  }

  // Refresh ScrollTrigger after DOM changes
  const refreshScrollTrigger = () => {
    return nextTick(() => {
      ScrollTrigger.refresh()
    })
  }

  // Initialize all animations
  const initAnimations = () => {
    return nextTick(() => {
      ScrollTrigger.refresh()
    })
  }

  // Cleanup function
  const cleanup = () => {
    animations.forEach(animation => {
      if (animation.kill) animation.kill()
    })
    ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    animations = []
  }

  onUnmounted(() => {
    cleanup()
  })

  return {
    fadeInElements,
    parallaxEffect,
    revealCards,
    addHoverEffects,
    createLoadingSpinner,
    removeLoadingSpinner,
    animateFormInputs,
    pageTransition,
    cleanup,
    refreshScrollTrigger,
    initAnimations,
    gsap,
    ScrollTrigger
  }
}