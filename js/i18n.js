// Pure logic for the homepage internationalisation and theme handling.
// Extracted from index.html so it can be unit tested.

export const translations = {
  fr: {
    trust_banner: "🔒 Zéro serveur : Vos fichiers et données ne quittent jamais cet appareil. Tout s'exécute localement.",
    hero_title: "Boîte à Outils pour l'Internet Privé",
    hero_subtitle: "Des utilitaires statiques de grade cybersécurité, ultra-rapides et s'exécutant à 100% dans votre navigateur.",
    cat_security: "// SÉCURITÉ & CONFIDENTIALITÉ",
    cat_dev: "// DÉVELOPPEMENT & MÉDIAS",
    cat_prod: "// PRODUCTIVITÉ & DONNÉES",
    badge_avail: "Disponible",
    badge_soon: "Bientôt",
    footer_text: "Tous droits réservés. Exécuté de façon cryptographique et locale.",
    tool1_title: "Nettoyeur Excel & Data",
    tool1_desc: "Supprimez les doublons et nettoyez vos fichiers .xlsx et .csv localement.",
    tool2_title: "Assistant E-mails",
    tool2_desc: "Générez des modèles d'e-mails professionnels rapidement à l'aide de variables.",
    tool3_title: "Compresseur Photo",
    tool3_desc: "Réduisez le poids de vos images (PNG, JPG, WebP) sans perte de qualité.",
    tool4_title: "Générateur de CV Anti-ATS",
    tool4_desc: "Créez un CV optimisé pour passer les filtres des logiciels de recrutement.",
    tool5_title: "Flouteur de Documents",
    tool5_desc: "Masquez vos informations sensibles sur vos photos ou scans de documents.",
    tool6_title: "Calculateur de Budget",
    tool6_desc: "Gérez vos finances avec des tableaux dynamiques et graphiques d'exportation.",
    tool7_title: "Générateur QR Code",
    tool7_desc: "Générez instantanément vos codes QR en haute définition au fil de la saisie.",
    tool8_title: "Découpeur Vidéo Statuts",
    tool8_desc: "Découpez vos vidéos par blocs de 30 secondes pour vos statuts (WhatsApp, etc.).",
    tool9_title: "Extracteur de Texte (OCR)",
    tool9_desc: "Extrayez le texte brut contenu dans vos images et fichiers PDF.",
    tool10_title: "Générateur de Factures",
    tool10_desc: "Éditez vos factures avec calcul automatique de la TVA et exportation PDF.",
    tool11_title: "Nettoyeur de Liens Tracker",
    tool11_desc: "Supprimez instantanément les jetons de traçage (utm, fbclid) des URLs.",
    tool12_title: "Testeur de Mot de Passe",
    tool12_desc: "Analysez la robustesse de vos clés de sécurité et estimez le temps de brute-force.",
  },
  en: {
    trust_banner: "🔒 Zero server: Your files and data never leave this device. Everything runs locally.",
    hero_title: "Toolbox for the Private Internet",
    hero_subtitle: "Cybersecurity-grade static utilities, ultra-fast, running 100% inside your web browser.",
    cat_security: "// SECURITY & PRIVACY",
    cat_dev: "// DEVELOPMENT & MEDIA",
    cat_prod: "// PRODUCTIVITY & DATA",
    badge_avail: "Available",
    badge_soon: "Soon",
    footer_text: "All rights reserved. Executed cryptographically and locally.",
    tool1_title: "Excel & Data Cleaner",
    tool1_desc: "Remove duplicates and sanitize your .xlsx and .csv files locally.",
    tool2_title: "Email Assistant",
    tool2_desc: "Generate professional email templates quickly using structural variables.",
    tool3_title: "Photo Compressor",
    tool3_desc: "Reduce image file size (PNG, JPG, WebP) without losing visual quality.",
    tool4_title: "Anti-ATS Resume Builder",
    tool4_desc: "Create a tailored CV optimized to bypass automated application filters.",
    tool5_title: "Document Blur Tool",
    tool5_desc: "Redact and mask sensitive metadata or fields on documents and scans.",
    tool6_title: "Budget Calculator",
    tool6_desc: "Manage your finances with dynamic sheets and exportable dashboards.",
    tool7_title: "QR Code Generator",
    tool7_desc: "Instantly generate high-definition QR codes dynamically as you type.",
    tool8_title: "Video Splitter for Statuses",
    tool8_desc: "Slice your videos into neat 30-second clips for WhatsApp or story posts.",
    tool9_title: "Text Extractor (OCR)",
    tool9_desc: "Extract raw editable text content from images and PDF assets.",
    tool10_title: "Invoice Generator",
    tool10_desc: "Generate billing sheets with automated tax calculations and PDF export.",
    tool11_title: "Tracker Link Cleaner",
    tool11_desc: "Instantly strip analytic parameters (utm, fbclid) out of shared URLs.",
    tool12_title: "Password Strength Tester",
    tool12_desc: "Analyze your security keys and calculate computational brute-force resistance.",
  },
};

export const DEFAULT_THEME = 'dark';

// Détermine la langue : préférence sauvegardée, sinon détection navigateur.
export function detectLanguage(savedLang, browserLang) {
  if (savedLang) return savedLang;
  const lang = browserLang || '';
  return lang.startsWith('fr') ? 'fr' : 'en';
}

// Renvoie la traduction d'une clé, ou undefined si absente.
export function translate(lang, key) {
  const dict = translations[lang];
  if (!dict) return undefined;
  return dict[key];
}

// Bascule le thème.
export function nextTheme(currentTheme) {
  return currentTheme === 'dark' ? 'light' : 'dark';
}

// Icône associée à un thème.
export function themeIcon(theme) {
  return theme === 'light' ? '☀️' : '🌙';
}
