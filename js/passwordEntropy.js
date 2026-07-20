// Pure logic for the password strength / entropy analyzer.
// Extracted from tools/testeur-password.html so it can be unit tested.

// Taille du jeu de caractères utilisable selon les classes présentes.
export function getCharsetSize(password) {
  let size = 0;
  if (/[a-z]/.test(password)) size += 26;
  if (/[A-Z]/.test(password)) size += 26;
  if (/[0-9]/.test(password)) size += 10;
  if (/[^a-zA-Z0-9]/.test(password)) size += 33; // caractères spéciaux courants
  return size;
}

// Entropie de Shannon : E = N * log2(L), arrondie.
export function computeEntropy(password) {
  if (!password) return 0;
  const charsetSize = getCharsetSize(password);
  if (charsetSize === 0) return 0;
  const length = password.length;
  return Math.round(length * (Math.log(charsetSize) / Math.log(2)));
}

// Évaluation qualitative de l'entropie (couleur, label, jauge, temps de crack).
export function evaluateStrength(entropy) {
  if (entropy >= 80) {
    return {
      color: 'var(--neon-green)',
      label: 'Militaire (Trés fort)',
      percent: 100,
      time: "Plusieurs millions d'années",
    };
  }
  if (entropy >= 60) {
    return {
      color: 'var(--accent-blue)',
      label: 'Fort',
      percent: 75,
      time: 'Quelques années',
    };
  }
  if (entropy >= 36) {
    return {
      color: 'var(--accent-orange)',
      label: 'Moyen',
      percent: 50,
      time: 'Quelques jours/heures',
    };
  }
  return {
    color: 'red',
    label: 'Critique (Faible)',
    percent: 25,
    time: "Moins d'une seconde",
  };
}
