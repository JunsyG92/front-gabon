<template>
  <div class="min-h-screen py-12 bg-white">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="bg-white shadow-lg rounded-lg overflow-hidden">
        <div class="px-6 py-8">
          <div class="text-center mb-8">
            <h1 class="text-3xl font-bold text-gray-900 mb-4">Conditions d'utilisation</h1>
            <p class="text-gray-600">Dernière mise à jour : {{ new Date().toLocaleDateString('fr-FR') }}</p>
          </div>

          <div class="prose prose-lg max-w-none">
            <section class="mb-8">
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">1. Acceptation des conditions</h2>
              <p class="text-gray-700 leading-relaxed mb-4">
                En accédant et en utilisant notre service, vous acceptez d'être lié par ces conditions d'utilisation. Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser notre service.
              </p>
            </section>

            <section class="mb-8">
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">2. Description du service</h2>
              <p class="text-gray-700 leading-relaxed mb-4">
                Notre plateforme permet aux utilisateurs de réserver des services auprès de professionnels qualifiés. Nous agissons en tant qu'intermédiaire entre les clients et les prestataires de services.
              </p>
            </section>

            <section class="mb-8">
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">3. Inscription et compte utilisateur</h2>
              <p class="text-gray-700 leading-relaxed mb-4">Pour utiliser notre service, vous devez :</p>
              <ul class="list-disc list-inside text-gray-700 space-y-2 mb-4">
                <li>Être âgé d'au moins 18 ans</li>
                <li>Fournir des informations exactes et complètes</li>
                <li>Maintenir la confidentialité de vos identifiants</li>
                <li>Nous informer immédiatement de toute utilisation non autorisée</li>
                <li>Être responsable de toutes les activités sur votre compte</li>
              </ul>
            </section>

            <section class="mb-8">
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">4. Utilisation du service</h2>
              <p class="text-gray-700 leading-relaxed mb-4">Vous vous engagez à :</p>
              <ul class="list-disc list-inside text-gray-700 space-y-2 mb-4">
                <li>Utiliser le service conformément à la loi</li>
                <li>Ne pas perturber le fonctionnement du service</li>
                <li>Ne pas tenter d'accéder aux comptes d'autres utilisateurs</li>
                <li>Ne pas publier de contenu offensant ou illégal</li>
                <li>Respecter les droits de propriété intellectuelle</li>
              </ul>
            </section>

            <section class="mb-8">
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">5. Réservations et paiements</h2>
              <div class="space-y-4">
                <div>
                  <h3 class="text-lg font-semibold text-gray-900 mb-2">5.1 Réservations</h3>
                  <p class="text-gray-700 leading-relaxed">
                    Les réservations sont confirmées sous réserve de disponibilité. Nous nous réservons le droit d'annuler une réservation en cas de circonstances exceptionnelles.
                  </p>
                </div>
                <div>
                  <h3 class="text-lg font-semibold text-gray-900 mb-2">5.2 Paiements</h3>
                  <p class="text-gray-700 leading-relaxed">
                    Les paiements sont traités de manière sécurisée. Les prix affichés incluent toutes les taxes applicables. Les frais de service peuvent s'appliquer.
                  </p>
                </div>
                <div>
                  <h3 class="text-lg font-semibold text-gray-900 mb-2">5.3 Annulations</h3>
                  <p class="text-gray-700 leading-relaxed">
                    Les annulations doivent être effectuées au moins 24 heures avant le rendez-vous. Des frais d'annulation peuvent s'appliquer selon les conditions du prestataire.
                  </p>
                </div>
              </div>
            </section>

            <section class="mb-8">
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">6. Responsabilités</h2>
              <div class="space-y-4">
                <div>
                  <h3 class="text-lg font-semibold text-gray-900 mb-2">6.1 Notre responsabilité</h3>
                  <p class="text-gray-700 leading-relaxed">
                    Nous nous efforçons de maintenir un service de qualité, mais ne garantissons pas l'absence d'interruptions ou d'erreurs. Notre responsabilité est limitée dans les conditions prévues par la loi.
                  </p>
                </div>
                <div>
                  <h3 class="text-lg font-semibold text-gray-900 mb-2">6.2 Votre responsabilité</h3>
                  <p class="text-gray-700 leading-relaxed">
                    Vous êtes responsable de l'utilisation que vous faites du service et des conséquences de vos actions sur la plateforme.
                  </p>
                </div>
              </div>
            </section>

            <section class="mb-8">
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">7. Propriété intellectuelle</h2>
              <p class="text-gray-700 leading-relaxed mb-4">
                Tous les contenus, marques, logos et éléments du service sont protégés par les droits de propriété intellectuelle. Toute reproduction non autorisée est interdite.
              </p>
            </section>

            <section class="mb-8">
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">8. Protection des données</h2>
              <p class="text-gray-700 leading-relaxed mb-4">
                Le traitement de vos données personnelles est régi par notre 
                <router-link to="/privacy-policy" class="text-primary-600 hover:text-primary-500 font-medium">
                  politique de confidentialité
                </router-link>, 
                qui fait partie intégrante de ces conditions d'utilisation.
              </p>
            </section>

            <section class="mb-8">
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">9. Suspension et résiliation</h2>
              <p class="text-gray-700 leading-relaxed mb-4">
                Nous nous réservons le droit de suspendre ou de résilier votre compte en cas de violation de ces conditions d'utilisation, avec ou sans préavis.
              </p>
            </section>

            <section class="mb-8">
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">10. Modifications des conditions</h2>
              <p class="text-gray-700 leading-relaxed mb-4">
                Nous pouvons modifier ces conditions d'utilisation à tout moment. Les modifications seront publiées sur cette page et prendront effet immédiatement.
              </p>
            </section>

            <section class="mb-8">
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">11. Droit applicable et juridiction</h2>
              <p class="text-gray-700 leading-relaxed mb-4">
                Ces conditions d'utilisation sont régies par le droit français. Tout litige sera soumis à la juridiction des tribunaux compétents de Paris.
              </p>
            </section>

            <section>
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">12. Contact</h2>
              <p class="text-gray-700 leading-relaxed mb-4">
                Pour toute question concernant ces conditions d'utilisation, contactez-nous :
              </p>
              <div class="bg-gray-50 p-4 rounded-lg">
                <p class="text-gray-700"><strong>Email :</strong> legal@example.com</p>
                <p class="text-gray-700"><strong>Adresse :</strong> 123 Rue de la Paix, 75001 Paris, France</p>
                <p class="text-gray-700"><strong>Téléphone :</strong> +33 1 23 45 67 89</p>
              </div>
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