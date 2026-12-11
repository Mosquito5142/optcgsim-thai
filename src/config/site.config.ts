// ============================================================
//  ไฟล์นี้ไฟล์เดียวที่ต้องแก้: ใส่ลิงก์ดาวน์โหลดและช่องทางสนับสนุน
//  - ปล่อย "" ไว้ = ปุ่มนั้นจะแสดงว่า "ลิงก์ยังไม่พร้อม" และกดไม่ได้
//  - ขนาดไฟล์ / SHA-256 / วันที่ ไม่ต้องกรอกเอง (อยู่ใน src/data/site-data.json
//    ซึ่งสร้างด้วย  python build_site.py --next <โฟลเดอร์นี้>  ในโปรเจกต์ thai_cards)
// ============================================================

export type DownloadLink = { url: string; mirror?: string };

export const siteConfig = {
  author: "$ong$oul",

  downloads: {
    // Windows: ตัวติดตั้ง .exe
    windows: {
      url: "https://github.com/Mosquito5142/optcgsim-thai/releases/download/optcg_sim_thai_v3.01/OPTCGSim-Thai-Installer.exe",
      mirror: "https://github.com/Mosquito5142/optcgsim-thai/releases/tag/optcg_sim_thai_v3.01", // ลิงก์สำรอง (ไม่บังคับ) จะโผล่หลังกดดาวน์โหลด
    },
    // Android: APK แปลไทยสำเร็จรูป (มีรูปการ์ด Bandai อยู่ในไฟล์ ระวังเรื่องลิขสิทธิ์ถ้าแจกสาธารณะ)
    androidReady: { url: "https://drive.google.com/file/d/1G5D_a9HeUsZcR8V4noFCGKH06j-WksOv/view?usp=sharing", mirror: "" },
    // Android: เครื่องมือแปลง APK ของผู้เล่นเอง (ยังไม่เสร็จ ตั้ง enabled: true เมื่อพร้อม)
    androidConverter: { enabled: false, url: "", mirror: "" },
  },

  youtube: {
    channel: "https://www.youtube.com/@songsoul_game",
    channelName: "$ong$oul_game",
    videos: [
      { id: "zj9Lx5lMIP8", product: "optcgsim", title: "แจกฟรี MOD OPTCGSim แปลไทย", text: "ติดตั้งม็อดการ์ดและเมนูภาษาไทยสำหรับเกม OPTCGSim บน Windows" },
      { id: "0oCBK-wLoN0", product: "oplaytcg", title: "สอนติดตั้ง MOD ภาษาไทย OPlayTCG", text: "ติดตั้งสคริปต์ให้เว็บ OPlayTCG แสดงสกิลบนการ์ดเป็นภาษาไทย (คอมพิวเตอร์)" },
    ],
  },

  oplay: {
    // สคริปต์ Tampermonkey สำหรับเว็บ oplaytcg.com (สร้างด้วย  python build_oplay.py --site <โฟลเดอร์นี้>  ใน thai_cards)
    // ไฟล์อยู่ใน public/oplay/ และต้อง push ขึ้น main ก่อนลิงก์ raw ถึงจะใช้ได้
    userscript: "https://raw.githubusercontent.com/Mosquito5142/optcgsim-thai/main/public/oplay/oplaytcg-thai.user.js",
    // สคริปต์แยก: โหลดรูปการ์ดเก็บไว้ล่วงหน้า + โหมดลดเอฟเฟกต์ (สร้างพร้อมกันด้วย build_oplay.py)
    turbo: "https://raw.githubusercontent.com/Mosquito5142/optcgsim-thai/main/public/oplay/oplaytcg-turbo.user.js",
  },

  naruto: {
    // สคริปต์ Tampermonkey สำหรับเว็บ narutocardgamesimulator.com (สร้างด้วย python naruto/build_userscript.py --site <โฟลเดอร์นี้>)
    cards: 41,
    userscript: "https://raw.githubusercontent.com/Mosquito5142/optcgsim-thai/main/public/naruto/naruto-thai.user.js",
  },

  vda: {
    // สคริปต์ Tampermonkey สำหรับเว็บ vanguarddeedee-atlas.com (เวอร์ชันแรก แปลแล้ว 20 ใบ) ไฟล์อยู่ใน public/vda/ และต้อง push ขึ้น main ก่อนลิงก์ raw ถึงจะใช้ได้
    cards: 20,
    userscript: "https://raw.githubusercontent.com/Mosquito5142/optcgsim-thai/main/public/vda/vda-thai.user.js",
  },

  support: {
    kofi: "", // เช่น "https://ko-fi.com/ชื่อคุณ"
    contact: "", // เช่น "https://discord.gg/xxxx" หรือ "mailto:you@example.com"
    promptpayQr: "/assets/promptpay-qr.png", // เช่น "/assets/promptpay-qr.png" (วางรูปไว้ใน public/assets)
  },
};
