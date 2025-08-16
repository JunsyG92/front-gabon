<script setup>
import SejourGallery from './SejourGallery.vue'

defineProps({
  sejour: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['open-gallery'])
</script>

<template>
  <div class="w-full mb-12 sm:mb-16 lg:mb-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6 sm:p-8 lg:p-12">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        <!-- Contenu textuel (2/3) -->
        <div class="lg:col-span-2 space-y-8">
          <div>
            <h3 class="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">
              Découvrez {{ sejour.title }}
            </h3>
            <div class="prose prose-base sm:prose-lg max-w-none">
              <p class="text-gray-600 leading-relaxed mb-6">
                Embarquez pour une aventure inoubliable au cœur du {{ sejour.location }}. 
                Cette expérience unique vous permettra de découvrir des paysages à couper le souffle, 
                une faune exceptionnelle et des cultures authentiques.
              </p>
              
              <h4 class="text-xl font-bold text-gray-800 mb-4">Points forts du séjour</h4>
              <ul class="space-y-2 sm:space-y-3 mb-6">
                <li v-for="stop in sejour.stops" :key="stop.name" class="flex items-start">
                  <div class="w-2 h-2 bg-green-500 rounded-full mr-3 flex-shrink-0 mt-2"></div>
                  <div>
                    <span class="font-semibold text-gray-800">{{ stop.name }}</span>
                    <span class="text-gray-600 ml-2 text-sm">({{ stop.type }})</span>
                  </div>
                </li>
              </ul>
              <div class="bg-green-50 border border-green-200 rounded-lg sm:rounded-xl p-4 sm:p-6">
                <h5 class="font-bold text-green-900 mb-3">Informations pratiques</h5>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span class="font-semibold text-green-800">Niveau :</span>
                    <span class="text-green-700 ml-1">Accessible à tous</span>
                  </div>
                  <div>
                    <span class="font-semibold text-green-800">Groupe :</span>
                    <span class="text-green-700 ml-1">8-12 personnes max</span>
                  </div>
                  <div>
                    <span class="font-semibold text-green-800">Hébergement :</span>
                    <span class="text-green-700 ml-1">Lodge écologique</span>
                  </div>
                  <div>
                    <span class="font-semibold text-green-800">Transport :</span>
                    <span class="text-green-700 ml-1">4x4 tout terrain</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Sidebar avec galerie (1/3) -->
        <div class="lg:col-span-1">
          <div class="sticky top-8 space-y-6">
            <!-- Galerie d'images -->
            <SejourGallery 
              :sejour="sejour"
              @open-gallery="emit('open-gallery', $event)"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.prose {
  max-width: none;
}

.prose p {
  margin-bottom: 1.5rem;
}

.prose h4 {
  margin-top: 2rem;
  margin-bottom: 1rem;
}

.prose ul {
  margin-bottom: 1.5rem;
}
</style>