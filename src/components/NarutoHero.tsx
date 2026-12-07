"use client";

import { motion, useScroll, useTransform, type Variants } from "motion/react";
import { useRef, useState } from "react";
import { Waves } from "./Art";
import CountUp from "./CountUp";
import { siteConfig } from "@/config/site.config";

const EASE = [0.22, 1, 0.36, 1] as const;
const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.11, delayChildren: 0.1 } } };
const rise: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
};

/** Interactive preview card in the Naruto Hero showing how the userscript translates the game's side panel. */
function NarutoPreview() {
  const [lang, setLang] = useState<"th" | "en">("th");
  const isTh = lang === "th";

  return (
    <div
      style={{
        background: "rgba(24, 21, 28, 0.94)",
        border: "1px solid rgba(245, 158, 66, 0.5)",
        borderRadius: 14,
        padding: "18px 18px 14px",
        color: "#f3f1ee",
        boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
        maxWidth: 360,
        width: "100%",
        margin: "0 auto",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 10 }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: "#f59e42", letterSpacing: 0.5 }}>
          {isTh ? "ลีดเดอร์ / L" : "LEADER / L"}
        </span>
        <div style={{ display: "flex", gap: 4, background: "rgba(255,255,255,0.08)", padding: 3, borderRadius: 999 }}>
          <button
            type="button"
            onClick={() => setLang("th")}
            style={{
              border: 0,
              cursor: "pointer",
              padding: "3px 10px",
              borderRadius: 999,
              fontSize: 11.5,
              fontWeight: 700,
              background: isTh ? "#e87a24" : "transparent",
              color: isTh ? "#1a120b" : "#d6c7b2",
            }}
          >
            ไทย
          </button>
          <button
            type="button"
            onClick={() => setLang("en")}
            style={{
              border: 0,
              cursor: "pointer",
              padding: "3px 10px",
              borderRadius: 999,
              fontSize: 11.5,
              fontWeight: 700,
              background: !isTh ? "#e87a24" : "transparent",
              color: !isTh ? "#1a120b" : "#d6c7b2",
            }}
          >
            EN
          </button>
        </div>
      </div>

      <div style={{ fontSize: 20, fontWeight: 700, color: "#fff", lineHeight: 1.2 }}>Naruto Uzumaki N-001</div>
      <div style={{ fontSize: 12, color: "#d6c7b2", marginTop: 4, paddingBottom: 10, borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
        {isTh ? "เผ่า: ลม / พลังสถิตร่าง / หมู่บ้านโคโนฮะ / ทีม 7" : "Wind / Jinchuriki / Hidden Leaf Village / Team 7"}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, margin: "10px 0 12px", textAlign: "center" }}>
        {[
          [isTh ? "ดาเมจ" : "DAMAGE", "1"],
          [isTh ? "พลัง" : "POWER", "3"],
          [isTh ? "ไลฟ์" : "LIFE", "15"],
        ].map(([k, v]) => (
          <div key={k} style={{ background: "rgba(255,255,255,0.06)", borderRadius: 8, padding: "6px 4px" }}>
            <div style={{ fontSize: 10, color: "#b8afa3" }}>{k}</div>
            <div style={{ fontSize: 17, fontWeight: 700, color: "#fff" }}>{v}</div>
          </div>
        ))}
      </div>

      <div style={{ fontSize: 13.5, lineHeight: 1.55, display: "flex", flexDirection: "column", gap: 9 }}>
        <p style={{ margin: 0 }}>
          <span
            style={{
              display: "inline-block",
              background: "#c23b2b",
              color: "#fff",
              padding: "1px 6px",
              borderRadius: 3,
              fontSize: 11,
              fontWeight: 700,
              marginRight: 6,
            }}
          >
            {isTh ? "ใช้งาน: เมน" : "ACTIVATE: MAIN"}
          </span>
          {isTh
            ? "คว่ำการ์ดจักระของคุณ 1 ใบ และเลือกตัวละคร 1 ใบ: การ์ดที่เลือกได้รับพลัง +3 ในเทิร์นนี้"
            : "Flip 1 of your CHAKRA face-down and choose 1 Character: The chosen card gets +3 power during this turn."}
        </p>
        <p style={{ margin: 0 }}>
          <span
            style={{
              display: "inline-block",
              background: "#c9861a",
              color: "#16120e",
              padding: "1px 6px",
              borderRadius: 3,
              fontSize: 11,
              fontWeight: 700,
              marginRight: 6,
            }}
          >
            {isTh ? "ฟื้นฟู" : "RECOVERY"}
          </span>
          {isTh
            ? "หากเป็นเทิร์นที่ 2 เป็นต้นไป เรสต์การ์ดใบนี้และหงายการ์ดจักระของคุณทั้งหมด"
            : "If it is the second turn or later, rest this card and flip all of your CHAKRA face-up."}
        </p>
      </div>

      <div style={{ marginTop: 10, textAlign: "right", fontSize: 10.5, color: "rgba(255,255,255,0.4)" }}>
        {isTh ? `แปลไทยโดย ${siteConfig.author} • กดปุ่ม ไทย / EN เพื่อเทียบ` : "Original English • Toggle ไทย / EN to compare"}
      </div>
    </div>
  );
}

export default function NarutoHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const starsY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const sunY = useTransform(scrollYProgress, [0, 1], [0, 170]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const wave1 = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const wave2 = useTransform(scrollYProgress, [0, 1], [0, 18]);

  return (
    <section className="hero" ref={ref} id="top">
      <motion.div className="stars" style={{ y: starsY }} aria-hidden="true" />
      <motion.div className="sun" style={{ y: sunY }} aria-hidden="true" />
      <div className="wrap">
        <motion.div className="hero-text" style={{ y: textY, opacity: textOpacity }} variants={list} initial="hidden" animate="show">
          <motion.span className="badge" variants={rise}>
            สคริปต์เสริมแฟนเมด • ไม่เกี่ยวข้องกับ Naruto Card Game / Bandai
          </motion.span>
          <motion.h1 variants={rise}>
            อ่านสกิลการ์ด Naruto Simulator เป็น<span>ภาษาไทย</span>
          </motion.h1>
          <motion.p className="lead" variants={rise}>
            ติดตั้งสคริปต์ครั้งเดียว แล้วเปิด narutocardgamesimulator.com แผงรายละเอียดการ์ดตอนเล่นเกม หน้าดูการ์ด และป๊อปอัปตอนจัดเด็คจะเป็นภาษาไทยครบทั้ง{" "}
            <CountUp value={siteConfig.naruto.cards} /> ใบ ทั้งสกิล ซัพพอร์ต ป้ายคีย์เวิร์ด และเผ่า
          </motion.p>
          <motion.div className="cta-row" variants={rise}>
            <motion.a className="btn" href="#install" whileHover={{ y: -2, scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <span>ติดตั้งสคริปต์ Naruto ภาษาไทย</span>
            </motion.a>
            <span className="faint">ต้องมีส่วนขยาย Tampermonkey • ติดตั้งใน 2 ขั้นตอน</span>
          </motion.div>
        </motion.div>

        <motion.div
          className="compare-3d"
          style={{ y: cardY, scale }}
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
        >
          <NarutoPreview />
        </motion.div>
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
