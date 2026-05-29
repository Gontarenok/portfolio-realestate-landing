"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { LeadForm } from "@/components/LeadForm";
import { Reviews } from "@/components/Reviews";
import { Toast } from "@/components/Toast";
import { WhyUs } from "@/components/WhyUs";

const TOAST_MESSAGE =
  "Заявка принята, перезвоним в течение 30 минут";
const TOAST_DURATION_MS = 5000;

export function HomePage() {
  const formRef = useRef<HTMLDivElement>(null);
  const [toastVisible, setToastVisible] = useState(false);

  const openForm = useCallback(() => {
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    const firstInput = formRef.current?.querySelector<HTMLInputElement>(
      "input[name='name']",
    );
    window.setTimeout(() => firstInput?.focus(), 400);
  }, []);

  const handleFormSuccess = useCallback(() => {
    setToastVisible(true);
  }, []);

  const dismissToast = useCallback(() => {
    setToastVisible(false);
  }, []);

  useEffect(() => {
    if (!toastVisible) return;
    const timer = window.setTimeout(() => setToastVisible(false), TOAST_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [toastVisible]);

  return (
    <>
      <Header onOpenForm={openForm} />
      <main>
        <Hero onOpenForm={openForm} />
        <WhyUs />
        <HowItWorks />
        <Reviews />
        <LeadForm formRef={formRef} onSuccess={handleFormSuccess} />
      </main>
      <Footer />
      <Toast
        message={TOAST_MESSAGE}
        visible={toastVisible}
        onDismiss={dismissToast}
      />
    </>
  );
}
