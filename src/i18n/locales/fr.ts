import { siteConfig } from '../../config.js';

// French is the default locale and the source of truth for translation keys.
// Add a key here first, then add it to en.ts (astro check fails if it's missing).
const fr = {
  'nav.home': 'Accueil',
  'nav.portfolio': 'Projets',
  'nav.services': 'Services',
  'nav.about': 'Notre histoire',
  'nav.contact': 'Contact',
  'nav.quote': 'Devis gratuit',

  'hero.title': siteConfig.hero.title.fr,
  'hero.subtitle': siteConfig.hero.subtitle.fr,
  'hero.cta': siteConfig.hero.cta.primary.fr,
  'hero.contact': siteConfig.hero.cta.secondary.fr,

  'services.title': 'Nos services',
  'services.subtitle': 'Une expertise complète pour tous vos projets de plâtrage',

  'portfolio.title': 'Nos réalisations',
  'portfolio.subtitle': 'Découvrez nos projets les plus récents',

  'about.title': 'Notre histoire',
  'about.subtitle': 'Une entreprise familiale québécoise',

  'contact.title': 'Contactez-nous',
  'contact.subtitle': 'Discutons de votre projet',
  'contact.name': 'Nom complet',
  'contact.email': 'Adresse courriel',
  'contact.phone': 'Téléphone',
  'contact.subject': 'Sujet',
  'contact.message': 'Message',
  'contact.submit': 'Envoyer le message',
  'contact.success': 'Message envoyé avec succès!',
  'contact.error': 'Erreur lors de l\'envoi. Veuillez réessayer.',

  'footer.tagline': siteConfig.tagline.fr,
  'footer.built': 'Conçu par',
  'footer.contact': 'Contact',
  'footer.services': 'Services',
  'footer.company': 'Entreprise',

  'quote.title': 'Devis gratuit',
  'quote.subtitle': 'Obtenez une estimation personnalisée pour votre projet',

  'meta.home.title': `${siteConfig.company.name.fr} - Maîtres plâtriers du Québec`,
  'meta.home.description': `Entreprise familiale québécoise spécialisée en plâtrage traditionnel et moderne. Plus de ${siteConfig.company.experience} ans d'expertise. Devis gratuit disponible.`,

  'seo.locale': 'fr_CA',
  'seo.siteName': siteConfig.company.name.fr,

  'meta.about.description': 'Découvrez l\'histoire de notre entreprise familiale québécoise. Plus de 25 ans d\'expertise en plâtrage traditionnel et moderne.',
  'meta.contact.description': 'Contactez notre équipe pour discuter de votre projet de construction. Devis gratuit et consultation sans engagement.',
  'meta.portfolio.description': 'Découvrez nos projets de plâtrage résidentiel et commercial. Plus de 500 projets de plâtrage réalisés au Québec.',
  'meta.services.description': 'Services complets de plâtrage intérieur et extérieur. Plâtre vénitien, stucco, restauration patrimoniale et plus.',

  'about.foundedIn': 'Fondée en',
  'about.yearsExp': 'Années d\'exp.',
  'about.familyPhoto': 'Photo de famille',
  'about.proudlyQuebecois': 'Fièrement québécois',
  'about.ourValues': 'Nos valeurs',
  'about.whatGuidesUsIn': 'Ce qui nous guide dans chaque projet',
  'about.ourTeam': 'Notre équipe',
  'about.theFacesBehindYour': 'Les visages derrière votre projet',
  'about.experience': 'd\'expérience',
  'about.certificationsAndWarranties': 'Certifications et garanties',
  'about.yourPeaceOfMind': 'Votre tranquillité d\'esprit est notre priorité',
  'about.fullWarrantyOnAll': 'Garantie complète sur tous nos travaux',
  'about.becomePartOfOur': 'Faites partie de notre histoire',
  'about.contactOurFamilyTeam': 'Contactez notre équipe familiale pour discuter de votre projet.',
  'about.meetUs': 'Nous rencontrer',
  'about.seeOurWork': 'Voir nos réalisations',

  'stats.generations': 'Générations',
  'stats.completedProjects': 'Projets réalisés',
  'stats.yearsExperience': 'Années d\'expérience',
  'stats.satisfiedClients': 'Clients satisfaits',
  'stats.projectsCompleted': 'Projets réalisés',
  'stats.happyClients': 'Clients satisfaits',

  'contact.contactInformation': 'Informations de contact',
  'contact.info.phone': 'Téléphone',
  'contact.info.email': 'Courriel',
  'contact.responseWithin24h': 'Réponse sous 24h',
  'contact.certifications': 'Certifications',

  'common.serviceAreas': 'Zones de service',

  'portfolio.viewDetails': 'Voir les détails',
  'portfolio.ourAchievementsInNumbers': 'Nos réalisations en chiffres',
  'portfolio.willYourProjectBe': 'Votre projet sera le prochain?',
  'portfolio.joinTheHundredsOf': 'Rejoignez les centaines de familles qui nous ont fait confiance.',
  'portfolio.startMyProject': 'Commencer mon projet',
  'portfolio.viewOurServices': 'Voir nos services',

  'services.getAQuote': 'Demander un devis',
  'services.viewProjects': 'Voir nos projets',
  'services.howWeWork': 'Comment nous procédons',
  'services.aProvenProcessTo': 'Un processus éprouvé pour garantir la réussite de votre projet',
  'services.readyToStartYour': 'Prêt à commencer votre projet?',
  'services.contactUsForA': 'Contactez-nous pour une consultation gratuite et un devis personnalisé.',
  'services.getFreeQuote': 'Obtenir un devis gratuit',

  'hero.proudlyQuebecSince': 'Fièrement québécois depuis',
  'hero.plasteringProjectPhoto': 'Projet de plâtrage',
  'hero.replaceWithActualPhoto': 'À remplacer par une vraie photo',
  'hero.inProgress': 'En cours',
  'hero.recentProject': 'Projet récent',
  'hero.venetianPlaster': 'Plâtre vénitien',

  'servicesPreview.learnMore': 'En savoir plus',
  'servicesPreview.viewAllServices': 'Voir tous nos services',

  'portfolioPreview.more': 'autres',
  'portfolioPreview.viewProject': 'Voir le projet',
  'portfolioPreview.viewAllProjects': 'Voir tous nos projets',

  'process.ourProcess': 'Notre processus',
  'process.aProvenProcessTo': 'Un processus éprouvé pour garantir la réussite de votre projet',
  'process.whyChooseOurProcess': 'Pourquoi choisir notre processus?',
  'process.completeTransparency': 'Transparence totale',
  'process.realTimeTrackingAnd': 'Suivi en temps réel et communication constante tout au long du projet.',
  'process.onTimeDelivery': 'Respect des délais',
  'process.rigorousPlanningToMeet': 'Planification rigoureuse pour respecter les échéances convenues.',
  'process.qualityGuaranteed': 'Qualité garantie',
  'process.qualityControlAtEvery': 'Contrôle qualité à chaque étape avec garantie sur tous nos travaux.',
  'process.plasteringProcess': 'Processus de plâtrage',
  'process.years': 'ans',
  'process.projects': 'projets',

  'testimonials.whatOurClientsSay': 'Ce que disent nos clients',
  'testimonials.ourClientsSatisfactionIs': 'La satisfaction de nos clients est notre plus grande fierté',
  'testimonials.project': 'Projet:',
  'testimonials.reviewCount': '{count} avis',
  'testimonials.reviewSource': 'sur {source}',

  'cta.readyToBringYour': 'Prêt à concrétiser votre projet?',
  'cta.contactUsTodayFor': 'Contactez-nous dès aujourd\'hui pour une consultation gratuite et découvrez pourquoi tant de familles québécoises nous font confiance depuis plus de 25 ans.',
  'cta.callUs': 'Appelez-nous',
  'cta.emailUs': 'Écrivez-nous',
  'cta.visitUs': 'Visitez-nous',
  'cta.relationshipsQuote': 'Nous ne construisons pas seulement des bâtiments, nous bâtissons des relations durables avec nos clients.',
  'cta.familyBusinessSince': 'Entreprise familiale québécoise depuis {founded}',

  'footer.aQuebecFamilyBusiness': 'Une entreprise familiale québécoise fière de servir la communauté depuis {founded}. Nous construisons plus que des bâtiments, nous bâtissons des relations durables.',
  'footer.businessHours': 'Heures d\'ouverture',
  'footer.allRightsReserved': 'Tous droits réservés.',
} satisfies Record<string, string>;

export default fr;
