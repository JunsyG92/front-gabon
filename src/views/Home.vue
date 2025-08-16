<script setup>
import { onMounted, nextTick } from 'vue'
import { ref } from 'vue'
import HeroSection from '../components/home/HeroSection.vue'
import SejoursSection from '../components/home/SejoursSection.vue'
import TestimonialSection from '../components/home/TestimonialSection.vue'
import TeamSection from '../components/common/organisms/TeamSection.vue'
import Header from '../components/common/organisms/Header.vue'
import Footer from '../components/common/organisms/Footer.vue'
import { useGSAP } from '../composables/useGSAP'
import { useMeta } from '../composables/useMeta'

// SEO Meta
useMeta({
  title: 'Accueil - Plateforme Gabon',
  description: 'Découvrez notre plateforme moderne inspirée de la beauté du Gabon. Construite avec Vue 3, Tailwind CSS et des animations GSAP.',
  keywords: 'gabon, plateforme, vue, tailwind, moderne, réservation'
})

const { refreshScrollTrigger, initAnimations } = useGSAP()

onMounted(() => {
  setTimeout(() => {
    refreshScrollTrigger()
    initAnimations()
  }, 100)
})
</script>

<template>
  <div>
    <Header />
    <HeroSection />
    <SejoursSection />
    <TeamSection />
    <Footer />
  </div>
</template>