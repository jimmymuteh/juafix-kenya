export function normalizeKenyanPhone(input: string): string | null {
  const digits = input.replace(/\D/g, "");
  let national = digits;
  if (national.startsWith("254")) national = national.slice(3);
  if (national.startsWith("0")) national = national.slice(1);
  if (!/^[17]\d{8}$/.test(national)) return null;
  return `254${national}`;
}

export function formatKenyanPhone(phone: string): string {
  const normalized = normalizeKenyanPhone(phone);
  if (!normalized) return phone;
  return `+${normalized.slice(0, 3)} ${normalized.slice(3, 6)} ${normalized.slice(6)}`;
}

export function whatsappHref(phone: string, businessName: string): string | null {
  const normalized = normalizeKenyanPhone(phone);
  if (!normalized) return null;
  const text = `Hello ${businessName}, I found you on JuaFix Kenya and would like to ask about your solar services.`;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(text)}`;
}

export function callHref(phone: string): string | null {
  const normalized = normalizeKenyanPhone(phone);
  if (!normalized) return null;
  return `tel:+${normalized}`;
}
