<script setup>
import { ref, onMounted } from 'vue'
import { useGSAP } from '../../composables/useGSAP'
import Card from '../common/atoms/Card.vue'

const { revealCards, addHoverEffects } = useGSAP()

const testimonials = ref([
  {
    id: 1,
    name: 'Marie Dubois',
    location: 'Paris, France',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
    rating: 5,
    comment: 'Une expérience inoubliable ! Le safari à Loango était magique, nous avons vu des éléphants sur la plage. L\'organisation était parfaite.',
    trip: 'Safari Loango'
  },
  {
    id: 2,
    name: 'Jean-Pierre Martin',
    location: 'Lyon, France',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
    rating: 5,
    comment: 'La forêt équatoriale m\'a complètement dépaysé. Les guides locaux étaient exceptionnels et très respectueux de l\'environnement.',
    trip: 'Forêt Équatoriale'
  },
  {
    id: 3,
    name: 'Sophie Leroy',
    location: 'Marseille, France',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
    rating: 5,
    comment: 'Rencontrer les communautés Fang a été un privilège. Leur hospitalité et leurs traditions m\'ont profondément touchée.',
    trip: 'Culture Fang'
  },
  {
    id: 4,
    name: 'Thomas Rousseau',
    location: 'Toulouse, France',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
    rating: 5,
    comment: 'Les plages de Mayumba sont paradisiaques ! Observer les tortues pondre sous les étoiles restera gravé dans ma mémoire.',
    trip: 'Côte Atlantique'
  },
  {
    id: 5,
    name: 'Camille Moreau',
    location: 'Nantes, France',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
    rating: 5,
    comment: 'Les cascades des Monts de Cristal sont à couper le souffle. Un trek inoubliable dans une nature préservée.',
    trip: 'Monts de Cristal'
  },
  {
    id: 6,
    name: 'Antoine Durand',
    location: 'Bordeaux, France',
    avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
    rating: 4,
    comment: 'Libreville m\'a surpris par son dynamisme. Un parfait mélange entre modernité et traditions africaines.',
    trip: 'Libreville Moderne'
  }
])

onMounted(() => {
  setTimeout(() => {
    revealCards('.testimonial-card')
    addHoverEffects('.testimonial-card')
  }, 300)
})

const renderStars = (rating) => {
  return Array.from({ length: 5 }, (_, i) => i < rating)
}
</script>

<template>
  <section class="py-16 sm:py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6 sm:p-8 lg:p-12">
      <div class="text-center mb-12">
        <h2 class="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
          Témoignages de nos voyageurs
        </h2>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
          Découvrez les expériences authentiques de ceux qui ont exploré le Gabon avec nous
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Card 
          v-for="testimonial in testimonials" 
          :key="testimonial.id"
          variant="glass"
          class="testimonial-card"
        >
          <div class="flex items-center mb-4">
            <img 
              :src="testimonial.avatar" 
              :alt="testimonial.name"
              class="w-12 h-12 rounded-full object-cover mr-4"
            />
            <div>
              <h4 class="font-semibold text-neutral-900">{{ testimonial.name }}</h4>
              <p class="text-sm text-neutral-600">{{ testimonial.location }}</p>
            </div>
          </div>

          <div class="flex items-center mb-3">
            <div class="flex mr-2">
              <svg 
                v-for="(filled, index) in renderStars(testimonial.rating)" 
                :key="index"
                :class="filled ? 'text-savane-500' : 'text-neutral-300'"
                class="w-4 h-4 fill-current"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
            </div>
            <span class="text-sm font-medium text-forest-600">{{ testimonial.trip }}</span>
          </div>

          <blockquote class="text-neutral-700 italic leading-relaxed">
            "{{ testimonial.comment }}"
          </blockquote>
        </Card>
      </div>

      <div class="text-center mt-12">
        <a href="#booking-section" class="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#0052a3] to-[#003d7a] text-white font-semibold rounded-full transition-all duration-300 hover:from-[#003d7a] hover:to-[#002952] shadow-lg hover:shadow-xl">
          Planifiez votre voyage
          <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
          </svg>
        </a>
      </div>
    </div>
  </section>
</template>