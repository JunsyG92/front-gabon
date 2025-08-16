<script setup>
import { ref, onMounted } from 'vue'
import SejourSection from './SejourSection.vue'
import { useGSAP } from '../../composables/useGSAP'

const { fadeInElements } = useGSAP()

const sejours = ref([
  {
    id: 1,
    title: 'Safari Loango',
    description: 'Découvrez la faune exceptionnelle du parc national de Loango',
    price: '850€',
    duration: '7 jours',
    location: 'Parc National de Loango',
    stops: [
      { name: 'Libreville', type: 'Départ' },
      { name: 'Omboué', type: 'Étape' },
      { name: 'Loango', type: 'Safari' },
      { name: 'Plage aux éléphants', type: 'Observation' },
      { name: 'Retour Libreville', type: 'Arrivée' }
    ],
    timeline: [
      {
        day: 1,
        title: 'Arrivée à Libreville',
        description: 'Accueil à l\'aéroport et transfert vers l\'hôtel. Briefing sur le safari et préparation du matériel.',
        activities: ['Transfert aéroport', 'Check-in hôtel', 'Briefing safari'],
        duration: 'Journée complète',
        location: 'Libreville',
        image: 'https://images.pexels.com/photos/3889855/pexels-photo-3889855.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1'
      },
      {
        day: 2,
        title: 'Route vers Loango',
        description: 'Départ matinal vers le parc national de Loango. Arrêt à Omboué pour le déjeuner et découverte du village.',
        activities: ['Route panoramique', 'Visite village', 'Installation camp'],
        duration: '8 heures',
        location: 'Omboué - Loango',
        image: 'https://images.pexels.com/photos/1598073/pexels-photo-1598073.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1'
      },
      {
        day: 3,
        title: 'Premier safari',
        description: 'Safari matinal dans le parc. Observation des éléphants, buffles et antilopes dans leur habitat naturel.',
        activities: ['Safari 4x4', 'Observation faune', 'Photos nature'],
        duration: '6 heures',
        location: 'Parc Loango',
        image: 'https://images.pexels.com/photos/631317/pexels-photo-631317.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1'
      },
      {
        day: 4,
        title: 'Plage aux éléphants',
        description: 'Journée exceptionnelle sur la plage où les éléphants viennent se baigner. Phénomène unique au monde.',
        activities: ['Plage sauvage', 'Éléphants de mer', 'Coucher de soleil'],
        duration: 'Journée complète',
        location: 'Plage Loango',
        image: 'https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1'
      }
    ]
  }
])

onMounted(() => {
  setTimeout(() => {
    fadeInElements('.sejour-section', 0.3)
  }, 100)
})
</script>

<template>
  <div class="w-full relative z-30">
    <div class="space-y-24 sm:space-y-32 lg:space-y-40">
      <SejourSection 
        v-for="(sejour, index) in sejours" 
        :key="sejour.id"
        :sejour="sejour"
        :sejour-index="index + 1"
        class="sejour-section opacity-0"
      /> 
    </div>
  </div>
</template>