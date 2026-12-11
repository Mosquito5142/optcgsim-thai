import type { Metadata } from "next";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Support from "@/components/Support";
import Vda from "@/components/Vda";
import VdaHero from "@/components/VdaHero";
import { VDA_FAQS } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Cardfight!! Vanguard (VanguardDeeDeeAtlas) ภาษาไทย — สคริปต์เสริมแฟนเมด",
  description:
    "สคริปต์เสริมสำหรับเบราว์เซอร์ แปลเอฟเฟกต์การ์ด Vanguard เป็นภาษาไทยพร้อมกรอบไทยทับรูปการ์ดบน vanguarddeedee-atlas.com และโต๊ะเล่นออนไลน์ ติดตั้งครั้งเดียวผ่าน Tampermonkey (เวอร์ชันแรก 20 ใบ)",
  openGraph: {
    title: "Cardfight!! Vanguard ภาษาไทย (สคริปต์เสริม VanguardDeeDeeAtlas)",
    description: "อ่านเอฟเฟกต์การ์ด Vanguard เป็นภาษาไทยบนเว็บ vanguarddeedee-atlas.com",
    type: "website",
    locale: "th_TH",
  },
};

export default function Page() {
  return (
    <>
      <Header page="vda" />
      <main>
        <VdaHero />
        <Vda />
        <Faq items={VDA_FAQS} />
        <Support />
      </main>
      <Footer />
    </>
  );
}
