"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { Chest } from "./Art";
import { Heading, Reveal } from "./Reveal";
import { siteConfig } from "@/config/site.config";

const EXTENSION_LINKS = [
  { label: "Chrome", href: "https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo" },
  { label: "Edge", href: "https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd" },
  { label: "Firefox", href: "https://addons.mozilla.org/firefox/addon/tampermonkey/" },
];

/** Install guide for the Naruto Card Game Simulator Thai userscript. */
export default function Naruto() {
  const url = siteConfig.naruto.userscript;
  const [hover, setHover] = useState(false);

  return (
    <section id="install">
      <div className="wrap-narrow stack gap24">
        <div>
          <Heading>ติดตั้งสคริปต์ Naruto ภาษาไทย</Heading>
          <Reveal delay={0.1}>
            <p style={{ marginTop: 8, fontSize: 14, color: "#d9ccaf" }}>
              สคริปต์เสริมสำหรับเว็บ{" "}
              <a href="https://narutocardgamesimulator.com/en/play" target="_blank" rel="noopener" style={{ color: "#ffd08a", textDecoration: "underline" }}>
                narutocardgamesimulator.com
              </a>{" "}
              แปลข้อความสกิล ซัพพอร์ต ป้ายคีย์เวิร์ด และเผ่าการ์ดครบทั้ง {siteConfig.naruto.cards} ใบในไฟล์เดียว ไม่ต้องโหลดเกมลงเครื่อง
            </p>
          </Reveal>
        </div>

        <Reveal>
          <div className="sheet paper" style={{ borderTopLeftRadius: 14 }}>
            <div className="panel">
              <div className="steps">
                <h3>ติดตั้งใน 2 ขั้นตอน</h3>
                <div className="list">
                  <div className="step on">
                    <div className="n" aria-hidden="true">
                      1
                    </div>
                    <div className="body">
                      <div className="head">
                        <b>ติดตั้งส่วนขยาย Tampermonkey (ครั้งเดียว)</b>
                      </div>
                      <p>ถ้าเคยลงไว้จากหน้า OPlayTCG แล้ว ข้ามไปขั้นตอนที่ 2 ได้เลย</p>
                      <p style={{ marginTop: 6 }}>
                        <b>ผู้ใช้ Chrome:</b> เปิด chrome://extensions → กด &quot;รายละเอียด&quot; ที่ Tampermonkey → เปิดสวิตช์
                        &quot;อนุญาตสคริปต์ของผู้ใช้&quot; (Allow User Scripts) ถ้าไม่เปิด สคริปต์จะไม่ทำงาน
                      </p>
                      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 6 }}>
                        {EXTENSION_LINKS.map((e) => (
                          <a key={e.label} className="btn small ghost" href={e.href} target="_blank" rel="noopener">
                            {e.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="step on">
                    <div className="n" aria-hidden="true">
                      2
                    </div>
                    <div className="body">
                      <div className="head">
                        <b>กดติดตั้งสคริปต์ภาษาไทย</b>
                      </div>
                      <p>Tampermonkey จะเปิดหน้ายืนยัน กด &quot;ติดตั้ง&quot; (Install) หนึ่งครั้ง แล้วเปิด narutocardgamesimulator.com ได้เลย</p>
                      <div className="dl" style={{ marginTop: 8 }}>
                        <motion.a
                          className="btn big"
                          href={url || undefined}
                          aria-disabled={!url}
                          onHoverStart={() => setHover(true)}
                          onHoverEnd={() => setHover(false)}
                          whileHover={url ? { y: -2, scale: 1.02 } : undefined}
                          whileTap={url ? { scale: 0.97 } : undefined}
                        >
                          <Chest size={34} open={Boolean(url) && hover} />
                          <span>{url ? "ติดตั้งสคริปต์ Naruto ภาษาไทย" : "ลิงก์ยังไม่พร้อม"}</span>
                        </motion.a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <ul className="hand" style={{ fontSize: 14, lineHeight: 1.9, color: "var(--ink-soft)", paddingLeft: 4 }}>
                <li>✦ เข้าเว็บแล้วมีข้อความ &quot;Naruto ไทย พร้อมใช้งาน&quot; ขึ้นด้านล่างจอ แปลว่าสคริปต์ทำงานแล้ว</li>
                <li>✦ <b>กรอบภาษาไทยบนรูปการ์ดใบใหญ่:</b> วาดกล่องข้อความไทยทับบนตัวการ์ดใบใหญ่ (หน้าแรก, รูปตอนซูม, หน้า Collection, แผงพรีวิว) คล้าย OPlayTCG พร้อมป้ายคีย์เวิร์ดสี</li>
                <li>✦ <b>หน้าเล่นเกม (/play):</b> ชี้การ์ดใบไหนก็ได้ แผงรายละเอียดด้านขวาจะแสดงสกิล ซัพพอร์ต และเผ่าเป็นภาษาไทย</li>
                <li>✦ <b>หน้า Collection และ Deck Builder:</b> ชี้การ์ดเพื่อดูป๊อปอัปคำแปลไทยข้างเมาส์ หรือคลิกเข้าหน้าการ์ดเดี่ยวก็ได้</li>
                <li>✦ คลิกปุ่ม <b>&quot;ไทย: เปิด/ปิด&quot;</b> มุมขวาล่าง หรือกด <b>Alt+T</b> เพื่อสลับไทย ↔ อังกฤษทันที · กด <b>Alt+P</b> เพื่อเปิด/ปิดป๊อปอัปข้างเมาส์ทุกหน้า</li>
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="sheet paper" style={{ borderTopLeftRadius: 14 }}>
            <div className="panel">
              <div className="steps">
                <h3>ใช้บนมือถือ (ทดลอง)</h3>
                <ul className="hand" style={{ fontSize: 14, lineHeight: 1.9, color: "var(--ink-soft)", paddingLeft: 4 }}>
                  <li>
                    ✦ <b>Android:</b> ใช้เบราว์เซอร์ Firefox สำหรับ Android แล้วเพิ่มส่วนขยาย Tampermonkey หรือ Violentmonkey จากนั้นกดปุ่มติดตั้งสคริปต์ด้านบนเหมือนบนคอมพิวเตอร์
                    (Chrome บน Android ลงสคริปต์ไม่ได้)
                  </li>
                  <li>
                    ✦ <b>iPhone / iPad:</b> ใช้แอป Userscripts (ทำงานใน Safari) หรือเบราว์เซอร์ Orion แล้วเปิดลิงก์สคริปต์
                  </li>
                  <li>✦ แตะปุ่ม &quot;ไทย: เปิด/ปิด&quot; มุมขวาล่างของจอเพื่อสลับภาษาไทย ↔ อังกฤษได้ตลอดเวลา</li>
                </ul>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="warn" role="note">
            <p>
              เป็นสคริปต์แฟนเมด ไม่เกี่ยวข้องกับ Naruto Card Game Simulator หรือ Bandai สคริปต์แค่แสดงคำแปลภาษาไทยเพิ่มบนหน้าเว็บในเครื่องของคุณ
              ไม่ส่งข้อมูลใดออกไป และไม่แตะระบบเกมหรือผลการแข่ง
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
