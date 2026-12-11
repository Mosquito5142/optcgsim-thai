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

/** Install guide for the VanguardDeeDeeAtlas Thai userscript. */
export default function Vda() {
  const url = siteConfig.vda.userscript;
  const [hover, setHover] = useState(false);

  return (
    <section id="install">
      <div className="wrap-narrow stack gap24">
        <div>
          <Heading>ติดตั้งสคริปต์ Vanguard ภาษาไทย</Heading>
          <Reveal delay={0.1}>
            <p style={{ marginTop: 8, fontSize: 14, color: "#d9ccaf" }}>
              สคริปต์เสริมสำหรับเว็บ{" "}
              <a href="https://www.vanguarddeedee-atlas.com/" target="_blank" rel="noopener" style={{ color: "#ffd08a", textDecoration: "underline" }}>
                vanguarddeedee-atlas.com
              </a>{" "}
              และโต๊ะเล่นออนไลน์ แปลข้อความเอฟเฟกต์การ์ดเป็นไทยพร้อมกรอบไทยทับบนรูปการ์ดใบใหญ่ ไม่ต้องโหลดเกมลงเครื่อง
            </p>
            <p style={{ marginTop: 8, fontSize: 14, color: "#d9ccaf" }}>
              <b>เวอร์ชันแรก (ทดลอง):</b> ตอนนี้แปลแล้ว {siteConfig.vda.cards} ใบ (เริ่มจากเด็คของผู้แปล) การ์ดใบอื่นจะยังแสดงเป็นภาษาเดิมของเว็บ และจะเพิ่มคำแปลเรื่อย ๆ
              สคริปต์อัปเดตเองผ่าน Tampermonkey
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
                      <p>ถ้าเคยลงไว้จากหน้า OPlayTCG หรือ Naruto แล้ว ข้ามไปขั้นตอนที่ 2 ได้เลย</p>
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
                      <p>Tampermonkey จะเปิดหน้ายืนยัน กด &quot;ติดตั้ง&quot; (Install) หนึ่งครั้ง แล้วเปิด vanguarddeedee-atlas.com ได้เลย</p>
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
                          <span>{url ? "ติดตั้งสคริปต์ Vanguard ภาษาไทย" : "ลิงก์ยังไม่พร้อม"}</span>
                        </motion.a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <ul className="hand" style={{ fontSize: 14, lineHeight: 1.9, color: "var(--ink-soft)", paddingLeft: 4 }}>
                <li>✦ เข้าเว็บแล้วมีปุ่ม <b>&quot;แปลไทย: เปิด&quot;</b> ขึ้นที่มุมขวาล่าง แปลว่าสคริปต์ทำงานแล้ว</li>
                <li>✦ <b>กรอบภาษาไทยบนรูปการ์ดใบใหญ่:</b> วาดกล่องข้อความไทยทับบนการ์ดในป๊อปอัปตอนจัดเด็คและหน้าการ์ดเดี่ยว คล้าย OPlayTCG พร้อมป้ายคีย์เวิร์ดสี (AUTO / CONT / ACT / COST)</li>
                <li>✦ <b>หน้าจัดเด็ค:</b> กดดูรายละเอียดการ์ด จะเห็นกล่องคำแปลไทยเหนือข้อความต้นฉบับ</li>
                <li>✦ <b>โต๊ะเล่น (play.vanguarddeedee-atlas.com):</b> ชี้การ์ดในมือหรือบนโต๊ะ แถบด้านซ้ายจะแสดงเอฟเฟกต์เป็นภาษาไทย พร้อมปุ่มสลับดูต้นฉบับ EN / JP</li>
                <li>✦ ปุ่มมุมขวาล่างเปิด/ปิดได้ 3 อย่าง: แปลไทย · Overlay การ์ดใหญ่ · Overlay บนโต๊ะ (ปิดไว้เป็นค่าเริ่มต้น เพราะการ์ดบนโต๊ะเล็กอ่านยาก)</li>
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="warn" role="note">
            <p>
              เป็นสคริปต์แฟนเมด ไม่เกี่ยวข้องกับ VanguardDeeDeeAtlas หรือ Bushiroad สคริปต์แค่แสดงคำแปลภาษาไทยเพิ่มบนหน้าเว็บในเครื่องของคุณ
              ไม่ส่งข้อมูลใดออกไป และไม่แตะระบบเกมหรือผลการแข่ง
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
