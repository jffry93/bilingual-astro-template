import { siteConfig } from '../../config.js';
import type fr from './fr';

// Every key in fr.ts must exist here; astro check fails otherwise.
const en: Record<keyof typeof fr, string> = {
  'nav.home': 'Home',
  'nav.portfolio': 'Portfolio',
  'nav.services': 'Services',
  'nav.about': 'Our Story',
  'nav.contact': 'Contact',
  'nav.quote': 'Free Quote',

  'hero.title': siteConfig.hero.title.en,
  'hero.subtitle': siteConfig.hero.subtitle.en,
  'hero.cta': siteConfig.hero.cta.primary.en,
  'hero.contact': siteConfig.hero.cta.secondary.en,

  'services.title': 'Our Services',
  'services.subtitle': 'Complete expertise for all your plastering projects',

  'portfolio.title': 'Our Work',
  'portfolio.subtitle': 'Discover our latest projects',

  'about.title': 'Our Story',
  'about.subtitle': 'A Quebec family business',

  'contact.title': 'Contact Us',
  'contact.subtitle': 'Let\'s discuss your project',
  'contact.name': 'Full Name',
  'contact.email': 'Email Address',
  'contact.phone': 'Phone',
  'contact.subject': 'Subject',
  'contact.message': 'Message',
  'contact.submit': 'Send Message',
  'contact.success': 'Message sent successfully!',
  'contact.error': 'Error sending message. Please try again.',

  'footer.tagline': siteConfig.tagline.en,
  'footer.built': 'Built by',
  'footer.contact': 'Contact',
  'footer.services': 'Services',
  'footer.company': 'Company',

  'quote.title': 'Free Quote',
  'quote.subtitle': 'Get a personalized estimate for your project',

  'meta.home.title': `${siteConfig.company.name.en} - Quebec Master Plasterers`,
  'meta.home.description': `Quebec family business specializing in traditional and modern plastering. Over ${siteConfig.company.experience} years of expertise. Free quotes available.`,

  'seo.locale': 'en_CA',
  'seo.siteName': siteConfig.company.name.en,

  'meta.about.description': 'Discover the story of our Quebec family business. Over 25 years of traditional and modern plastering expertise.',
  'meta.contact.description': 'Contact our team to discuss your construction project. Free quotes and no-obligation consultation.',
  'meta.portfolio.description': 'Discover our residential and commercial plastering projects. Over 500 completed plastering projects in Quebec.',
  'meta.services.description': 'Complete interior and exterior plastering services. Venetian plaster, stucco, heritage restoration and more.',

  'about.foundedIn': 'Founded in',
  'about.yearsExp': 'Years exp.',
  'about.familyPhoto': 'Family Photo',
  'about.proudlyQuebecois': 'Proudly Quebecois',
  'about.ourValues': 'Our Values',
  'about.whatGuidesUsIn': 'What guides us in every project',
  'about.ourTeam': 'Our Team',
  'about.theFacesBehindYour': 'The faces behind your project',
  'about.experience': 'experience',
  'about.certificationsAndWarranties': 'Certifications and warranties',
  'about.yourPeaceOfMind': 'Your peace of mind is our priority',
  'about.fullWarrantyOnAll': 'Full warranty on all our work',
  'about.becomePartOfOur': 'Become part of our story',
  'about.contactOurFamilyTeam': 'Contact our family team to discuss your project.',
  'about.meetUs': 'Meet us',
  'about.seeOurWork': 'See our work',

  'stats.generations': 'Generations',
  'stats.completedProjects': 'Completed Projects',
  'stats.yearsExperience': 'Years Experience',
  'stats.satisfiedClients': 'Satisfied Clients',
  'stats.projectsCompleted': 'Projects Completed',
  'stats.happyClients': 'Happy Clients',

  'contact.contactInformation': 'Contact Information',
  'contact.info.phone': 'Phone',
  'contact.info.email': 'Email',
  'contact.responseWithin24h': 'Response within 24h',
  'contact.certifications': 'Certifications',

  'common.serviceAreas': 'Service Areas',

  'portfolio.viewDetails': 'View details',
  'portfolio.ourAchievementsInNumbers': 'Our achievements in numbers',
  'portfolio.willYourProjectBe': 'Will your project be next?',
  'portfolio.joinTheHundredsOf': 'Join the hundreds of families who have trusted us.',
  'portfolio.startMyProject': 'Start my project',
  'portfolio.viewOurServices': 'View our services',

  'services.getAQuote': 'Get a quote',
  'services.viewProjects': 'View projects',
  'services.howWeWork': 'How we work',
  'services.aProvenProcessTo': 'A proven process to ensure your project success',
  'services.readyToStartYour': 'Ready to start your project?',
  'services.contactUsForA': 'Contact us for a free consultation and personalized quote.',
  'services.getFreeQuote': 'Get free quote',

  'hero.proudlyQuebecSince': 'Proudly Quebec since',
  'hero.plasteringProjectPhoto': 'Plastering Project Photo',
  'hero.replaceWithActualPhoto': 'Replace with actual photo',
  'hero.inProgress': 'In Progress',
  'hero.recentProject': 'Recent Project',
  'hero.venetianPlaster': 'Venetian Plaster',

  'servicesPreview.learnMore': 'Learn more',
  'servicesPreview.viewAllServices': 'View All Services',

  'portfolioPreview.more': 'more',
  'portfolioPreview.viewProject': 'View project',
  'portfolioPreview.viewAllProjects': 'View All Projects',

  'process.ourProcess': 'Our Process',
  'process.aProvenProcessTo': 'A proven process to ensure your project\'s success',
  'process.whyChooseOurProcess': 'Why choose our process?',
  'process.completeTransparency': 'Complete transparency',
  'process.realTimeTrackingAnd': 'Real-time tracking and constant communication throughout the project.',
  'process.onTimeDelivery': 'On-time delivery',
  'process.rigorousPlanningToMeet': 'Rigorous planning to meet agreed deadlines.',
  'process.qualityGuaranteed': 'Quality guaranteed',
  'process.qualityControlAtEvery': 'Quality control at every step with warranty on all our work.',
  'process.plasteringProcess': 'Plastering Process',
  'process.years': 'years',
  'process.projects': 'projects',

  'testimonials.whatOurClientsSay': 'What our clients say',
  'testimonials.ourClientsSatisfactionIs': 'Our clients\' satisfaction is our greatest pride',
  'testimonials.project': 'Project:',
  'testimonials.reviewCount': '{count} reviews',
  'testimonials.reviewSource': 'on {source}',

  'cta.readyToBringYour': 'Ready to bring your project to life?',
  'cta.contactUsTodayFor': 'Contact us today for a free consultation and discover why so many Quebec families have trusted us for over 25 years.',
  'cta.callUs': 'Call Us',
  'cta.emailUs': 'Email Us',
  'cta.visitUs': 'Visit Us',
  'cta.relationshipsQuote': 'We don\'t just build structures, we build lasting relationships with our clients.',
  'cta.familyBusinessSince': 'Quebec family business since {founded}',

  'footer.aQuebecFamilyBusiness': 'A Quebec family business proudly serving the community since {founded}. We build more than buildings, we build lasting relationships.',
  'footer.businessHours': 'Business Hours',
  'footer.allRightsReserved': 'All rights reserved.',
};

export default en;
