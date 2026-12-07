import type { Metadata } from "next";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Naruto from "@/components/Naruto";
import NarutoHero from "@/components/NarutoHero";
import Support from "@/components/Support";
import { NARUTO_FAQS } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Naruto Card Game Simulator ภาษาไทย — สคริปต์เสริมแฟนเมด",
  description:
    "สคริปต์เสริมสำหรับเบราว์เซอร์ แปลสกิล ซัพพอร์ต ป้ายคีย์เวิร์ด และเผ่าการ์ดเป็นภาษาไทยบน narutocardgamesimulator.com ติดตั้งครั้งเดียวผ่าน Tampermonkey",
  openGraph: {
    title: "Naruto Card Game Simulator ภาษาไทย (สคริปต์เสริม)",
    description: "อ่านสกิลการ์ดเป็นภาษาไทยบนเว็บ narutocardgamesimulator.com",
    type: "website",
    locale: "th_TH",
  },
};

export default function Page() {
  return (
    <>
      <Header page="naruto" />
      <main>
        <NarutoHero />
        <Naruto />
        <Faq items={NARUTO_FAQS} />
        <Support />
      </main>
      <Footer />
    </>
  );
}
