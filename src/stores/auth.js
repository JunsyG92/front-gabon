import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', () => {
  // ===== CONSTANTS (REF) =====
  const user = ref(null)
  const isLoading = ref(false)
  const error = ref(null)
  const token = ref(localStorage.getItem('auth_token') || null)

  // ===== GETTERS (CONSOMMATEURS DES REF) =====
  const isAuthenticated = computed(() => !!user.value && !!token.value)
  const hasError = computed(() => !!error.value)

  // ===== MUTATEURS (MODIFICATEURS DES REF) =====
  const setUser = (userData) => {
    user.value = userData
  }

  const setToken = (tokenValue) => {
    token.value = tokenValue
    if (tokenValue) {
      localStorage.setItem('auth_token', tokenValue)
    } else {
      localStorage.removeItem('auth_token')
    }
  }

  const setLoading = (loadingState) => {
    isLoading.value = loadingState
  }

  const setError = (errorMessage) => {
    error.value = errorMessage
  }

  const clearError = () => {
    error.value = null
  }

  const clearAuth = () => {
    user.value = null
    token.value = null
    localStorage.removeItem('auth_token')
  }

  // ===== ACTIONS (MÉTHODES APPELÉES DANS LES VUE) =====
  const login = (credentials) => {
    setLoading(true)
    clearError()
    
    return new Promise(resolve => setTimeout(resolve, 1000))
      .then(() => {
        // Mock de réponse API
        const mockUser = {
          id: 1,
          name: `${credentials.firstName || 'Jean'} ${credentials.lastName || 'Dupont'}`,
          email: credentials.email,
          avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'
        }
        const mockToken = 'mock_jwt_token_' + Date.now()
        
        setUser(mockUser)
        setToken(mockToken)
        
        return { success: true, user: mockUser }
      })
      .catch(err => {
        const errorMessage = err.message || 'Erreur de connexion'
        setError(errorMessage)
        return { success: false, error: errorMessage }
      })
      .finally(() => {
        setLoading(false)
      })
  }

  const register = (userData) => {
    setLoading(true)
    clearError()
    
    return new Promise(resolve => setTimeout(resolve, 1000))
      .then(() => {
        // Mock de réponse API
        const mockUser = {
          id: Date.now(),
          name: `${userData.firstName} ${userData.lastName}`,
          email: userData.email,
          avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'
        }
        const mockToken = 'mock_jwt_token_' + Date.now()
        
        setUser(mockUser)
        setToken(mockToken)
        
        return { success: true, user: mockUser }
      })
      .catch(err => {
        const errorMessage = err.message || 'Erreur d\'inscription'
        setError(errorMessage)
        return { success: false, error: errorMessage }
      })
      .finally(() => {
        setLoading(false)
      })
  }

  const logout = () => {
    setLoading(true)
    
    return new Promise(resolve => setTimeout(resolve, 500))
      .then(() => {
        clearAuth()
        return { success: true }
      })
      .catch(err => {
        const errorMessage = err.message || 'Erreur de déconnexion'
        setError(errorMessage)
        return { success: false, error: errorMessage }
      })
      .finally(() => {
        setLoading(false)
      })
  }

  const updateProfile = (profileData) => {
    setLoading(true)
    clearError()
    
    return new Promise(resolve => setTimeout(resolve, 1000))
      .then(() => {
        const updatedUser = { ...user.value, ...profileData }
        setUser(updatedUser)
        
        return { success: true, user: updatedUser }
      })
      .catch(err => {
        const errorMessage = err.message || 'Erreur de mise à jour du profil'
        setError(errorMessage)
        return { success: false, error: errorMessage }
      })
      .finally(() => {
        setLoading(false)
      })
  }

  const resetPassword = (email) => {
    setLoading(true)
    clearError()
    
    return new Promise(resolve => setTimeout(resolve, 1000))
      .then(() => {
        return { success: true, message: 'Email de réinitialisation envoyé' }
      })
      .catch(err => {
        const errorMessage = err.message || 'Erreur lors de la réinitialisation'
        setError(errorMessage)
        return { success: false, error: errorMessage }
      })
      .finally(() => {
        setLoading(false)
      })
  }

  const changePassword = (passwordData) => {
    setLoading(true)
    clearError()
    
    return new Promise(resolve => setTimeout(resolve, 1000))
      .then(() => {
        return { success: true, message: 'Mot de passe modifié avec succès' }
      })
      .catch(err => {
        const errorMessage = err.message || 'Erreur lors du changement de mot de passe'
        setError(errorMessage)
        return { success: false, error: errorMessage }
      })
      .finally(() => {
        setLoading(false)
      })
  }

  // Initialisation du store (vérifier si l'utilisateur est déjà connecté)
  const initializeAuth = () => {
    if (token.value) {
      setLoading(true)
      return new Promise(resolve => setTimeout(resolve, 500))
        .then(() => {
          // Mock de récupération des données utilisateur
          const mockUser = {
            id: 1,
            name: 'Jean Dupont',
            email: 'jean@example.com',
            avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'
          }
          
          setUser(mockUser)
        })
        .catch(err => {
          // Token invalide, nettoyer l'auth
          clearAuth()
        })
        .finally(() => {
          setLoading(false)
        })
    } else {
      return Promise.resolve()
    }
  }

  return {
    // Constants (ref)
    user,
    isLoading,
    error,
    token,
    
    // Getters
    isAuthenticated,
    user,
    hasError,
    
    // Mutateurs
    setUser,
    setToken,
    setLoading,
    setError,
    clearError,
    clearAuth,
    
    // Actions
    login,
    register,
    logout,
    updateProfile,
    resetPassword,
    changePassword,
    initializeAuth
  }
})
