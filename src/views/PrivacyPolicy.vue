<template>
  <div class="min-h-screen py-12 bg-white">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="bg-white shadow-lg rounded-lg overflow-hidden">
        <div class="px-6 py-8">
          <div class="text-center mb-8">
            <h1 class="text-3xl font-bold text-gray-900 mb-4">Politique de confidentialité</h1>
            <p class="text-gray-600">Dernière mise à jour : {{ new Date().toLocaleDateString('fr-FR') }}</p>
          </div>

          <div class="prose prose-lg max-w-none">
            <section class="mb-8">
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">1. Introduction</h2>
              <p class="text-gray-700 leading-relaxed mb-4">
                Nous accordons une grande importance à la protection de vos données personnelles. Cette politique de confidentialité explique comment nous collectons, utilisons, stockons et protégeons vos informations personnelles lorsque vous utilisez notre service.
              </p>
            </section>

            <section class="mb-8">
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">2. Données collectées</h2>
              <p class="text-gray-700 leading-relaxed mb-4">Nous collectons les types de données suivants :</p>
              <ul class="list-disc list-inside text-gray-700 space-y-2 mb-4">
                <li><strong>Informations d'identification :</strong> nom, prénom, adresse email</li>
                <li><strong>Informations de contact :</strong> numéro de téléphone, adresse postale</li>
                <li><strong>Données de navigation :</strong> adresse IP, cookies, données de session</li>
                <li><strong>Informations de réservation :</strong> services réservés, dates, préférences</li>
              </ul>
            </section>

            <section class="mb-8">
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">3. Utilisation des données</h2>
              <p class="text-gray-700 leading-relaxed mb-4">Vos données personnelles sont utilisées pour :</p>
              <ul class="list-disc list-inside text-gray-700 space-y-2 mb-4">
                <li>Gérer votre compte et vos réservations</li>
                <li>Vous contacter concernant nos services</li>
                <li>Améliorer notre plateforme et nos services</li>
                <li>Respecter nos obligations légales</li>
                <li>Vous envoyer des communications marketing (avec votre consentement)</li>
              </ul>
            </section>

            <section class="mb-8">
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">4. Partage des données</h2>
              <p class="text-gray-700 leading-relaxed mb-4">
                Nous ne vendons, ne louons ni ne partageons vos données personnelles avec des tiers, sauf dans les cas suivants :
              </p>
              <ul class="list-disc list-inside text-gray-700 space-y-2 mb-4">
                <li>Avec votre consentement explicite</li>
                <li>Pour respecter une obligation légale</li>
                <li>Avec nos prestataires de services (sous contrat de confidentialité)</li>
                <li>En cas de fusion, acquisition ou vente d'actifs</li>
              </ul>
            </section>

            <section class="mb-8">
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">5. Sécurité des données</h2>
              <p class="text-gray-700 leading-relaxed mb-4">
                Nous mettons en œuvre des mesures de sécurité techniques et organisationnelles appropriées pour protéger vos données personnelles contre :
              </p>
              <ul class="list-disc list-inside text-gray-700 space-y-2 mb-4">
                <li>L'accès non autorisé</li>
                <li>La divulgation accidentelle</li>
                <li>La modification ou la destruction</li>
                <li>La perte de données</li>
              </ul>
            </section>

            <section class="mb-8">
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">6. Vos droits</h2>
              <p class="text-gray-700 leading-relaxed mb-4">
                Conformément au RGPD, vous disposez des droits suivants :
              </p>
              <ul class="list-disc list-inside text-gray-700 space-y-2 mb-4">
                <li><strong>Droit d'accès :</strong> obtenir une copie de vos données personnelles</li>
                <li><strong>Droit de rectification :</strong> corriger des données inexactes</li>
                <li><strong>Droit à l'effacement :</strong> demander la suppression de vos données</li>
                <li><strong>Droit à la portabilité :</strong> récupérer vos données dans un format structuré</li>
                <li><strong>Droit d'opposition :</strong> vous opposer au traitement de vos données</li>
                <li><strong>Droit de limitation :</strong> limiter le traitement de vos données</li>
              </ul>
            </section>

            <section class="mb-8">
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">7. Cookies</h2>
              <p class="text-gray-700 leading-relaxed mb-4">
                Notre site utilise des cookies pour améliorer votre expérience utilisateur. Vous pouvez gérer vos préférences de cookies dans les paramètres de votre navigateur ou via notre 
                <router-link to="/cookies" class="text-primary-600 hover:text-primary-500 font-medium">
                  politique de cookies
                </router-link>.
              </p>
            </section>

            <section class="mb-8">
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">8. Conservation des données</h2>
              <p class="text-gray-700 leading-relaxed mb-4">
                Nous conservons vos données personnelles uniquement pendant la durée nécessaire aux finalités pour lesquelles elles ont été collectées, ou selon les exigences légales applicables.
              </p>
            </section>

            <section class="mb-8">
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">9. Contact</h2>
              <p class="text-gray-700 leading-relaxed mb-4">
                Pour toute question concernant cette politique de confidentialité ou pour exercer vos droits, contactez-nous :
              </p>
              <div class="bg-gray-50 p-4 rounded-lg">
                <p class="text-gray-700"><strong>Email :</strong> privacy@example.com</p>
                <p class="text-gray-700"><strong>Adresse :</strong> 123 Rue de la Paix, 75001 Paris, France</p>
                <p class="text-gray-700"><strong>Téléphone :</strong> +33 1 23 45 67 89</p>
              </div>
            </section>

            <section>
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">10. Modifications</h2>
              <p class="text-gray-700 leading-relaxed">
                Nous nous réservons le droit de modifier cette politique de confidentialité à tout moment. Les modifications seront publiées sur cette page avec une nouvelle date de mise à jour.
              </p>
            </section>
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