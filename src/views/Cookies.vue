<script setup>
import { ref } from 'vue'

const cookiePreferences = ref({
  necessary: true, // Always true, cannot be disabled
  analytics: false,
  marketing: false,
  functional: false
})

const savePreferences = () => {
  // Save preferences to localStorage or send to server
  localStorage.setItem('cookiePreferences', JSON.stringify(cookiePreferences.value))
  alert('Vos préférences ont été sauvegardées !')
}

const acceptAll = () => {
  cookiePreferences.value = {
    necessary: true,
    analytics: true,
    marketing: true,
    functional: true
  }
  savePreferences()
}

const rejectAll = () => {
  cookiePreferences.value = {
    necessary: true,
    analytics: false,
    marketing: false,
    functional: false
  }
  savePreferences()
}
</script>

<template>
  <div class="min-h-screen py-12 bg-white">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="bg-white shadow-lg rounded-lg overflow-hidden">
        <div class="px-6 py-8">
          <div class="text-center mb-8">
            <h1 class="text-3xl font-bold text-gray-900 mb-4">Politique de cookies</h1>
            <p class="text-gray-600">Dernière mise à jour : {{ new Date().toLocaleDateString('fr-FR') }}</p>
          </div>

          <div class="prose prose-lg max-w-none mb-8">
            <section class="mb-8">
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">Qu'est-ce qu'un cookie ?</h2>
              <p class="text-gray-700 leading-relaxed mb-4">
                Un cookie est un petit fichier texte stocké sur votre appareil lorsque vous visitez un site web. Les cookies nous aident à améliorer votre expérience utilisateur et à analyser l'utilisation de notre site.
              </p>
            </section>

            <section class="mb-8">
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">Types de cookies utilisés</h2>
              
              <div class="space-y-6">
                <div class="border border-gray-200 rounded-lg p-6">
                  <div class="flex items-center justify-between mb-4">
                    <div>
                      <h3 class="text-lg font-semibold text-gray-900">Cookies nécessaires</h3>
                      <p class="text-sm text-gray-600">Indispensables au fonctionnement du site</p>
                    </div>
                    <div class="flex items-center">
                      <input
                        type="checkbox"
                        v-model="cookiePreferences.necessary"
                        disabled
                        class="h-4 w-4 text-primary-600 border-gray-300 rounded opacity-50"
                      />
                      <span class="ml-2 text-sm text-gray-500">Toujours actif</span>
                    </div>
                  </div>
                  <p class="text-gray-700 text-sm">
                    Ces cookies sont essentiels pour vous permettre de naviguer sur le site et d'utiliser ses fonctionnalités, comme l'accès aux zones sécurisées. Sans ces cookies, les services que vous demandez ne peuvent pas être fournis.
                  </p>
                </div>

                <div class="border border-gray-200 rounded-lg p-6">
                  <div class="flex items-center justify-between mb-4">
                    <div>
                      <h3 class="text-lg font-semibold text-gray-900">Cookies d'analyse</h3>
                      <p class="text-sm text-gray-600">Nous aident à comprendre comment vous utilisez le site</p>
                    </div>
                    <div class="flex items-center">
                      <input
                        type="checkbox"
                        v-model="cookiePreferences.analytics"
                        class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                    </div>
                  </div>
                  <p class="text-gray-700 text-sm">
                    Ces cookies collectent des informations sur la façon dont vous utilisez notre site web, comme les pages que vous visitez le plus souvent. Ces données nous aident à améliorer le fonctionnement de notre site.
                  </p>
                </div>

                <div class="border border-gray-200 rounded-lg p-6">
                  <div class="flex items-center justify-between mb-4">
                    <div>
                      <h3 class="text-lg font-semibold text-gray-900">Cookies marketing</h3>
                      <p class="text-sm text-gray-600">Utilisés pour personnaliser la publicité</p>
                    </div>
                    <div class="flex items-center">
                      <input
                        type="checkbox"
                        v-model="cookiePreferences.marketing"
                        class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                    </div>
                  </div>
                  <p class="text-gray-700 text-sm">
                    Ces cookies sont utilisés pour afficher des publicités qui sont pertinentes pour vous et vos intérêts. Ils peuvent également être utilisés pour limiter le nombre de fois que vous voyez une publicité.
                  </p>
                </div>

                <div class="border border-gray-200 rounded-lg p-6">
                  <div class="flex items-center justify-between mb-4">
                    <div>
                      <h3 class="text-lg font-semibold text-gray-900">Cookies fonctionnels</h3>
                      <p class="text-sm text-gray-600">Améliorent les fonctionnalités du site</p>
                    </div>
                    <div class="flex items-center">
                      <input
                        type="checkbox"
                        v-model="cookiePreferences.functional"
                        class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                    </div>
                  </div>
                  <p class="text-gray-700 text-sm">
                    Ces cookies permettent au site web de se souvenir des choix que vous faites et de fournir des fonctionnalités améliorées et plus personnelles.
                  </p>
                </div>
              </div>
            </section>

            <section class="mb-8">
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">Gestion des cookies</h2>
              <p class="text-gray-700 leading-relaxed mb-4">
                Vous pouvez gérer vos préférences de cookies ci-dessus ou dans les paramètres de votre navigateur. Notez que la désactivation de certains cookies peut affecter le fonctionnement du site.
              </p>
              
              <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 class="font-semibold text-blue-900 mb-2">Instructions par navigateur :</h3>
                <ul class="text-sm text-blue-800 space-y-1">
                  <li><strong>Chrome :</strong> Paramètres > Confidentialité et sécurité > Cookies</li>
                  <li><strong>Firefox :</strong> Paramètres > Vie privée et sécurité > Cookies</li>
                  <li><strong>Safari :</strong> Préférences > Confidentialité > Cookies</li>
                  <li><strong>Edge :</strong> Paramètres > Cookies et autorisations de site</li>
                </ul>
              </div>
            </section>

            <section class="mb-8">
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">Durée de conservation</h2>
              <p class="text-gray-700 leading-relaxed mb-4">
                La durée de conservation des cookies varie selon leur type :
              </p>
              <ul class="list-disc list-inside text-gray-700 space-y-2">
                <li><strong>Cookies de session :</strong> supprimés à la fermeture du navigateur</li>
                <li><strong>Cookies persistants :</strong> conservés jusqu'à leur date d'expiration (maximum 13 mois)</li>
              </ul>
            </section>

            <section>
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">Contact</h2>
              <p class="text-gray-700 leading-relaxed mb-4">
                Pour toute question concernant notre utilisation des cookies, contactez-nous à :
                <a href="mailto:privacy@example.com" class="text-primary-600 hover:text-primary-500 font-medium">
                  privacy@example.com
                </a>
              </p>
            </section>
          </div>

          <!-- Cookie Preferences Actions -->
          <div class="border-t border-gray-200 pt-8">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Gérer vos préférences</h3>
            <div class="flex flex-col sm:flex-row gap-4">
              <button
                @click="acceptAll"
                class="flex-1 bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                Accepter tous les cookies
              </button>
              <button
                @click="rejectAll"
                class="flex-1 bg-gray-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
              >
                Refuser les cookies optionnels
              </button>
              <button
                @click="savePreferences"
                class="flex-1 border border-primary-600 text-primary-600 px-6 py-3 rounded-lg font-medium hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                Sauvegarder mes choix
              </button>
            </div>
          </div>

          <div class="mt-8 pt-8 border-t border-gray-200 text-center">
            <router-link 
              to="/" 
              class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-primary-600 bg-primary-100 hover:bg-primary-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              ← Retour à l'accueil
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>