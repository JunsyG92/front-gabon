<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import ContactModal from './ContactModal.vue'
import LoginModal from './LoginModal.vue'
import SignupModal from './SignupModal.vue'
import ForgotPasswordModal from './ForgotPasswordModal.vue'
import ResetPasswordModal from './ResetPasswordModal.vue'

import Button from "../atoms/Button.vue"

const router = useRouter()
const route = useRoute() 

const isScrolled = ref(false)
const showContactModal = ref(false)
const showLoginModal = ref(false)
const showSignupModal = ref(false)
const showForgotPasswordModal = ref(false)
const showResetPasswordModal = ref(false)
const resetPasswordData = ref({ email: '', token: '' })

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

// Fermer le menu mobile quand on change de route
watch(() => {
  // Plus besoin de fermer le menu mobile
})

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  document.body.style.overflow = 'auto'
})

const openContactModal = () => {
  showContactModal.value = true
  // Ajouter query parameter
  router.push({ query: { ...route.query, modal: 'contact' } })
}

const closeContactModal = () => {
  showContactModal.value = false
  // Supprimer query parameter
  const query = { ...route.query }
  delete query.modal
  router.push({ query })
}

const openLoginModal = () => {
  showLoginModal.value = true
  // Ajouter query parameter
  router.push({ query: { ...route.query, modal: 'login' } })
}

const closeLoginModal = () => {
  showLoginModal.value = false
  // Supprimer query parameter
  const query = { ...route.query }
  delete query.modal
  router.push({ query })
}

const openSignupModal = () => {
  showSignupModal.value = true
  // Ajouter query parameter
  router.push({ query: { ...route.query, modal: 'signup' } })
}

const closeSignupModal = () => {
  showSignupModal.value = false
  // Supprimer query parameter
  const query = { ...route.query }
  delete query.modal
  router.push({ query })
}

const openForgotPasswordModal = () => {
  showForgotPasswordModal.value = true
  // Ajouter query parameter
  router.push({ query: { ...route.query, modal: 'forgot-password' } })
}

const closeForgotPasswordModal = () => {
  showForgotPasswordModal.value = false
  // Supprimer query parameter
  const query = { ...route.query }
  delete query.modal
  router.push({ query })
}

const openResetPasswordModal = (data) => {
  resetPasswordData.value = data
  showResetPasswordModal.value = true
  // Ajouter query parameter
  router.push({ query: { ...route.query, modal: 'reset-password' } })
}

const closeResetPasswordModal = () => {
  showResetPasswordModal.value = false
  // Supprimer query parameter
  const query = { ...route.query }
  delete query.modal
  router.push({ query })
}

const scrollToBooking = () => {
  const bookingSection = document.querySelector('[data-booking-section]')
  if (bookingSection) {
    bookingSection.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    })
  }
}

const switchToForgotPassword = () => {
  showLoginModal.value = false
  setTimeout(() => {
    openForgotPasswordModal()
  }, 100)
}

const switchToSignup = () => {
  showLoginModal.value = false
  setTimeout(() => {
    openSignupModal()
  }, 100)
}

const switchToLoginFromSignup = () => {
  showSignupModal.value = false
  setTimeout(() => {
    openLoginModal()
  }, 100)
}

const switchToLogin = () => {
  showForgotPasswordModal.value = false
  showResetPasswordModal.value = false
  openLoginModal()
}

const switchToResetPassword = (data) => {
  showForgotPasswordModal.value = false
  openResetPasswordModal(data)
}

// Watcher pour les query parameters
watch(() => route.query.modal, (modalType) => {
  // Fermer tous les modals d'abord
  showContactModal.value = false
  showLoginModal.value = false
  showSignupModal.value = false
  showForgotPasswordModal.value = false
  showResetPasswordModal.value = false
  
  // Ouvrir le modal correspondant
  if (modalType === 'contact') {
    showContactModal.value = true
  } else if (modalType === 'login') {
    showLoginModal.value = true
  } else if (modalType === 'signup') {
    showSignupModal.value = true
  } else if (modalType === 'forgot-password') {
    showForgotPasswordModal.value = true
  } else if (modalType === 'reset-password') {
    showResetPasswordModal.value = true
  }
}, { immediate: true })

const navigation = []
</script>

<template>
  <header 
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      'bg-white/90 backdrop-blur-sm shadow-md'
    ]"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo simple -->
        <div class="flex items-center">
          <router-link to="/" class="flex items-center">
            <div class="w-8 h-8 bg-gradient-to-r from-forest-600 to-savane-500 rounded-lg flex items-center justify-center">
              <span class="text-white font-bold text-sm">G</span>
            </div>
          </router-link>
        </div> 

        <!-- Navigation Desktop -->
        <nav class="hidden md:flex items-center space-x-8">
          <!-- Logo Connexion -->
          <div class="flex items-center space-x-3">
            <button
              @click="openLoginModal"
              class="w-10 h-10 bg-forest-100 hover:bg-forest-200 rounded-full flex items-center justify-center transition-all duration-300"
            >
              <svg class="w-5 h-5 text-forest-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
              </svg>
            </button>
            
            <!-- CTA Contact -->
            <Button
              @click="scrollToBooking"
              variant="primary"
              size="sm"
            >
              Réserver maintenant
            </Button>
          </div>
        </nav>

        <!-- Navigation Mobile -->
        <div class="md:hidden flex items-center space-x-3">
          <button
            @click="openLoginModal"
            class="w-8 h-8 bg-forest-100 hover:bg-forest-200 rounded-full flex items-center justify-center transition-all duration-300"
          >
            <svg class="w-5 h-5 text-forest-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
            </svg>
          </button>
          
          <button
            @click="scrollToBooking"
            class="bg-gradient-to-r from-[#0052a3] to-[#003d7a] text-white font-semibold px-4 py-2 rounded-full hover:from-[#003d7a] hover:to-[#002952] transition-all duration-300 shadow-lg hover:shadow-xl text-sm"
          >
            Réserver maintenant
          </button>
        </div>
      </div>
    </div>
    
    <!-- Contact Modal -->
    <ContactModal 
      :show="showContactModal"
      @close="closeContactModal"
    />
    
    <!-- Login Modal -->
    <LoginModal 
      :show="showLoginModal"
      @close="closeLoginModal"
      @switch-to-forgot="switchToForgotPassword"
      @switch-to-signup="switchToSignup"
    />
    
    <!-- Signup Modal -->
    <SignupModal 
      :show="showSignupModal"
      @close="closeSignupModal"
      @switch-to-login="switchToLoginFromSignup"
    />
    
    <!-- Forgot Password Modal -->
    <ForgotPasswordModal 
      :show="showForgotPasswordModal"
      @close="closeForgotPasswordModal"
      @switch-to-login="switchToLogin"
      @switch-to-reset="switchToResetPassword"
    />
    
    <!-- Reset Password Modal -->
    <ResetPasswordModal 
      :show="showResetPasswordModal"
      :email="resetPasswordData.email"
      :token="resetPasswordData.token"
      @close="closeResetPasswordModal"
      @switch-to-login="switchToLogin"
    />
  </header>
</template>