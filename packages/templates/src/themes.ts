import { LangType } from '@cv/shared';

export interface ThemeDefinition {
  id: string;
  name: Record<LangType, string>;
  accent: string;
  accentSoft: string;
  accentStrong: string;
}

export const THEMES: ThemeDefinition[] = [
  {
    id: 'terracotta',
    name: { ru: 'Терракота', uz: 'Terrakota', en: 'Terracotta' },
    accent: '#C05638',
    accentSoft: '#F9ECE8',
    accentStrong: '#9E422A',
  },
  {
    id: 'emerald',
    name: { ru: 'Изумруд', uz: 'Zumrad', en: 'Emerald' },
    accent: '#059669',
    accentSoft: '#ECFDF5',
    accentStrong: '#047857',
  },
  {
    id: 'blue',
    name: { ru: 'Лазурь / Синий', uz: 'Lojuvard', en: 'Cobalt Blue' },
    accent: '#1D4ED8',
    accentSoft: '#EFF6FF',
    accentStrong: '#1E40AF',
  },
  {
    id: 'graphite',
    name: { ru: 'Графит', uz: 'Grafit', en: 'Graphite' },
    accent: '#374151',
    accentSoft: '#F3F4F6',
    accentStrong: '#1F2937',
  },
  {
    id: 'burgundy',
    name: { ru: 'Бордо', uz: 'Bordo', en: 'Burgundy' },
    accent: '#9F1239',
    accentSoft: '#FFF1F2',
    accentStrong: '#881337',
  },
  {
    id: 'violet',
    name: { ru: 'Индиго', uz: 'Binafsha', en: 'Indigo' },
    accent: '#6D28D9',
    accentSoft: '#F5F3FF',
    accentStrong: '#5B21B6',
  },
  {
    id: 'teal',
    name: { ru: 'Морской тил', uz: 'Moviy dengiz', en: 'Teal' },
    accent: '#0F766E',
    accentSoft: '#F0FDFA',
    accentStrong: '#115E59',
  },
  {
    id: 'mono',
    name: { ru: 'Монохром', uz: 'Monoxrom', en: 'Monochrome' },
    accent: '#1C1917',
    accentSoft: '#F5F5F4',
    accentStrong: '#0C0A09',
  },
];

export function getTheme(id: string = 'terracotta'): ThemeDefinition {
  return THEMES.find(t => t.id === id) || THEMES[0];
}

export function buildThemeVariables(themeId: string, customAccent?: string) {
  const theme = getTheme(themeId);
  const accent = customAccent || theme.accent;

  return {
    '--theme-accent': accent,
    '--theme-accent-strong': customAccent ? accent : theme.accentStrong,
    '--theme-accent-soft': customAccent ? `${accent}15` : theme.accentSoft,
    '--theme-text': '#1C1917',
    '--theme-muted': '#57534E',
    '--theme-rule': '#E7E2DA',
    '--theme-bg': '#FFFFFF',
  } as React.CSSProperties;
}
