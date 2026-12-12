export type ButtonVariant = 'primary' | 'light' | 'outlineLight' | 'outlineDark';

export function buttonClass(variant: ButtonVariant = 'primary', extra = ''): string {
  const base: Record<ButtonVariant, string> = {
    primary: 'btn-primary',
    light: 'btn-light',
    outlineLight: 'btn-horizon border-white/45 text-white hover:text-white',
    outlineDark: 'btn-horizon border-navy/25 text-navy hover:text-white',
  };
  return `${base[variant]} ${extra}`.trim();
}
