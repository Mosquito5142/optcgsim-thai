// ==UserScript==
// @name         Naruto Card Game Simulator ภาษาไทย
// @namespace    https://narutocardgamesimulator.com/
// @version      0.1.261207.1520
// @description  แปลสกิล ซัพพอร์ต และเผ่าการ์ดภาษาไทยสำหรับ Naruto Card Game Simulator (โดย $ong$oul)
// @author       $ong$oul
// @match        https://narutocardgamesimulator.com/*
// @updateURL    https://raw.githubusercontent.com/Mosquito5142/optcgsim-thai/main/public/naruto/naruto-thai.meta.js
// @downloadURL  https://raw.githubusercontent.com/Mosquito5142/optcgsim-thai/main/public/naruto/naruto-thai.user.js
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(function () {
  "use strict";
  if (window.__NARUTO_TH_LOADED__) return;
  window.__NARUTO_TH_LOADED__ = true;

  const DATA = {"credit":"$ong$oul","cards":{"N-001":{"id":"N-001","num":"N-001","r":"L","ty":"ลีดเดอร์","n":"Naruto Uzumaki","dmg":1,"pwr":3,"hp":null,"life":15,"tr":["ลม","พลังสถิตร่าง","หมู่บ้านโคโนฮะ","ทีม 7"],"sk":[{"l":[["Activate: Main","ใช้งาน: เมน"]],"t":"คว่ำการ์ดจักระของคุณ 1 ใบ และเลือกตัวละคร 1 ใบ: การ์ดที่เลือกได้รับพลัง +3 ในเทิร์นนี้"},{"l":[["Recovery","ฟื้นฟู"]],"t":"หากเป็นเทิร์นที่ 2 เป็นต้นไป เรสต์การ์ดใบนี้และหงายการ์ดจักระของคุณทั้งหมด"}],"sp":null},"N-004":{"id":"N-004","num":"N-004","r":"R","ty":"ตัวละคร","n":"Naruto Uzumaki","dmg":1,"pwr":5,"hp":4,"life":null,"tr":["พิเศษ","พลังสถิตร่าง","หมู่บ้านโคโนฮะ","ทีม 7"],"sk":[],"sp":{"c":2,"n":"กระสุนวงจักร (Rasengan)","tm":["During Your Main","ระหว่างเมนเฟสของคุณ"],"t":"เคโอตัวละครทั้งหมด"}},"N-005":{"id":"N-005","num":"N-005","r":"C","ty":"ตัวละคร EX","n":"Gamabunta","dmg":2,"pwr":10,"hp":8,"life":null,"tr":["น้ำ","กบ","ภูเขาเมียวโบคุ"],"sk":[{"l":[],"t":"ไม่สามารถอัญเชิญตามปกติได้"},{"l":[["Summon Requirements","เงื่อนไขอัญเชิญ"]],"t":"ส่งตัวละครของคุณที่มีพลัง 10 ขึ้นไป 1 ใบลงแทรช"},{"l":[["On Summon","เมื่ออัญเชิญ"]],"t":"อัญเชิญตัวละครที่ไม่ใช่ EX ชื่อ [Naruto Uzumaki], [Jiraiya] หรือ [Minato Namikaze] 1 ใบจากแทรชของคุณ"}],"sp":null},"N-006":{"id":"N-006","num":"N-006","r":"SB","ty":"ตัวละคร","n":"Jiraiya","dmg":1,"pwr":7,"hp":4,"life":null,"tr":["ไฟ","สามนินจาในตำนาน","หมู่บ้านโคโนฮะ"],"sk":[],"sp":{"c":2,"n":"คาถาไฟ: กระสุนเพลิงน้ำมันกบ","tm":["During Your Opponent's Attack","ระหว่างที่ฝ่ายตรงข้ามโจมตี"],"t":"เลือกตัวละครที่เรสต์อยู่สูงสุด 2 ใบ: เคโอการ์ดที่เลือก"}},"N-007":{"id":"N-007","num":"N-007","r":"SR","ty":"ตัวละคร","n":"Minato Namikaze","dmg":2,"pwr":8,"hp":8,"life":null,"tr":["ลม","สายฟ้า","ห้าคาเงะ","หมู่บ้านโคโนฮะ"],"sk":[{"l":[["Your Turn","เทิร์นของคุณ"]],"t":"หากตัวละครนี้มีพลัง 10 ขึ้นไป ตัวละครนี้จะได้รับ [จู่โจมไว] (การ์ดใบนี้สามารถโจมตีในเทิร์นที่ถูกอัญเชิญได้)"}],"sp":null},"N-008":{"id":"N-008","num":"N-008","r":"C","ty":"ตัวละคร","n":"Shikamaru Nara","dmg":1,"pwr":6,"hp":4,"life":null,"tr":["พิเศษ","หมู่บ้านโคโนฮะ","ทีม 10"],"sk":[],"sp":{"c":1,"n":"คาถาเงาเลียนแบบ","tm":["During Your Opponent's Attack","ระหว่างที่ฝ่ายตรงข้ามโจมตี"],"t":"อัญเชิญการ์ดใบนี้และขัดขวางการโจมตีนั้น"}},"N-010":{"id":"N-010","num":"N-010","r":"","ty":"ตัวละคร","n":"Karin","dmg":1,"pwr":4,"hp":6,"life":null,"tr":["พิเศษ","กลุ่มทากะ"],"sk":[],"sp":{"c":1,"n":"รีบมากัดฉันสิ!","tm":["During Your Opponent's Attack","ระหว่างที่ฝ่ายตรงข้ามโจมตี"],"t":"อัญเชิญการ์ดใบนี้ และคุณได้รับไลฟ์เพิ่ม 2"}},"N-011":{"id":"N-011","num":"N-011","r":"C","ty":"ตัวละคร","n":"Ino Yamanaka","dmg":2,"pwr":5,"hp":8,"life":null,"tr":["พิเศษ","หมู่บ้านโคโนฮะ","ทีม 10"],"sk":[{"l":[["Activate: Main","ใช้งาน: เมน"],["Once Per Turn","เทิร์นละ 1 ครั้ง"]],"t":"หากคุณมี [Shikamaru Nara] และ [Choji Akimichi] อยู่บนสนาม การ์ด [Ino Yamanaka], [Shikamaru Nara] และ [Choji Akimichi] ของคุณทั้งหมดจะได้รับ [จู่โจมไว] และพลัง +5 / ดาเมจ +1 ในเทิร์นนี้ (สามารถโจมตีในเทิร์นที่ถูกอัญเชิญได้)"}],"sp":null},"N-012":{"id":"N-012","num":"N-012","r":"L","ty":"ลีดเดอร์","n":"Sasuke Uchiha","dmg":1,"pwr":3,"hp":null,"life":15,"tr":["ไฟ","สายฟ้า","ตระกูลอุจิวะ","กลุ่มทากะ"],"sk":[{"l":[["Activate: Main","ใช้งาน: เมน"],["Once Per Turn","เทิร์นละ 1 ครั้ง"]],"t":"จั่วการ์ด 1 ใบ แล้วนำการ์ดบนมือ 1 ใบวางไว้บนสุดของเด็ค"},{"l":[["Recovery","ฟื้นฟู"]],"t":"หากเป็นเทิร์นที่ 2 เป็นต้นไป เรสต์การ์ดใบนี้และหงายการ์ดจักระของคุณทั้งหมด"}],"sp":null},"N-013":{"id":"N-013","num":"N-013","r":"SR","ty":"ตัวละคร","n":"Itachi Uchiha","dmg":2,"pwr":8,"hp":8,"life":null,"tr":["ไฟ","คาถาลวงตา","ตระกูลอุจิวะ","แสงอุษา"],"sk":[{"l":[["On Summon","เมื่ออัญเชิญ"]],"t":"เลือกลีดเดอร์หรือตัวละคร 1 ใบ: เปิดดูการ์ดใบบนสุดของเด็คคุณ หากการ์ดที่เปิดมีเผ่า {ตระกูลอุจิวะ} การ์ดที่เลือกจะไม่สามารถโจมตีได้ในเทิร์นถัดไปของฝ่ายตรงข้าม"}],"sp":null},"N-014":{"id":"N-014","num":"N-014","r":"SR","ty":"ตัวละคร EX","n":"Sasuke Uchiha","dmg":3,"pwr":10,"hp":11,"life":null,"tr":["ไฟ","สายฟ้า","ตระกูลอุจิวะ","กลุ่มทากะ"],"sk":[{"l":[],"t":"ไม่สามารถอัญเชิญตามปกติได้"},{"l":[["Summon Requirements","เงื่อนไขอัญเชิญ"]],"t":"ส่งตัวละครของคุณ 1 ใบ และตัวละครเผ่า {กลุ่มทากะ} ของคุณ 1 ใบลงแทรช"},{"l":[["Rush","จู่โจมไว"]],"t":"(การ์ดใบนี้สามารถโจมตีในเทิร์นที่ถูกอัญเชิญได้)"},{"l":[["On Summon","เมื่ออัญเชิญ"]],"t":"เลือกตัวละคร 1 ใบ: เคโอการ์ดที่เลือก"}],"sp":null},"N-015":{"id":"N-015","num":"N-015","r":"R","ty":"ตัวละคร","n":"Sasuke Uchiha","dmg":1,"pwr":4,"hp":5,"life":null,"tr":["สายฟ้า","ตระกูลอุจิวะ"],"sk":[],"sp":{"c":2,"n":"พันปักษา (Chidori)","tm":["During Your Main","ระหว่างเมนเฟสของคุณ"],"t":"เคโอตัวละครทั้งหมด"}},"N-016":{"id":"N-016","num":"N-016","r":"R","ty":"ตัวละคร","n":"Shisui Uchiha","dmg":1,"pwr":5,"hp":6,"life":null,"tr":["คาถาลวงตา","ตระกูลอุจิวะ","หมู่บ้านโคโนฮะ"],"sk":[],"sp":{"c":1,"n":"เทพต่างสวรรค์ (Koto Amatsukami)","tm":["Support Activated","เมื่อซัพพอร์ตทำงาน"],"t":"ยกเลิกผลของการ์ดใบนั้น จากนั้นตั้งแต่เทิร์นนี้จนจบเอนด์เฟสของเทิร์นถัดไปของคุณ คุณจะไม่สามารถหงายการ์ดจักระได้"}},"N-019":{"id":"N-019","num":"N-019","r":"","ty":"ตัวละคร","n":"Jugo","dmg":2,"pwr":9,"hp":7,"life":null,"tr":["พิเศษ","กลุ่มทากะ"],"sk":[{"l":[["When Attacking","เมื่อโจมตี"]],"t":"เปิดดูการ์ดใบบนสุดของเด็คคุณ หากเป็นการ์ด [Sasuke Uchiha] หรือเผ่า {กลุ่มทากะ} ที่ไม่ใช่ตัวละคร EX ให้อัญเชิญการ์ดใบนั้น"}],"sp":null},"N-021":{"id":"N-021","num":"N-021","r":"","ty":"ตัวละคร","n":"Suigetsu Hozuki","dmg":1,"pwr":5,"hp":5,"life":null,"tr":["น้ำ","กลุ่มทากะ"],"sk":[],"sp":{"c":1,"n":"คาถาแปลงร่างเป็นน้ำ","tm":["Quick","ฉับไว"],"t":"เลือกตัวละคร 1 ใบ: อัญเชิญการ์ดใบนี้ และการ์ดที่เลือกจะไม่ได้รับผลจากซัพพอร์ตของฝ่ายตรงข้ามในเทิร์นนี้"}},"N-022":{"id":"N-022","num":"N-022","r":"R","ty":"ตัวละคร EX","n":"Manda","dmg":2,"pwr":8,"hp":10,"life":null,"tr":["พิเศษ","งู"],"sk":[{"l":[],"t":"ไม่สามารถอัญเชิญตามปกติได้"},{"l":[["Summon Requirements","เงื่อนไขอัญเชิญ"]],"t":"ส่งตัวละครของคุณ 1 ใบลงแทรช"},{"l":[["On Summon","เมื่ออัญเชิญ"]],"t":"เปิดดูการ์ดใบบนสุดของเด็คคุณ หากเป็นตัวละครที่ไม่ใช่ EX ให้อัญเชิญการ์ดใบนั้น"}],"sp":null},"K-039":{"id":"K-039","num":"K-039","r":"","ty":"ตัวละคร","n":"Kakashi Hatake","dmg":1,"pwr":7,"hp":4,"life":null,"tr":["สายฟ้า","หมู่บ้านโคโนฮะ","ทีม 7"],"sk":[],"sp":{"c":1,"n":"ตัดสายฟ้า (Lightning Blade)","tm":["Support Activated","เมื่อซัพพอร์ตทำงาน"],"t":"ยกเลิกผลของการ์ดใบนั้น จากนั้นลดไลฟ์ของคุณลง 2"}},"N-naruto-ex":{"id":"N-naruto-ex","num":"","r":"","ty":"ตัวละคร EX","n":"Naruto Uzumaki","dmg":3,"pwr":11,"hp":10,"life":null,"tr":["ลม","พลังสถิตร่าง","หมู่บ้านโคโนฮะ","ทีม 7"],"sk":[{"l":[],"t":"ไม่สามารถอัญเชิญตามปกติได้"},{"l":[["Summon Requirements","เงื่อนไขอัญเชิญ"]],"t":"ส่งตัวละครของคุณ 1 ใบ และตัวละครของคุณที่มีพลัง 10 ขึ้นไปอีก 1 ใบลงแทรช"},{"l":[["Rush","จู่โจมไว"]],"t":"(การ์ดใบนี้สามารถโจมตีในเทิร์นที่ถูกอัญเชิญได้)"},{"l":[["On Summon","เมื่ออัญเชิญ"]],"t":"อัญเชิญ [Naruto Uzumaki] สูงสุด 1 ใบจากเด็คหรือแทรชของคุณโดยยกเลิกเอฟเฟกต์ของการ์ดใบนั้น"}],"sp":null},"N-choji":{"id":"N-choji","num":"","r":"R","ty":"ตัวละคร","n":"Choji Akimichi","dmg":1,"pwr":7,"hp":3,"life":null,"tr":["กระบวนท่า","หมู่บ้านโคโนฮะ","ทีม 10"],"sk":[],"sp":{"c":1,"n":"คาถาขยายร่าง","tm":["Quick","ฉับไว"],"t":"เลือกตัวละคร 1 ใบ: อัญเชิญการ์ดใบนี้ และพลังของการ์ดที่เลือกจะเพิ่มขึ้นเป็น 2 เท่าในเทิร์นนี้"}},"N-hinata":{"id":"N-hinata","num":"","r":"","ty":"ตัวละคร","n":"Hinata Hyuga","dmg":1,"pwr":5,"hp":5,"life":null,"tr":["ตระกูลฮิวงะ","หมู่บ้านโคโนฮะ","ทีม 8"],"sk":[],"sp":{"c":1,"n":"มวยอ่อน ฝ่ามือว่างแปดทิศ","tm":["During Opponents Attack","ระหว่างที่ฝ่ายตรงข้ามโจมตี"],"t":"เลือกตัวละครที่ไม่ใช่ EX 1 ใบ: เคโอการ์ดที่เลือก"}},"N-orochimaru":{"id":"N-orochimaru","num":"","r":"SR","ty":"ตัวละคร","n":"Orochimaru","dmg":1,"pwr":4,"hp":7,"life":null,"tr":["พิเศษ","สามนินจาในตำนาน","หมู่บ้านโอโตะ"],"sk":[],"sp":{"c":2,"n":"หัตถ์อสรพิษซ่อนเงา","tm":["During Your Opponent's Attack","ระหว่างที่ฝ่ายตรงข้ามโจมตี"],"t":"เลือกตัวละครที่เรสต์อยู่สูงสุด 2 ใบ: เคโอการ์ดที่เลือก"}},"N-sakura":{"id":"N-sakura","num":"","r":"R","ty":"ตัวละคร","n":"Sakura Haruno","dmg":1,"pwr":6,"hp":4,"life":null,"tr":["กระบวนท่า","หมู่บ้านโคโนฮะ","ทีม 7"],"sk":[],"sp":{"c":1,"n":"ชานนาโร่! (Cha!)","tm":["During Your Opponent's Attack","ระหว่างที่ฝ่ายตรงข้ามโจมตี"],"t":"เลือกตัวละคร 1 ใบ: นำการ์ดที่เลือกกลับขึ้นมือเจ้าของ"}},"N-reveal-01":{"id":"N-reveal-01","num":"","r":"","ty":"ตัวละคร","n":"Orochimaru","dmg":3,"pwr":6,"hp":6,"life":null,"tr":["พิเศษ","สามนินจาในตำนาน","หมู่บ้านโอโตะ"],"sk":[],"sp":null},"N-reveal-02":{"id":"N-reveal-02","num":"","r":"","ty":"ตัวละคร","n":"Boruto Uzumaki","dmg":3,"pwr":6,"hp":6,"life":null,"tr":["สายฟ้า","หมู่บ้านโคโนฮะ"],"sk":[],"sp":null},"N-reveal-03":{"id":"N-reveal-03","num":"","r":"","ty":"ตัวละคร","n":"Sasuke Uchiha","dmg":3,"pwr":6,"hp":6,"life":null,"tr":["พิเศษ","หมู่บ้านโคโนฮะ"],"sk":[],"sp":null},"N-reveal-04":{"id":"N-reveal-04","num":"","r":"","ty":"ตัวละคร","n":"Naruto Uzumaki","dmg":3,"pwr":6,"hp":6,"life":null,"tr":["พิเศษ","หมู่บ้านโคโนฮะ"],"sk":[],"sp":null},"N-reveal-05":{"id":"N-reveal-05","num":"","r":"","ty":"ตัวละคร","n":"Jiraiya","dmg":3,"pwr":6,"hp":6,"life":null,"tr":["พิเศษ","หมู่บ้านโคโนฮะ"],"sk":[],"sp":null},"N-reveal-06":{"id":"N-reveal-06","num":"","r":"","ty":"ตัวละคร","n":"Itachi Uchiha","dmg":3,"pwr":6,"hp":6,"life":null,"tr":["พิเศษ","องค์กรแสงอุษา"],"sk":[],"sp":null},"N-reveal-07":{"id":"N-reveal-07","num":"","r":"","ty":"ตัวละคร","n":"Sasuke Uchiha","dmg":3,"pwr":6,"hp":6,"life":null,"tr":["สายฟ้า","กลุ่มทากะ"],"sk":[],"sp":null},"N-reveal-08":{"id":"N-reveal-08","num":"","r":"","ty":"ตัวละคร","n":"Naruto Uzumaki","dmg":3,"pwr":6,"hp":6,"life":null,"tr":["ลม","หมู่บ้านโคโนฮะ"],"sk":[],"sp":null},"N-reveal-09":{"id":"N-reveal-09","num":"","r":"","ty":"ตัวละคร","n":"Sakura Haruno","dmg":3,"pwr":6,"hp":6,"life":null,"tr":["พิเศษ","หมู่บ้านโคโนฮะ"],"sk":[],"sp":null},"N-reveal-10":{"id":"N-reveal-10","num":"","r":"","ty":"ตัวละคร","n":"Tsunade","dmg":3,"pwr":6,"hp":6,"life":null,"tr":["พิเศษ","หมู่บ้านโคโนฮะ"],"sk":[],"sp":null},"C-001":{"id":"C-001","num":"C-001","r":"","ty":"การ์ดจักระ","n":"Chakra Card","dmg":null,"pwr":null,"hp":null,"life":null,"tr":[],"sk":[{"l":[],"t":"เมื่อใช้จักระ ให้คว่ำการ์ดใบนี้ลง"}],"sp":null},"CP-001":{"id":"CP-001","num":"CP-001","r":"","ty":"การ์ดจักระ","n":"Chakra Card","dmg":null,"pwr":null,"hp":null,"life":null,"tr":[],"sk":[{"l":[],"t":"เมื่อใช้จักระ ให้คว่ำการ์ดใบนี้ลง"}],"sp":null},"S-001":{"id":"S-001","num":"S-001","r":"","ty":"การ์ดอัญเชิญ","n":"Summon Card","dmg":null,"pwr":null,"hp":null,"life":null,"tr":[],"sk":[{"l":[],"t":"คุณสามารถเรสต์การ์ดใบนี้เพื่ออัญเชิญการ์ดตัวละครได้"}],"sp":null},"C-002":{"id":"C-002","num":"C-002","r":"","ty":"การ์ดจักระ","n":"Chakra Card","dmg":null,"pwr":null,"hp":null,"life":null,"tr":[],"sk":[{"l":[],"t":"เมื่อใช้จักระ ให้คว่ำการ์ดใบนี้ลง"}],"sp":null},"C-003":{"id":"C-003","num":"C-003","r":"","ty":"การ์ดจักระ","n":"Chakra Card","dmg":null,"pwr":null,"hp":null,"life":null,"tr":[],"sk":[{"l":[],"t":"เมื่อใช้จักระ ให้คว่ำการ์ดใบนี้ลง"}],"sp":null},"C-004":{"id":"C-004","num":"C-004","r":"","ty":"การ์ดจักระ","n":"Chakra Card","dmg":null,"pwr":null,"hp":null,"life":null,"tr":[],"sk":[{"l":[],"t":"เมื่อใช้จักระ ให้คว่ำการ์ดใบนี้ลง"}],"sp":null},"C-005":{"id":"C-005","num":"C-005","r":"","ty":"การ์ดจักระ","n":"Chakra Card","dmg":null,"pwr":null,"hp":null,"life":null,"tr":[],"sk":[{"l":[],"t":"เมื่อใช้จักระ ให้คว่ำการ์ดใบนี้ลง"}],"sp":null},"CP-001-yankees":{"id":"CP-001-yankees","num":"CP-001","r":"","ty":"การ์ดจักระ","n":"Chakra Card","dmg":null,"pwr":null,"hp":null,"life":null,"tr":[],"sk":[{"l":[],"t":"เมื่อใช้จักระ ให้คว่ำการ์ดใบนี้ลง"}],"sp":null},"S-001-illustrated":{"id":"S-001-illustrated","num":"S-001","r":"","ty":"การ์ดอัญเชิญ","n":"Summon Card","dmg":null,"pwr":null,"hp":null,"life":null,"tr":[],"sk":[{"l":[],"t":"คุณสามารถเรสต์การ์ดใบนี้เพื่ออัญเชิญการ์ดตัวละครได้"}],"sp":null}},"byStem":{"N-001":"N-001","N-004":"N-004","N-005":"N-005","N-006":"N-006","N-007":"N-007","N-008":"N-008","N-010":"N-010","N-011":"N-011","N-012":"N-012","N-013":"N-013","N-014":"N-014","N-015":"N-015","N-016":"N-016","N-019":"N-019","N-021":"N-021","N-022":"N-022","K-039":"K-039","N-naruto-ex":"N-naruto-ex","N-choji":"N-choji","N-hinata":"N-hinata","N-orochimaru":"N-orochimaru","N-sakura":"N-sakura","card01":"N-reveal-01","N-reveal-01":"N-reveal-01","card02":"N-reveal-02","N-reveal-02":"N-reveal-02","card03":"N-reveal-03","N-reveal-03":"N-reveal-03","card04":"N-reveal-04","N-reveal-04":"N-reveal-04","card05":"N-reveal-05","N-reveal-05":"N-reveal-05","card06":"N-reveal-06","N-reveal-06":"N-reveal-06","card07":"N-reveal-07","N-reveal-07":"N-reveal-07","card08":"N-reveal-08","N-reveal-08":"N-reveal-08","card09":"N-reveal-09","N-reveal-09":"N-reveal-09","card10":"N-reveal-10","N-reveal-10":"N-reveal-10","C-001":"C-001","CP-001":"CP-001","S-001":"S-001","C-002":"C-002","C-003":"C-003","C-004":"C-004","C-005":"C-005","CP-001-yankees":"CP-001-yankees","S-001-illustrated":"S-001-illustrated"}};
  const STORE_KEY = "naruto_th_prefs_v1";

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return Object.assign({ on: true, pop: "auto" }, JSON.parse(raw));
    } catch (_) {}
    return { on: true, pop: "auto" };
  }
  function savePrefs() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(prefs));
    } catch (_) {}
  }

  const prefs = loadPrefs();

  function tagKind(enLabel) {
    const s = (enLabel || "").toLowerCase();
    if (s.includes("once per turn")) return "once";
    if (s.includes("recovery")) return "recovery";
    if (s.includes("requirement")) return "req";
    if (s.includes("rush") || s.includes("quick")) return "kw";
    return "trigger";
  }

  function extractStemFromSrc(src) {
    if (!src) return null;
    let s = src;
    try {
      s = decodeURIComponent(src);
    } catch (_) {}
    const m = s.match(/\/images\/cards\/[^/]+\/([^/?#&]+)\.webp/i);
    if (!m) return null;
    return m[1];
  }

  function findCardFromElement(el) {
    if (!el) return null;
    const img = el.tagName === "IMG" ? el : el.querySelector && el.querySelector("img");
    if (img) {
      const stem = extractStemFromSrc(img.getAttribute("src") || img.currentSrc || "");
      if (stem && DATA.byStem[stem]) return DATA.cards[DATA.byStem[stem]];
    }
    const link = el.closest && el.closest('a[href*="/collection/"]');
    if (link) {
      const m = (link.getAttribute("href") || "").match(/\/collection\/([^/?#]+)/);
      if (m && DATA.byStem[m[1]]) return DATA.cards[DATA.byStem[m[1]]];
    }
    return null;
  }

  function findCardFromPath() {
    const m = location.pathname.match(/\/collection\/([^/?#]+)/);
    if (m && DATA.byStem[m[1]]) return DATA.cards[DATA.byStem[m[1]]];
    return null;
  }

  function injectStyles() {
    if (document.getElementById("nth-style")) return;
    const st = document.createElement("style");
    st.id = "nth-style";
    st.textContent = `
      .nth-box {
        font-family: "Leelawadee UI", "Noto Sans Thai", "Sarabun", system-ui, sans-serif;
        color: #f3f1ee;
        line-height: 1.5;
        font-size: 13.5px;
      }
      .nth-traits {
        color: #d6c7b2;
        font-size: 12px;
        margin: 0 0 8px 0;
        padding-bottom: 6px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }
      .nth-skill {
        margin: 0 0 8px 0;
        word-break: keep-all;
      }
      .nth-skill:last-of-type { margin-bottom: 4px; }
      .nth-tag {
        display: inline-block;
        padding: 1px 6px;
        margin-right: 5px;
        margin-bottom: 2px;
        border-radius: 3px;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.2px;
        vertical-align: 1px;
      }
      .nth-tag.is-trigger { background: #c23b2b; color: #fff; }
      .nth-tag.is-once { background: #6b46c1; color: #fff; }
      .nth-tag.is-recovery { background: #c9861a; color: #16120e; }
      .nth-tag.is-req { background: #2c6e8f; color: #fff; }
      .nth-tag.is-kw { background: #2e8555; color: #fff; }
      .nth-sup {
        margin-top: 8px;
        padding: 8px 10px;
        border-radius: 6px;
        background: rgba(232, 122, 36, 0.12);
        border: 1px solid rgba(232, 122, 36, 0.35);
      }
      .nth-sup-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        margin-bottom: 3px;
        font-size: 11px;
        font-weight: 700;
        color: #f59e42;
        text-transform: uppercase;
      }
      .nth-chakra {
        background: rgba(245, 158, 66, 0.2);
        border: 1px solid rgba(245, 158, 66, 0.5);
        color: #ffd08a;
        padding: 1px 6px;
        border-radius: 999px;
        font-size: 11px;
      }
      .nth-sup-name {
        font-weight: 700;
        font-size: 13.5px;
        color: #fff;
        margin-bottom: 5px;
      }
      .nth-empty {
        color: #9e978e;
        font-size: 12.5px;
        font-style: italic;
      }
      .nth-credit {
        margin-top: 6px;
        text-align: right;
        font-size: 10px;
        color: rgba(255, 255, 255, 0.35);
      }
      /* Hide original English skills/support cleanly when Thai box is active */
      html.nth-on .nth-has-th > .card-inspector-skill,
      html.nth-on .nth-has-th > .card-inspector-support,
      html.nth-on .nth-has-th-detail > .card-detail-skill,
      html.nth-on .nth-has-th-detail > .card-detail-support {
        display: none !important;
      }
      html:not(.nth-on) .nth-box {
        display: none !important;
      }

      /* Card image overlay (OPlayTCG-style Thai text box drawn on large card images >= 180px) */
      .nth-ov {
        position: fixed;
        top: 0;
        left: 0;
        width: 480px;
        height: 671px;
        transform-origin: 0 0;
        pointer-events: none;
        z-index: 2147483635;
        overflow: hidden;
        font-family: "Leelawadee UI", "Noto Sans Thai", "Sarabun", system-ui, sans-serif;
      }
      html:not(.nth-on) .nth-ov {
        display: none !important;
      }
      .nth-ov-box {
        position: absolute;
        left: 18px;
        right: 26px;
        bottom: 90px;
        padding: 9px 11px 13px;
        border-radius: 7px;
        background: rgba(250, 245, 233, 0.96);
        border: 2px solid #2a1f16;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.45);
        color: #1a1410;
        line-height: 1.38;
        box-sizing: border-box;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        justify-content: center;
      }
      .nth-ov-box.is-support {
        background: rgba(22, 19, 24, 0.96);
        border-color: #e87a24;
        color: #f5f2ed;
        padding: 8px 11px 12px;
      }
      .nth-ov-box.is-bar {
        left: 14px;
        right: 92px;
        bottom: 10px;
        padding: 3px 8px;
        border-radius: 4px;
        background: rgba(26, 26, 28, 0.95);
        border: 1px solid rgba(255, 255, 255, 0.25);
        color: #f5f2ed;
      }
      .nth-ov-line {
        margin: 0 0 5px 0;
        word-break: keep-all;
      }
      .nth-ov-line:last-of-type { margin-bottom: 0; }
      .nth-ov-tag {
        display: inline-block;
        padding: 1px 6px;
        margin-right: 5px;
        border-radius: 3px;
        font-size: 0.82em;
        font-weight: 700;
        vertical-align: 1px;
      }
      .nth-ov-tag.is-trigger { background: #c23b2b; color: #fff; }
      .nth-ov-tag.is-once { background: #6b46c1; color: #fff; }
      .nth-ov-tag.is-recovery { background: #d4921c; color: #16120e; }
      .nth-ov-tag.is-req { background: #226688; color: #fff; }
      .nth-ov-tag.is-kw { background: #267a4d; color: #fff; }
      .nth-ov-sup-head {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 4px;
        font-size: 0.85em;
        font-weight: 700;
        color: #ffb85c;
      }
      .nth-ov-sup-cost {
        background: #e87a24;
        color: #16110c;
        padding: 0 7px;
        border-radius: 999px;
        font-weight: 800;
      }
      .nth-ov-sup-name {
        color: #fff;
        font-weight: 700;
        font-size: 1.04em;
      }
      .nth-ov-credit {
        position: absolute;
        right: 7px;
        bottom: 2px;
        font-size: 10px;
        font-weight: 700;
        opacity: 0.45;
      }

      /* Magnifier clip container (tracks .card-magnifier 3x zoom lens) */
      .nth-mag-clip {
        position: fixed;
        pointer-events: none;
        overflow: hidden;
        z-index: 2147483636;
      }
      html:not(.nth-on) .nth-mag-clip {
        display: none !important;
      }
      .nth-mag-clip > .nth-ov {
        position: absolute;
        z-index: 1;
      }

      /* Floating hover popup */
      #nth-tip {
        position: fixed;
        z-index: 2147483640;
        max-width: 330px;
        min-width: 220px;
        padding: 10px 12px;
        border-radius: 8px;
        background: rgba(24, 21, 28, 0.96);
        border: 1px solid rgba(245, 158, 66, 0.55);
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.55);
        pointer-events: none;
        display: none;
        font-family: "Leelawadee UI", "Noto Sans Thai", "Sarabun", system-ui, sans-serif;
        color: #f3f1ee;
      }
      .nth-tip-head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 4px;
      }
      .nth-tip-name { font-weight: 700; font-size: 14px; color: #fff; }
      .nth-tip-meta { font-size: 11px; color: #f59e42; white-space: nowrap; }
      .nth-tip-stats {
        display: flex;
        gap: 8px;
        font-size: 11.5px;
        color: #d6c7b2;
        margin-bottom: 6px;
      }
      .nth-tip-stats b { color: #fff; }

      /* Floating toggle button */
      #nth-fab {
        position: fixed;
        right: 12px;
        bottom: 12px;
        z-index: 2147483641;
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 6px 11px;
        border-radius: 999px;
        border: 1px solid rgba(245, 158, 66, 0.65);
        background: rgba(28, 24, 32, 0.92);
        color: #ffd08a;
        font-family: "Leelawadee UI", "Noto Sans Thai", system-ui, sans-serif;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.4);
        user-select: none;
      }
      #nth-fab:hover { background: rgba(45, 36, 48, 0.98); }
      #nth-fab.is-off {
        border-color: rgba(255, 255, 255, 0.25);
        color: #9e978e;
      }
      #nth-toast {
        position: fixed;
        left: 50%;
        bottom: 20px;
        transform: translateX(-50%);
        z-index: 2147483642;
        padding: 7px 14px;
        border-radius: 999px;
        background: rgba(28, 24, 32, 0.95);
        border: 1px solid rgba(245, 158, 66, 0.6);
        color: #ffd08a;
        font-family: "Leelawadee UI", "Noto Sans Thai", system-ui, sans-serif;
        font-size: 12.5px;
        font-weight: 600;
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.2s;
      }
    `;
    document.head.appendChild(st);
  }

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function renderThaiContent(card, opts) {
    const wrap = el("div", "nth-box");
    wrap.dataset.nthCard = card.id;

    if (opts && opts.showTraits && card.tr && card.tr.length) {
      wrap.appendChild(el("div", "nth-traits", "เผ่า: " + card.tr.join(" / ")));
    }

    const hasSkills = card.sk && card.sk.length > 0;
    const hasSupport = !!card.sp;

    if (hasSkills) {
      for (const s of card.sk) {
        const p = el("p", "nth-skill");
        for (const pair of s.l || []) {
          p.appendChild(el("span", "nth-tag is-" + tagKind(pair[0]), pair[1]));
        }
        p.appendChild(document.createTextNode(s.t || ""));
        wrap.appendChild(p);
      }
    }

    if (hasSupport) {
      const sp = card.sp;
      const box = el("div", "nth-sup");
      const head = el("div", "nth-sup-head");
      head.appendChild(el("span", "", "ซัพพอร์ต"));
      if (sp.c !== null && sp.c !== undefined) {
        head.appendChild(el("span", "nth-chakra", "จักระ " + sp.c));
      }
      box.appendChild(head);
      if (sp.n) box.appendChild(el("div", "nth-sup-name", sp.n));
      const p = el("p", "nth-skill");
      if (sp.tm) {
        p.appendChild(el("span", "nth-tag is-" + tagKind(sp.tm[0]), sp.tm[1]));
      }
      p.appendChild(document.createTextNode(sp.t || ""));
      box.appendChild(p);
      wrap.appendChild(box);
    }

    if (!hasSkills && !hasSupport) {
      wrap.appendChild(el("div", "nth-empty", "การ์ดใบนี้ไม่มีเอฟเฟกต์"));
    }

    if (DATA.credit) {
      wrap.appendChild(el("div", "nth-credit", "แปลไทยโดย " + DATA.credit));
    }
    return wrap;
  }

  function syncInspector() {
    const asides = document.querySelectorAll("aside.card-inspector");
    for (const aside of asides) {
      const scroll = aside.querySelector(".card-inspector-scroll");
      if (!scroll) continue;
      const card = findCardFromElement(aside);
      const existing = scroll.querySelector(":scope > .nth-box");
      if (!card) {
        if (existing) existing.remove();
        scroll.classList.remove("nth-has-th");
        continue;
      }
      if (existing && existing.dataset.nthCard === card.id) {
        scroll.classList.add("nth-has-th");
        continue;
      }
      if (existing) existing.remove();
      const box = renderThaiContent(card, { showTraits: true });
      scroll.insertBefore(box, scroll.firstChild);
      scroll.classList.add("nth-has-th");
    }
  }

  function syncCollectionDetail() {
    const infos = document.querySelectorAll(".card-detail-info");
    if (!infos.length) return;
    const card =
      findCardFromPath() ||
      findCardFromElement(document.querySelector(".card-detail-art") || document.body);
    for (const info of infos) {
      const existing = info.querySelector(":scope > .nth-box");
      if (!card) {
        if (existing) existing.remove();
        info.classList.remove("nth-has-th-detail");
        continue;
      }
      if (existing && existing.dataset.nthCard === card.id) {
        info.classList.add("nth-has-th-detail");
        continue;
      }
      if (existing) existing.remove();

      const box = renderThaiContent(card, { showTraits: true });
      box.style.marginTop = "12px";
      const firstSkill = info.querySelector(":scope > .card-detail-skill, :scope > .card-detail-support");
      if (firstSkill) {
        info.insertBefore(box, firstSkill);
      } else {
        info.appendChild(box);
      }
      info.classList.add("nth-has-th-detail");
    }
  }

  // --- Card Image Overlay (draw Thai text box directly over large card images >= 180px) ---
  const OV_W = 480;
  const OV_H = 671;
  const OV_MIN_W = 180;
  const ovMap = new Map(); // img -> { el, cardId }

  function hasTranslatableEffect(card) {
    return (card.sk && card.sk.length > 0) || !!card.sp;
  }

  function buildOverlayElement(card) {
    const root = el("div", "nth-ov");
    root.dataset.nthCard = card.id;

    const isBar = card.ty === "การ์ดจักระ" || card.ty === "การ์ดอัญเชิญ";
    const isSup = !!card.sp && (!card.sk || card.sk.length === 0);
    const box = el("div", "nth-ov-box" + (isBar ? " is-bar" : isSup ? " is-support" : ""));

    // Choose vertical bounds (in 480x671 reference coordinates) to cover English text cleanly
    let topPx;
    if (isBar) {
      topPx = 632; // bottom bar for Chakra / Summon cards
    } else if (isSup) {
      topPx = 474; // 70.6% .. 86.6% (Support bar + CHAKRA cost)
    } else if ((card.sk || []).length >= 2) {
      topPx = 420; // 62.6% .. 86.6% (Leaders, EX Characters with multiple skills)
    } else {
      topPx = 430; // 64.1% .. 86.6% (Single-skill Characters like Minato/Itachi/Ino/Jugo)
    }
    box.style.top = topPx + "px";

    if (isBar) {
      const p = el("p", "nth-ov-line");
      p.textContent = (card.sk && card.sk[0] && card.sk[0].t) || "";
      box.appendChild(p);
    } else if (isSup) {
      const sp = card.sp;
      const head = el("div", "nth-ov-sup-head");
      head.appendChild(el("span", "", "ซัพพอร์ต"));
      if (sp.c !== null && sp.c !== undefined) {
        head.appendChild(el("span", "nth-ov-sup-cost", "จักระ " + sp.c));
      }
      if (sp.n) head.appendChild(el("span", "nth-ov-sup-name", sp.n));
      box.appendChild(head);

      const p = el("p", "nth-ov-line");
      if (sp.tm) {
        p.appendChild(el("span", "nth-ov-tag is-" + tagKind(sp.tm[0]), sp.tm[1]));
      }
      p.appendChild(document.createTextNode(sp.t || ""));
      box.appendChild(p);
    } else {
      for (const s of card.sk || []) {
        const p = el("p", "nth-ov-line");
        for (const pair of s.l || []) {
          p.appendChild(el("span", "nth-ov-tag is-" + tagKind(pair[0]), pair[1]));
        }
        p.appendChild(document.createTextNode(s.t || ""));
        box.appendChild(p);
      }
    }

    if (!isBar && DATA.credit) {
      box.appendChild(el("span", "nth-ov-credit", DATA.credit));
    }

    root.appendChild(box);
    return { root, box, maxFont: isBar ? 13 : isSup ? 16.5 : 16, minFont: isBar ? 10 : 11 };
  }

  function fitOverlayFont(box, maxFont, minFont) {
    if (!box || !box.scrollHeight || !box.clientHeight) {
      box.style.fontSize = maxFont + "px";
      return;
    }
    for (let sz = maxFont; sz >= minFont; sz -= 0.5) {
      box.style.fontSize = sz + "px";
      if (box.scrollHeight <= box.clientHeight + 1) break;
    }
  }

  let magEntry = null; // { clip, root, cardId }

  function clearMagnifierOverlay() {
    if (magEntry && magEntry.clip.parentNode) magEntry.clip.remove();
    magEntry = null;
  }

  function syncMagnifierOverlay() {
    if (!prefs.on) {
      clearMagnifierOverlay();
      return;
    }
    const mag = document.querySelector(".card-magnifier");
    if (!mag || !mag.getBoundingClientRect) {
      clearMagnifierOverlay();
      return;
    }
    const bgImg = (mag.style && mag.style.backgroundImage) || "";
    const stem = extractStemFromSrc(bgImg);
    const card = stem && DATA.byStem[stem] ? DATA.cards[DATA.byStem[stem]] : null;
    if (!card || !hasTranslatableEffect(card)) {
      clearMagnifierOverlay();
      return;
    }
    const szMatch = ((mag.style && mag.style.backgroundSize) || "").match(/(-?[\d.]+)px\s+(-?[\d.]+)px/);
    const posMatch = ((mag.style && mag.style.backgroundPosition) || "").match(/(-?[\d.]+)px\s+(-?[\d.]+)px/);
    if (!szMatch || !posMatch) {
      clearMagnifierOverlay();
      return;
    }
    const bw = parseFloat(szMatch[1]);
    const bh = parseFloat(szMatch[2]);
    const px = parseFloat(posMatch[1]);
    const py = parseFloat(posMatch[2]);
    const mr = mag.getBoundingClientRect();
    if (mr.width < 40 || mr.height < 40 || bw < 100 || bh < 100) {
      clearMagnifierOverlay();
      return;
    }

    if (!magEntry || magEntry.cardId !== card.id) {
      clearMagnifierOverlay();
      const clip = el("div", "nth-mag-clip");
      const built = buildOverlayElement(card);
      clip.appendChild(built.root);
      document.body.appendChild(clip);
      fitOverlayFont(built.box, built.maxFont, built.minFont);
      magEntry = { clip, root: built.root, cardId: card.id };
    }

    magEntry.clip.style.left = mr.left.toFixed(1) + "px";
    magEntry.clip.style.top = mr.top.toFixed(1) + "px";
    magEntry.clip.style.width = mr.width.toFixed(1) + "px";
    magEntry.clip.style.height = mr.height.toFixed(1) + "px";
    magEntry.root.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) scale(${(bw / OV_W).toFixed(4)}, ${(bh / OV_H).toFixed(4)})`;
  }

  function clearAllOverlays() {
    for (const entry of ovMap.values()) {
      if (entry.root.parentNode) entry.root.remove();
    }
    ovMap.clear();
    clearMagnifierOverlay();
  }

  function syncCardOverlays() {
    if (!prefs.on) {
      if (ovMap.size || magEntry) clearAllOverlays();
      return;
    }
    const imgs = document.querySelectorAll("img");
    const seen = new Set();
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    for (const img of imgs) {
      const card = findCardFromElement(img);
      if (!card || !hasTranslatableEffect(card)) continue;
      if (!img.getBoundingClientRect) continue;
      const r = img.getBoundingClientRect();
      if (r.width < OV_MIN_W || r.height < OV_MIN_W) continue;
      if (r.bottom <= 0 || r.top >= vh || r.right <= 0 || r.left >= vw) continue;

      seen.add(img);
      let entry = ovMap.get(img);
      if (!entry || entry.cardId !== card.id) {
        if (entry && entry.root.parentNode) entry.root.remove();
        const built = buildOverlayElement(card);
        document.body.appendChild(built.root);
        fitOverlayFont(built.box, built.maxFont, built.minFont);
        entry = { root: built.root, box: built.box, cardId: card.id };
        ovMap.set(img, entry);
      }

      const sx = r.width / OV_W;
      const sy = r.height / OV_H;
      entry.root.style.transform = `translate3d(${r.left.toFixed(1)}px, ${r.top.toFixed(1)}px, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
      entry.root.style.display = "block";
    }

    for (const [img, entry] of ovMap.entries()) {
      if (!seen.has(img)) {
        if (entry.root.parentNode) entry.root.remove();
        ovMap.delete(img);
      }
    }

    syncMagnifierOverlay();
  }

  // Hover popup for collection / deck-builder (or anywhere when Alt+P forced on)
  let tipEl = null;
  let lastTipCardId = null;

  function ensureTip() {
    if (!tipEl) {
      tipEl = el("div");
      tipEl.id = "nth-tip";
      document.body.appendChild(tipEl);
    }
    return tipEl;
  }

  function popupEnabledHere() {
    if (!prefs.on) return false;
    if (prefs.pop === true) return true;
    if (prefs.pop === false) return false;
    // "auto": show hover popup outside /play (since /play already has the right-hand inspector)
    return !/\/play(\/|$)/.test(location.pathname);
  }

  function hideTip() {
    if (tipEl) tipEl.style.display = "none";
    lastTipCardId = null;
  }

  function showTipForCard(card, x, y) {
    const tip = ensureTip();
    if (lastTipCardId !== card.id) {
      tip.textContent = "";
      const head = el("div", "nth-tip-head");
      head.appendChild(el("div", "nth-tip-name", card.n + (card.num ? " " + card.num : "")));
      head.appendChild(el("div", "nth-tip-meta", card.ty + (card.r ? " / " + card.r : "")));
      tip.appendChild(head);

      const statParts = [];
      if (card.dmg !== null && card.dmg !== undefined) statParts.push(["ดาเมจ", card.dmg]);
      if (card.pwr !== null && card.pwr !== undefined) statParts.push(["พลัง", card.pwr]);
      if (card.life !== null && card.life !== undefined) statParts.push(["ไลฟ์", card.life]);
      else if (card.hp !== null && card.hp !== undefined) statParts.push(["พลังชีวิต", card.hp]);
      if (statParts.length) {
        const st = el("div", "nth-tip-stats");
        for (const [k, v] of statParts) {
          const sp = el("span");
          sp.appendChild(document.createTextNode(k + " "));
          sp.appendChild(el("b", "", String(v)));
          st.appendChild(sp);
        }
        tip.appendChild(st);
      }

      tip.appendChild(renderThaiContent(card, { showTraits: true }));
      lastTipCardId = card.id;
    }

    tip.style.display = "block";
    const pad = 14;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rect = tip.getBoundingClientRect();
    let left = x + pad;
    let top = y + pad;
    if (left + rect.width > vw - 8) left = Math.max(8, x - rect.width - pad);
    if (top + rect.height > vh - 8) top = Math.max(8, y - rect.height - pad);
    tip.style.left = left + "px";
    tip.style.top = top + "px";
  }

  function onPointerMove(e) {
    if (!popupEnabledHere()) {
      hideTip();
      return;
    }
    const target = e.target;
    if (!target || (target.closest && (target.closest("aside.card-inspector") || target.closest(".card-detail-info")))) {
      hideTip();
      return;
    }
    let card = null;
    if (document.elementsFromPoint) {
      const stack = document.elementsFromPoint(e.clientX, e.clientY);
      for (const node of stack) {
        if (node.tagName === "IMG") {
          card = findCardFromElement(node);
          if (card) break;
        }
      }
    }
    if (!card && target.closest) {
      const btn = target.closest("button, a, [role='button']");
      if (btn) card = findCardFromElement(btn);
    }
    if (card) {
      showTipForCard(card, e.clientX, e.clientY);
    } else {
      hideTip();
    }
  }

  // Toast & floating toggle button
  let toastTimer = null;
  function toast(msg) {
    let t = document.getElementById("nth-toast");
    if (!t) {
      t = el("div");
      t.id = "nth-toast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.opacity = "1";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      t.style.opacity = "0";
    }, 1800);
  }

  function updateFab() {
    document.documentElement.classList.toggle("nth-on", !!prefs.on);
    let fab = document.getElementById("nth-fab");
    if (!fab) {
      fab = el("button");
      fab.id = "nth-fab";
      fab.type = "button";
      fab.title = "คลิกเปิด/ปิดคำแปลไทย (Alt+T) | Alt+P สลับป๊อปอัปข้างเมาส์";
      fab.addEventListener("click", () => {
        prefs.on = !prefs.on;
        savePrefs();
        updateFab();
        if (!prefs.on) { hideTip(); clearAllOverlays(); }
        else { syncCardOverlays(); }
        toast(prefs.on ? "แปลไทย: เปิด (Alt+T)" : "แปลไทย: ปิด (Alt+T)");
      });
      document.body.appendChild(fab);
    }
    fab.classList.toggle("is-off", !prefs.on);
    fab.textContent = prefs.on ? "ไทย: เปิด" : "ไทย: ปิด";
  }

  let scheduled = false;
  function scheduleSync() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      syncInspector();
      syncCollectionDetail();
      syncCardOverlays();
    });
  }

  function overlayLoop() {
    if (!document.hidden && prefs.on) {
      syncCardOverlays();
    }
    requestAnimationFrame(overlayLoop);
  }

  function init() {
    injectStyles();
    updateFab();
    scheduleSync();
    requestAnimationFrame(overlayLoop);

    const obs = new MutationObserver(scheduleSync);
    obs.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });

    document.addEventListener("mousemove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", hideTip, { passive: true });
    window.addEventListener("scroll", () => { hideTip(); syncCardOverlays(); }, { passive: true });
    window.addEventListener("resize", syncCardOverlays, { passive: true });

    document.addEventListener("keydown", (e) => {
      if (!e.altKey || e.ctrlKey || e.metaKey) return;
      const k = (e.key || "").toLowerCase();
      if (k === "t") {
        e.preventDefault();
        prefs.on = !prefs.on;
        savePrefs();
        updateFab();
        if (!prefs.on) { hideTip(); clearAllOverlays(); }
        else { syncCardOverlays(); }
        toast(prefs.on ? "แปลไทย: เปิด" : "แปลไทย: ปิด");
      } else if (k === "p") {
        e.preventDefault();
        prefs.pop = prefs.pop === true ? false : true;
        savePrefs();
        if (!prefs.pop) hideTip();
        toast(prefs.pop ? "ป๊อปอัปข้างเมาส์: เปิดทุกหน้า" : "ป๊อปอัปข้างเมาส์: ปิด");
      }
    });

    toast("Naruto ไทย พร้อมใช้งาน (" + Object.keys(DATA.cards).length + " การ์ด)");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
