"use client";

import { useCallback, useId, useState, type RefObject } from "react";
import {
  BUDGET_OPTIONS,
  formatPhoneInput,
  HOUSING_TYPES,
  PHONE_REGEX,
  phoneToE164,
  type BudgetValue,
  type HousingType,
} from "@/lib/constants";

type FormErrors = {
  name?: string;
  phone?: string;
  budget?: string;
  housingType?: string;
};

type LeadFormProps = {
  formRef: RefObject<HTMLDivElement>;
  onSuccess: () => void;
};

type FormState = {
  name: string;
  phone: string;
  budget: BudgetValue | "";
  housingType: HousingType | "";
};

const initialState: FormState = {
  name: "",
  phone: "",
  budget: "",
  housingType: "",
};

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  const trimmedName = values.name.trim();
  if (trimmedName.length < 2) {
    errors.name = "Укажите имя (минимум 2 символа)";
  }
  const e164 = phoneToE164(values.phone);
  if (!PHONE_REGEX.test(e164)) {
    errors.phone = "Введите номер в формате +7 (XXX) XXX-XX-XX";
  }
  if (!values.budget) {
    errors.budget = "Выберите бюджет";
  }
  if (!values.housingType) {
    errors.housingType = "Выберите тип жилья";
  }
  return errors;
}

export function LeadForm({ formRef, onSuccess }: LeadFormProps) {
  const formId = useId();
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const nextErrors = validate(values);
      setErrors(nextErrors);
      setTouched({ name: true, phone: true, budget: true, housingType: true });
      if (Object.keys(nextErrors).length > 0) return;
      setValues(initialState);
      setErrors({});
      setTouched({});
      onSuccess();
    },
    [values, onSuccess],
  );

  const showError = (field: keyof FormErrors) =>
    touched[field] && errors[field] ? errors[field] : undefined;

  return (
    <section
      id="form"
      aria-labelledby="form-heading"
      className="bg-brand-950 py-16 text-white sm:py-20"
    >
      <div
        ref={formRef}
        className="mx-auto max-w-xl scroll-mt-24 px-4 sm:px-6 lg:px-8"
      >
        <h2
          id="form-heading"
          className="font-display text-2xl font-bold sm:text-3xl"
        >
          Подобрать варианты
        </h2>
        <p className="mt-2 text-brand-200">
          Оставьте заявку — перезвоним в течение 30 минут в рабочее время.
        </p>

        <form
          id={formId}
          onSubmit={handleSubmit}
          noValidate
          className="mt-8 space-y-6"
        >
          <div>
            <label htmlFor={`${formId}-name`} className="block text-sm font-medium">
              Имя
            </label>
            <input
              id={`${formId}-name`}
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
              onBlur={() => setTouched((t) => ({ ...t, name: true }))}
              aria-invalid={!!showError("name")}
              aria-describedby={showError("name") ? `${formId}-name-error` : undefined}
              className="mt-1.5 w-full rounded-lg border border-brand-700 bg-brand-900 px-4 py-2.5 text-white placeholder:text-brand-500 focus-visible:border-brand-400 focus-visible:outline-brand-400"
              placeholder="Как к вам обращаться"
            />
            {showError("name") && (
              <p id={`${formId}-name-error`} className="mt-1 text-sm text-accent-warm" role="alert">
                {showError("name")}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${formId}-phone`} className="block text-sm font-medium">
              Телефон
            </label>
            <input
              id={`${formId}-phone`}
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              value={values.phone}
              onChange={(e) =>
                setValues((v) => ({ ...v, phone: formatPhoneInput(e.target.value) }))
              }
              onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
              aria-invalid={!!showError("phone")}
              aria-describedby={showError("phone") ? `${formId}-phone-error` : undefined}
              className="mt-1.5 w-full rounded-lg border border-brand-700 bg-brand-900 px-4 py-2.5 text-white placeholder:text-brand-500 focus-visible:border-brand-400 focus-visible:outline-brand-400"
              placeholder="+7 (999) 123-45-67"
            />
            {showError("phone") && (
              <p id={`${formId}-phone-error`} className="mt-1 text-sm text-accent-warm" role="alert">
                {showError("phone")}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${formId}-budget`} className="block text-sm font-medium">
              Бюджет
            </label>
            <select
              id={`${formId}-budget`}
              name="budget"
              value={values.budget}
              onChange={(e) =>
                setValues((v) => ({
                  ...v,
                  budget: e.target.value as BudgetValue | "",
                }))
              }
              onBlur={() => setTouched((t) => ({ ...t, budget: true }))}
              aria-invalid={!!showError("budget")}
              aria-describedby={showError("budget") ? `${formId}-budget-error` : undefined}
              className="mt-1.5 w-full rounded-lg border border-brand-700 bg-brand-900 px-4 py-2.5 text-white focus-visible:border-brand-400 focus-visible:outline-brand-400"
            >
              <option value="">Выберите диапазон</option>
              {BUDGET_OPTIONS.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
            {showError("budget") && (
              <p id={`${formId}-budget-error`} className="mt-1 text-sm text-accent-warm" role="alert">
                {showError("budget")}
              </p>
            )}
          </div>

          <fieldset>
            <legend className="text-sm font-medium">Тип жилья</legend>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {HOUSING_TYPES.map(({ value, label }) => (
                <label
                  key={value}
                  className="flex cursor-pointer items-center gap-2 rounded-lg border border-brand-700 bg-brand-900 px-4 py-2.5 transition-colors has-[:checked]:border-brand-400 has-[:checked]:bg-brand-800"
                >
                  <input
                    type="radio"
                    name="housingType"
                    value={value}
                    checked={values.housingType === value}
                    onChange={() => {
                      setValues((v) => ({ ...v, housingType: value }));
                      setTouched((t) => ({ ...t, housingType: true }));
                    }}
                    className="h-4 w-4 border-brand-600 text-brand-500 focus-visible:ring-brand-400"
                  />
                  <span className="text-sm">{label}</span>
                </label>
              ))}
            </div>
            {showError("housingType") && (
              <p className="mt-1 text-sm text-accent-warm" role="alert">
                {showError("housingType")}
              </p>
            )}
          </fieldset>

          <button
            type="submit"
            className="w-full rounded-xl bg-accent-warm px-6 py-3.5 font-semibold text-brand-950 transition-colors hover:bg-accent-gold focus-visible:outline-white sm:w-auto"
          >
            Отправить заявку
          </button>
        </form>
      </div>
    </section>
  );
}
