import { describe, it, expect } from 'vitest';
import { generateEmail, TEMPLATES } from '../js/emailAssistant.js';

describe('generateEmail', () => {
  it('fills the "demande" template with recipient and sender', () => {
    const out = generateEmail('demande', 'Monsieur Dupont', 'Rianala Princy');
    expect(out).toContain('Bonjour Monsieur Dupont,');
    expect(out).toContain('Cordialement,\nRianala Princy');
    expect(out).not.toContain('{dest}');
    expect(out).not.toContain('{me}');
  });

  it('fills the "relance" template', () => {
    const out = generateEmail('relance', 'Client', 'Moi');
    expect(out).toContain('Bonjour Client,');
    expect(out).toContain('facture est en retard');
    expect(out.endsWith('Moi')).toBe(true);
  });

  it('replaces every occurrence of a placeholder', () => {
    const original = TEMPLATES.demande;
    TEMPLATES.custom_multi = '{dest} {dest} - {me} {me}';
    try {
      expect(generateEmail('custom_multi', 'A', 'B')).toBe('A A - B B');
    } finally {
      delete TEMPLATES.custom_multi;
      TEMPLATES.demande = original;
    }
  });

  it('returns an empty string for an unknown template', () => {
    expect(generateEmail('inconnu', 'X', 'Y')).toBe('');
  });

  it('treats missing variables as empty strings', () => {
    const out = generateEmail('demande', undefined, undefined);
    expect(out).toContain('Bonjour ,');
    expect(out).not.toContain('undefined');
  });
});
