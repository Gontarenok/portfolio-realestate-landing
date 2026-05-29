export const SITE_NAME = "Северный Луч";
export const SITE_URL = "https://severny-luch.ru";
export const SITE_DESCRIPTION =
  "Агентство недвижимости «Северный Луч» — подбор квартир в Москве и области за 30 дней. Прозрачные комиссии, юридическое сопровождение.";

export const BUDGET_OPTIONS = [
  { value: "до-5", label: "До 5 млн ₽" },
  { value: "5-10", label: "5–10 млн ₽" },
  { value: "10-15", label: "10–15 млн ₽" },
  { value: "15-25", label: "15–25 млн ₽" },
  { value: "25+", label: "От 25 млн ₽" },
] as const;

export const HOUSING_TYPES = [
  { value: "new", label: "Новостройка" },
  { value: "secondary", label: "Вторичка" },
  { value: "any", label: "Не важно" },
] as const;

export type BudgetValue = (typeof BUDGET_OPTIONS)[number]["value"];
export type HousingType = (typeof HOUSING_TYPES)[number]["value"];

export const PHONE_REGEX = /^\+7\d{10}$/;

export function formatPhoneInput(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 0) return "";
  let normalized = digits;
  if (normalized.startsWith("8")) {
    normalized = "7" + normalized.slice(1);
  } else if (!normalized.startsWith("7")) {
    normalized = "7" + normalized;
  }
  normalized = normalized.slice(0, 11);
  const local = normalized.slice(1);
  if (local.length === 0) return "+7";
  if (local.length <= 3) return `+7 (${local}`;
  if (local.length <= 6) {
    return `+7 (${local.slice(0, 3)}) ${local.slice(3)}`;
  }
  if (local.length <= 8) {
    return `+7 (${local.slice(0, 3)}) ${local.slice(3, 6)}-${local.slice(6)}`;
  }
  return `+7 (${local.slice(0, 3)}) ${local.slice(3, 6)}-${local.slice(6, 8)}-${local.slice(8, 10)}`;
}

export function phoneToE164(formatted: string): string {
  const digits = formatted.replace(/\D/g, "");
  if (digits.length !== 11 || !digits.startsWith("7")) return "";
  return `+${digits}`;
}
