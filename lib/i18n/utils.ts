export interface CountForms {
  one: string;
  few: string;
  many: string;
  other: string;
}

function selectForm(count: number, forms: CountForms): string {
  const absolute = Math.abs(count);
  const mod10 = absolute % 10;
  const mod100 = absolute % 100;

  if (mod10 === 1 && mod100 !== 11) {
    return forms.one ?? forms.other;
  }

  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) {
    return forms.few ?? forms.other;
  }

  if (mod10 === 0 || mod10 >= 5 || (mod100 >= 11 && mod100 <= 14)) {
    return forms.many ?? forms.other;
  }

  return forms.other;
}

export function formatCount(count: number, forms: CountForms): string {
  const template = selectForm(count, forms);
  return template.replace("{count}", count.toString());
}

export function applyTemplate(template: string, values: Record<string, string>): string {
  return Object.entries(values).reduce(
    (result, [key, value]) => result.replaceAll(`{${key}}`, value),
    template,
  );
}

