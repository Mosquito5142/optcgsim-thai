"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { useRef } from "react";
import { Waves, WaxSeal } from "./Art";
import { DesktopIcon } from "./Icons";
import { siteData } from "@/lib/site";
import { siteConfig } from "@/config/site.config";

const EASE = [0.22, 1, 0.36, 1] as const;

function GlobeIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" />
    </svg>
  );
}

function ShurikenIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2l2.6 6.8L22 12l-7.4 3.2L12 22l-2.6-6.8L2 12l7.4-3.2L12 2z" />
      <circle cx="12" cy="12" r="2.2" />
    </svg>
  );
}

function VanguardIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="6" y="3" width="12" height="18" rx="2" />
      <path d="M12 7l3 5-3 5-3-5 3-5z" />
    </svg>
  );
}

const CHOICES = [
  {
    href: "/optcgsim/",
    icon: <DesktopIcon />,
    name: "OPTCGSim",
    tag: "เกมที่โหลดลงเครื่อง",
    text: `แปลสกิลการ์ด ${siteData.cards.toLocaleString("en-US")} ใบ และข้อความในเกม ${siteData.uiLines.toLocaleString("en-US")} บรรทัดเป็นภาษาไทย ติดตั้งด้วยตัวติดตั้งหรือไฟล์ APK`,
    chips: ["Windows", "Android"],
    cta: "ไปหน้า OPTCGSim",
  },
  {
    href: "/oplaytcg/",
    icon: <GlobeIcon />,
    name: "OPlayTCG",
    tag: "เว็บเล่นวันพีซออนไลน์ (oplaytcg.com)",
    text: "อ่านสกิลเป็นภาษาไทยบนการ์ดใบใหญ่ ด้วยสคริปต์เสริมในเบราว์เซอร์ ไม่ต้องโหลดเกมเพิ่ม ติดตั้งครั้งเดียว",
    chips: ["คอมพิวเตอร์", "มือถือ (ทดลอง)"],
    cta: "ไปหน้า OPlayTCG",
  },
  {
    href: "/naruto/",
    icon: <ShurikenIcon />,
    name: "Naruto TCG",
    tag: "เว็บเล่นนารูโตะออนไลน์ (narutocardgamesimulator.com)",
    text: `แปลสกิล ซัพพอร์ต และเผ่าการ์ดภาษาไทยครบทั้ง ${siteConfig.naruto.cards} ใบ ในแผงรายละเอียดตอนเล่นเกมและป๊อปอัปตอนจัดเด็ค`,
    chips: ["คอมพิวเตอร์", "มือถือ (ทดลอง)"],
    cta: "ไปหน้า Naruto TCG",
  },
  {
    href: "/vda/",
    icon: <VanguardIcon />,
    name: "Vanguard TCG",
    tag: "เว็บจัดเด็ค/โต๊ะเล่นแวนการ์ด (vanguarddeedee-atlas.com)",
    text: `เวอร์ชันแรก: แปลเอฟเฟกต์การ์ดเป็นไทยพร้อมกรอบไทยทับรูปการ์ด ตอนนี้รองรับ ${siteConfig.vda.cards} ใบ (เริ่มจากเด็คผู้แปล) และจะเพิ่มเรื่อย ๆ`,
    chips: ["คอมพิวเตอร์", "ทดลอง"],
    cta: "ไปหน้า Vanguard TCG",
  },
];

/** Home page: pick the product. Same night-sea hero as the product pages, with two big "map" cards. */
export default function Landing() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const starsY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const sunY = useTransform(scrollYProgress, [0, 1], [0, 170]);
  const wave1 = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const wave2 = useTransform(scrollYProgress, [0, 1], [0, 18]);

  return (
    <section className="hero landing" ref={ref} id="top">
      <motion.div className="stars" style={{ y: starsY }} aria-hidden="true" />
      <motion.div className="sun" style={{ y: sunY }} aria-hidden="true" />
      <div className="wrap">
        <motion.div className="landing-head" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, ease: EASE }}>
          <span className="badge">ม็อดแฟนเมด • ไม่เกี่ยวข้องกับ Bandai</span>
          <h1>
            ม็อดการ์ดเกมภาษา<span>ไทย</span> เลือกเกมที่คุณเล่น
          </h1>
          <p className="lead">มีให้เลือกทั้งเกมวันพีซ (OPTCGSim / OPlayTCG) เกมนารูโตะ (Naruto Card Game Simulator) และแวนการ์ด (VanguardDeeDeeAtlas) แต่ละหน้ามีวิธีติดตั้งและคำแนะนำครบถ้วน</p>
        </motion.div>

        <div className="choices">
          {CHOICES.map((c, i) => (
            <motion.div
              key={c.href}
              className="choice paper"
              initial={{ opacity: 0, y: 34 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 + i * 0.12, ease: EASE }}
              whileHover={{ y: -6 }}
            >
              <WaxSeal size={58}>{c.icon}</WaxSeal>
              <h2>{c.name}</h2>
              <b className="tag-line">{c.tag}</b>
              <p>{c.text}</p>
              <div className="chips">
                {c.chips.map((x) => (
                  <span key={x} className="chip mute">
                    {x}
                  </span>
                ))}
              </div>
              <Link className="btn" href={c.href}>
                {c.cta}
              </Link>
            </motion.div>
          ))}
        </div>
        <p className="faint landing-hint">ไม่แน่ใจ? เล่นวันพีซแบบโหลดลงเครื่องเลือก OPTCGSim · เล่นวันพีซผ่านเว็บเลือก OPlayTCG · เล่นนารูโตะผ่านเว็บเลือก Naruto TCG · เล่นแวนการ์ดผ่านเว็บเลือก Vanguard TCG</p>
      </div>

      <div className="waves-wrap" aria-hidden="true">
        <motion.div style={{ y: wave1, position: "absolute", inset: 0 }}>
          <Waves color="#1f5560" duration={34} opacity={0.9} reverse />
        </motion.div>
        <motion.div style={{ y: wave2, position: "absolute", inset: 0 }}>
          <Waves color="#16303a" duration={24} />
        </motion.div>
      </div>
    </section>
  );
}
