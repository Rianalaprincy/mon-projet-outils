// Pure logic for the dynamic email assistant.
// Extracted from tools/assistant-email.html so it can be unit tested.

export const TEMPLATES = {
  demande: "Bonjour {dest},\n\nJe me permets de vous contacter afin d'obtenir des informations complémentaires concernant vos services.\n\nRestant à votre entière disposition.\n\nCordialement,\n{me}",
  relance: "Bonjour {dest},\n\nSauf erreur de notre part, le paiement de votre facture est en retard. Merci de régulariser la situation dans les plus brefs délais.\n\nCordialement,\n{me}",
};

// Génère le texte de l'e-mail à partir d'un modèle et des variables.
export function generateEmail(type, dest, me) {
  const template = TEMPLATES[type];
  if (template === undefined) return '';
  return template
    .replace(/{dest}/g, dest ?? '')
    .replace(/{me}/g, me ?? '');
}
