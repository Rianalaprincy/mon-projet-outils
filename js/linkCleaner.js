// Pure logic for the tracker link cleaner.
// Extracted from tools/nettoyeur-lien.html so it can be unit tested.

// Paramètres de pistage courants à supprimer.
export const TRACKERS = [
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term',
  'utm_content', 'fbclid', 'gclid', 'gclsrc', 'dclid',
  'yclid', 'twclid', 'msclkid',
];

export const EMPTY_INPUT_MESSAGE = 'Veuillez entrer une URL.';

// Nettoie une URL en retirant les paramètres de tracking.
// Utilise l'API URL native quand possible, avec un fallback RegEx sinon.
export function cleanUrl(rawInput) {
  const trimmed = (rawInput || '').trim();
  if (!trimmed) return EMPTY_INPUT_MESSAGE;

  try {
    const urlObj = new URL(trimmed);
    TRACKERS.forEach((tracker) => {
      if (urlObj.searchParams.has(tracker)) {
        urlObj.searchParams.delete(tracker);
      }
    });
    return urlObj.toString();
  } catch (error) {
    // La chaîne n'est pas une URL valide : fallback par RegEx globale.
    let cleaned = trimmed.replace(
      /([?&])(utm_[^&=]+|fbclid|gclid|gclsrc|dclid|yclid|twclid|msclkid)=[^&#]*/g,
      '$1',
    );
    cleaned = cleaned.replace(/\?&/, '?').replace(/\?$/, '').replace(/&$/, '');
    return cleaned;
  }
}
