// ==UserScript==
// @name         VGDD Atlas แปลไทย (Thai card text + overlay)
// @namespace    https://songsoul.local/vda-thai
// @version      0.2.0
// @description  แปลไทยโดย $ong$oul — Thai ability text and card-image overlays for VanguardDeeDeeAtlas (deck builder, card pages and the play table). 9792 cards (data: vda-thai.data.js).
// @author       $ong$oul
// @match        https://www.vanguarddeedee-atlas.com/*
// @match        https://play.vanguarddeedee-atlas.com/*
// @updateURL    https://raw.githubusercontent.com/Mosquito5142/optcgsim-thai/main/public/vda/vda-thai.meta.js
// @downloadURL  https://raw.githubusercontent.com/Mosquito5142/optcgsim-thai/main/public/vda/vda-thai.user.js
// @require      https://raw.githubusercontent.com/Mosquito5142/optcgsim-thai/main/public/vda/vda-thai.data.js?v=0.2.0
// @run-at       document-end
// @grant        none
// ==/UserScript==

(function () {
  'use strict';
  if (window.VDA_TH && window.VDA_TH.__loaded) return;

  var CREDIT = 'แปลไทยโดย $ong$oul';
  var HAND = {"D-BT01/021":{"nameEn":"Painkiller Angel","nameJa":"ペインキラー・エンジェル","cardType":"normal_unit","textEn":"[AUTO](RC):At the end of the battle this unit boosted, [COST][Soul-Blast 1 & retire this unit], and draw a card.","textTh":"[AUTO](RC):เมื่อจบแบทเทิลที่ยูนิตนี้บูสต์ [COST][Soul-Blast 1 & รีไทร์ยูนิตนี้] แล้วจั่วการ์ด","grade":1,"power":8000,"shield":5000,"critical":1,"landscape":false},"D-BT01/022":{"nameEn":"Light Dragon Deity of Honors, Amartinoa","nameJa":"栄典の光竜神 アマルティノア","cardType":"trigger_unit","textEn":"(You may only have one [Over] trigger in a deck. When revealed as a trigger, remove that card, draw a card, choose one of your units, and it gets [Power] +100 Million until end of turn! If revealed during drive check, activate its additional effect!)\nAdditional Effect - Until end of turn, you also perform drive checks for the battles your rear-guards attack!","textTh":"(ใส่ทริกเกอร์ [Over] ในเด็คได้เพียง 1 ใบ เมื่อเปิดเป็นทริกเกอร์ ให้นำการ์ดใบนั้นออกจากเกม จั่วการ์ด เลือกยูนิตของคุณ 1 ใบ แล้วมันจะได้ [Power] +100 ล้าน จนจบเทิร์น! ถ้าเปิดระหว่างไดรฟ์เช็ก ให้เปิดใช้เอฟเฟกต์เพิ่มเติม!)\nเอฟเฟกต์เพิ่มเติม - จนจบเทิร์น คุณจะทำไดรฟ์เช็กในแบทเทิลที่เรียร์การ์ดของคุณโจมตีด้วย!","grade":0,"power":5000,"shield":50000,"critical":1,"trigger":"over","landscape":false},"D-BT02/046":{"nameEn":"Blaster Dark","nameJa":"ブラスター・ダーク","cardType":"normal_unit","textEn":"[AUTO]:When this unit is placed on (VC) or (RC), [COST][Counter-Blast 1 & retire another rear-guard], choose one of your opponent's rear-guards, retire it, and this unit gets drive +1 until end of turn.\n[CONT](RC):During your turn, if your rear-guard was retired this turn, this unit gets [Power] +5000.","textTh":"[AUTO]:เมื่อยูนิตนี้ถูกวางบน (VC) หรือ (RC) [COST][Counter-Blast 1 & รีไทร์เรียร์การ์ดใบอื่น] เลือกเรียร์การ์ด 1 ใบของฝ่ายตรงข้าม แล้วรีไทร์ และยูนิตนี้ได้ ไดรฟ์ +1 จนจบเทิร์น\n[CONT](RC):ในเทิร์นของคุณ ถ้าเรียร์การ์ดของคุณถูกรีไทร์ในเทิร์นนี้ ยูนิตนี้ได้ [Power] +5000","grade":2,"power":10000,"shield":5000,"critical":1,"landscape":false},"D-BT04/049":{"nameEn":"Reverse Coil Knight, Nuadha","nameJa":"塒逆の騎士 ヌアザ","cardType":"normal_unit","textEn":"[AUTO](RC)[1/turn]:When this unit attacks, if there are no other rear-guards, this unit gets [Power] +5000 until end of turn, and at the end of that battle, [Stand] this unit. (Includes your opponent's rear-guards)","textTh":"[AUTO](RC)[1/turn]:เมื่อยูนิตนี้โจมตี ถ้าไม่มีเรียร์การ์ดใบอื่นอยู่เลย ยูนิตนี้ได้ [Power] +5000 จนจบเทิร์น และเมื่อจบแบทเทิลนั้น [Stand] ยูนิตนี้ (นับรวมเรียร์การ์ดของฝ่ายตรงข้ามด้วย)","grade":3,"power":13000,"critical":1,"landscape":false},"D-BT04/054":{"nameEn":"Protection Magic, Prorobi","nameJa":"加護の魔法 プロロビ","cardType":"trigger_unit","textEn":"[CONT](GC):If your opponent’s vanguard is grade 3 or greater, this unit gets [Shield] +5000.","textTh":"[CONT](GC):ถ้าแวนการ์ดของฝ่ายตรงข้ามเป็นเกรด 3 ขึ้นไป ยูนิตนี้ได้ [Shield] +5000","grade":0,"power":4000,"shield":5000,"critical":1,"trigger":"draw","landscape":false},"D-BT04/108":{"nameEn":"Blessing of the Hell Dragon","nameJa":"奈落竜の冥加","cardType":"blitz_order","textEn":"Choose one of your vanguards with \"Blaster\" in its card name being attacked, and until end of that battle, it gets [Power] +15000. Choose one of your rear-guards, and you may retire it. If you do, that vanguard also gets [Power] +15000 until end of that battle.","textTh":"เลือกแวนการ์ด 1 ใบของคุณที่มี \"Blaster\" ในชื่อการ์ดและกำลังถูกโจมตี จนจบแบทเทิลนั้น มันได้ [Power] +15000 จากนั้นเลือกเรียร์การ์ด 1 ใบของคุณ แล้วคุณอาจรีไทร์มันก็ได้ ถ้าทำ แวนการ์ดนั้นจะได้ [Power] +15000 เพิ่มอีกจนจบแบทเทิลนั้น","grade":3,"landscape":false},"D-BT05/004":{"nameEn":"Majesty Lord Blaster","nameJa":"マジェスティ・ロードブラスター","cardType":"normal_unit","textEn":"[CONT](VC):If your soul has a \"Blaster Blade\" and a \"Blaster Dark\", this unit gets [Power] +2000/[Critical] +1. (Active on opponent's turn too)\n[AUTO](VC):When this unit attacks a vanguard, perform all of the following. (You can choose to perform only one)\n・[COST][Put a \"Blaster Blade\" from your (RC) into your soul], choose one of your opponent's rear-guards, and retire it.\n・[COST][Put a \"Blaster Dark\" from your (RC) into your soul], and this unit gets drive +1 until end of turn.","textTh":"[CONT](VC):ถ้าในโซลของคุณมี \"Blaster Blade\" และ \"Blaster Dark\" ยูนิตนี้ได้ [Power] +2000/[Critical] +1 (มีผลในเทิร์นของฝ่ายตรงข้ามด้วย)\n[AUTO](VC):เมื่อยูนิตนี้โจมตีแวนการ์ด ให้ทำทุกข้อต่อไปนี้ (สามารถเลือกทำเพียง 1 ข้อก็ได้)\n・[COST][ใส่ \"Blaster Blade\" จาก (RC) ของคุณลงในโซล] เลือกเรียร์การ์ด 1 ใบของฝ่ายตรงข้าม แล้วรีไทร์\n・[COST][ใส่ \"Blaster Dark\" จาก (RC) ของคุณลงในโซล] และยูนิตนี้ได้ ไดรฟ์ +1 จนจบเทิร์น","grade":3,"power":13000,"critical":1,"landscape":false},"D-BT05/005":{"nameEn":"Blaster Blade","nameJa":"ブラスター・ブレード","cardType":"normal_unit","textEn":"[AUTO]:When this unit is placed on (VC), [COST][Counter-Blast 1], choose one of your opponent's rear-guards, and retire it. If you did not retire, draw a card.\n[AUTO]:When this unit is placed on (RC), [COST][Counter-Blast 1], choose one of your opponent's grade 2 or greater rear-guards, and retire it.","textTh":"[AUTO]:เมื่อยูนิตนี้ถูกวางบน (VC) [COST][Counter-Blast 1] เลือกเรียร์การ์ด 1 ใบของฝ่ายตรงข้าม แล้วรีไทร์ ถ้าไม่ได้รีไทร์ ให้จั่วการ์ด\n[AUTO]:เมื่อยูนิตนี้ถูกวางบน (RC) [COST][Counter-Blast 1] เลือกเรียร์การ์ดเกรด 2 ขึ้นไป 1 ใบของฝ่ายตรงข้าม แล้วรีไทร์","grade":2,"power":10000,"shield":5000,"critical":1,"landscape":false},"D-BT05/030":{"nameEn":"Knight of Loyalty, Bedivere","nameJa":"忠義の騎士 ベディヴィア","cardType":"normal_unit","textEn":"[AUTO]: When this unit is placed on (RC) from hand, if your vanguard is grade 3 or greater, [COST][Counter-Blast 1] &[Soul-Blast 1], search your deck for up to one \"Knight of Friendship, Kay\", call it to a (RC) in the same column as this unit, and shuffle your deck.","textTh":"[AUTO]: เมื่อยูนิตนี้ถูกวางบน (RC) จากมือ ถ้าแวนการ์ดของคุณเป็นเกรด 3 ขึ้นไป [COST][Counter-Blast 1] &[Soul-Blast 1] ค้นหา \"Knight of Friendship, Kay\" จากเด็คไม่เกิน 1 ใบ คอลลงบน (RC) ในแถวเดียวกับยูนิตนี้ แล้วสับเด็ค","grade":2,"power":10000,"shield":5000,"critical":1,"landscape":false},"D-BT05/033":{"nameEn":"Knight of Friendship, Kay","nameJa":"友誼の騎士 ケイ","cardType":"normal_unit","textEn":"[CONT](RC):During the battle this unit boosted “Knight of Loyalty, Bedivere\", this unit gets [Power] +5000.","textTh":"[CONT](RC):ในแบทเทิลที่ยูนิตนี้บูสต์ “Knight of Loyalty, Bedivere\" ยูนิตนี้ได้ [Power] +5000","grade":1,"power":8000,"shield":5000,"critical":1,"landscape":false},"D-BT05/034":{"nameEn":"Invigorate Sage","nameJa":"インヴィガレイト・セージ","cardType":"trigger_unit","textEn":"[AUTO]:When this unit is put on (GC), if your opponent’s attacking unit has attacked two or more times this turn, this unit gets [Shield] +15000 until end of that battle. (Active if this battle is its second attack this turn or more)","textTh":"[AUTO]:เมื่อยูนิตนี้ถูกวางบน (GC) ถ้ายูนิตที่โจมตีของฝ่ายตรงข้ามโจมตีมาแล้ว 2 ครั้งขึ้นไปในเทิร์นนี้ ยูนิตนี้ได้ [Shield] +15000 จนจบแบทเทิลนั้น (มีผลเมื่อแบทเทิลนี้เป็นการโจมตีครั้งที่สองขึ้นไปของยูนิตนั้นในเทิร์นนี้)","grade":0,"power":4000,"shield":10000,"critical":1,"trigger":"heal","landscape":false},"D-BT05/051":{"nameEn":"Little Sage, Marron","nameJa":"小さな賢者 マロン","cardType":"normal_unit","textEn":"[AUTO]:When this unit is rode upon by a grade 2 with \"Blaster\" in its card name, look at the top seven cards of your deck, choose up to one grade 2 with \"Blaster\" in its card name from among them, reveal it and put it into your hand, and shuffle your deck. If you did not reveal a card, choose a \"Wingal Brave\" from your soul, and you may call it to (RC).\n[CONT](RC):During your turn, if you have three or more units, this unit gets [Power] +2000.","textTh":"[AUTO]:เมื่อยูนิตนี้ถูกไรด์ทับด้วยเกรด 2 ที่มี \"Blaster\" ในชื่อการ์ด ให้ดูการ์ด 7 ใบบนสุดของเด็ค เลือกเกรด 2 ที่มี \"Blaster\" ในชื่อการ์ดจากในนั้นไม่เกิน 1 ใบ เปิดเผยแล้วใส่ในมือ จากนั้นสับเด็ค ถ้าไม่ได้เปิดเผยการ์ด ให้เลือก \"Wingal Brave\" จากโซล แล้วคุณอาจคอลมันลงบน (RC) ก็ได้\n[CONT](RC):ในเทิร์นของคุณ ถ้าคุณมียูนิตตั้งแต่ 3 ใบขึ้นไป ยูนิตนี้ได้ [Power] +2000","grade":1,"power":8000,"shield":5000,"critical":1,"landscape":false},"D-BT05/052":{"nameEn":"Bravery To Stand Against, Will to Pierce Through","nameJa":"立ち向かう勇気、貫く覚悟","cardType":"normal_order","textEn":"Play this with [COST][Counter-Blast 1] if you have a vanguard with \"Blaster\" in its card name!\nSearch your deck for up to one grade 2 unit card with \"Blaster\" in its card name, reveal it and put it into your hand, and shuffle your deck.","textTh":"ถ้าคุณมีแวนการ์ดที่มี \"Blaster\" ในชื่อการ์ด ให้เล่นการ์ดใบนี้โดยจ่าย [COST][Counter-Blast 1]!\nค้นหาการ์ดยูนิตเกรด 2 ที่มี \"Blaster\" ในชื่อการ์ดจากเด็คไม่เกิน 1 ใบ เปิดเผยแล้วใส่ในมือ จากนั้นสับเด็ค","grade":3,"landscape":false},"D-BT05/083":{"nameEn":"Wingal Brave","nameJa":"ういんがる・ぶれいぶ","cardType":"normal_unit","textEn":"[AUTO]:When this unit is rode upon, if you went second, draw a card.","textTh":"[AUTO]:เมื่อยูนิตนี้ถูกไรด์ทับ ถ้าคุณเป็นผู้เล่นที่ได้เล่นทีหลัง ให้จั่วการ์ด","grade":0,"power":6000,"shield":5000,"critical":1,"landscape":false},"D-SD03/009":{"nameEn":"Lifesaving Angel, Kurabiel","nameJa":"救命天使 クラビエル","cardType":"normal_unit","textEn":"[CONT]:Sentinel (You may only have up to four cards with \"[CONT]:Sentinel\" in a deck.)\n[AUTO]:When this unit is put on (GC), [COST][discard a card from your hand], choose one of your units, and it cannot be hit until end of that battle.","textTh":"[CONT]:Sentinel (ใส่การ์ดที่มี \"[CONT]:Sentinel\" ในเด็คได้สูงสุด 4 ใบ)\n[AUTO]:เมื่อยูนิตนี้ถูกวางบน (GC) [COST][ทิ้งการ์ดจากมือ] เลือกยูนิตของคุณ 1 ใบ แล้วมันจะไม่ถูกฮิตจนจบแบทเทิลนั้น","grade":1,"power":7000,"shield":0,"critical":1,"landscape":false},"D-SS01/040":{"nameEn":"Knight of Heavenly Hammer, Gurgant","nameJa":"天槌の騎士 グルカント","cardType":"trigger_unit","textEn":"-","textTh":"-","grade":0,"power":5000,"shield":15000,"critical":1,"trigger":"critical","landscape":false},"D-SS01/043":{"nameEn":"Healer of Heavenly Staff, Arshes","nameJa":"天杖の癒し手 アーシェス","cardType":"trigger_unit","textEn":"(You may only have up to four [Heal] triggers in a deck)","textTh":"(ใส่ทริกเกอร์ [Heal] ในเด็คได้สูงสุด 4 ใบ)","grade":0,"power":5000,"shield":15000,"critical":1,"trigger":"heal","landscape":false},"D-TD03/012":{"nameEn":"Volition Rigor Dragon","nameJa":"ヴァリションリガー・ドラゴン","cardType":"trigger_unit","textEn":"(When revealed as a trigger, choose one of your units, and it gets [Critical] +1 until end of turn! Then, choose one of your units, and it gets [Power] +10000 until end of turn!)","textTh":"(เมื่อเปิดเป็นทริกเกอร์ ให้เลือกยูนิตของคุณ 1 ใบ แล้วมันจะได้ [Critical] +1 จนจบเทิร์น! จากนั้นเลือกยูนิตของคุณ 1 ใบ แล้วมันจะได้ [Power] +10000 จนจบเทิร์น!)","grade":0,"power":5000,"shield":15000,"critical":1,"trigger":"critical","landscape":false},"D-TD03/016":{"nameEn":"Knight of Piercing, Cadwalla","nameJa":"通貫の騎士 キャドワラ","cardType":"normal_unit","textEn":"[AUTO](RC):At the end of the battle this unit attacked a vanguard, if you have four or more units, [COST][Soul-Blast 1 & retire this unit], look at the top three cards of your deck, choose up to one grade 2 or greater unit card from among them, reveal it and put it into your hand, and shuffle your deck. If you did not reveal a card, draw a card.","textTh":"[AUTO](RC):เมื่อจบแบทเทิลที่ยูนิตนี้โจมตีแวนการ์ด ถ้าคุณมียูนิตตั้งแต่ 4 ใบขึ้นไป [COST][Soul-Blast 1 & รีไทร์ยูนิตนี้] ดูการ์ด 3 ใบบนสุดของเด็ค เลือกการ์ดยูนิตเกรด 2 ขึ้นไปจากในนั้นไม่เกิน 1 ใบ เปิดเผยแล้วใส่ในมือ จากนั้นสับเด็ค ถ้าไม่ได้เปิดเผยการ์ด ให้จั่วการ์ด","grade":2,"power":10000,"shield":5000,"critical":1,"landscape":false},"DZ-SD01/005":{"nameEn":"Energy Generator","nameJa":"エネルギージェネレーター","cardType":"ride_deck_crest","textEn":"(You may only have one ride deck crest in a ride deck)\n[AUTO]Ride Deck:When you ride, put this card into the crest zone, and if you went second, [Energy-Charge 3].\n[CONT]:You may have up to ten energy.\n[AUTO]:At the beginning of your ride phase, [Energy-Charge 3].\n[ACT][1/Turn]:[COST][Energy-Blast 7], and draw a card.","textTh":"(ใส่ไรด์เด็คเครสต์ในไรด์เด็คได้เพียง 1 ใบ)\n[AUTO]Ride Deck:เมื่อคุณไรด์ ให้วางการ์ดใบนี้ลงในเครสต์โซน และถ้าคุณเล่นทีหลัง ให้ [Energy-Charge 3]\n[CONT]:คุณมีเอนเนอร์จีได้สูงสุด 10 หน่วย\n[AUTO]:เมื่อเริ่มไรด์เฟสของคุณ [Energy-Charge 3]\n[ACT][1/Turn]:[COST][Energy-Blast 7] แล้วจั่วการ์ด","landscape":true}};           // hand-translated overrides (highest priority)
  var GLOSSARY = {"terms":{"Vanguard":"แวนการ์ด","Rear-guard":"เรียร์การ์ด","Ride":"ไรด์","Ride Deck":"ไรด์เด็ค","Call":"คอล","Retire":"รีไทร์","Bind":"ไบนด์","Soul":"โซล","Damage Zone":"ดาเมจโซน","Drop Zone":"ดรอปโซน","Drop":"ดรอป","Counter-Blast":"เคาน์เตอร์บลาสต์","Soul-Blast":"โซลบลาสต์","Energy-Blast":"เอนเนอร์จีบลาสต์","Counter-Charge":"เคาน์เตอร์ชาร์จ","Soul-Charge":"โซลชาร์จ","Energy-Charge":"เอนเนอร์จีชาร์จ","Persona Ride":"เพอร์โซนาไรด์","Trigger":"ทริกเกอร์","Guardian":"การ์เดียน","Guardian Circle":"การ์เดียนเซอร์เคิล","Boost":"บูสต์","Intercept":"อินเตอร์เซ็ปต์","Over Trigger":"โอเวอร์ทริกเกอร์","Stand":"สแตนด์","Rest":"เรสต์","Order":"ออร์เดอร์","Crest":"เครสต์","Unit":"ยูนิต","Grade":"เกรด","Power":"พาวเวอร์","Shield":"ชิลด์","Critical":"คริติคอล","Drive":"ไดรฟ์","Drive Check":"ไดรฟ์เช็ก","Twin Drive":"ทวินไดรฟ์","Triple Drive":"ทริปเปิลไดรฟ์","Battle":"แบทเทิล","Battle Phase":"แบทเทิลเฟส","Ride Phase":"ไรด์เฟส","Turn":"เทิร์น","Hand":"มือ","Deck":"เด็ค","Opponent":"ฝ่ายตรงข้าม","Search":"ค้นหา","Reveal":"เปิดเผย","Shuffle":"สับเด็ค","Draw":"จั่ว","Discard":"ทิ้ง","Heal":"ฮีล","Over":"โอเวอร์","Sentinel":"เซนทิเนล","Cost":"คอสต์","Energy":"เอนเนอร์จี","Blitz Order":"บลิตซ์ออร์เดอร์","Normal Order":"ออร์เดอร์ปกติ"},"keywords":{"Counter-Blast":{"th":"เคาน์เตอร์บลาสต์","cls":"cb"},"Counter-Charge":{"th":"เคาน์เตอร์ชาร์จ","cls":"cc"},"Soul-Blast":{"th":"โซลบลาสต์","cls":"sb"},"Soul-Charge":{"th":"โซลชาร์จ","cls":"sc"},"Energy-Blast":{"th":"เอนเนอร์จีบลาสต์","cls":"eb"},"Energy-Charge":{"th":"เอนเนอร์จีชาร์จ","cls":"ec"}},"stats":{"Power":"พาวเวอร์","Shield":"ชิลด์","Critical":"คริติคอล","Stand":"สแตนด์","Rest":"เรสต์","Heal":"ฮีล","Draw":"ดรอว์","Over":"โอเวอร์","Stand Trigger":"สแตนด์"},"triggers":{"critical":"คริติคอลทริกเกอร์","draw":"ดรอว์ทริกเกอร์","heal":"ฮีลทริกเกอร์","stand":"สแตนด์ทริกเกอร์","over":"โอเวอร์ทริกเกอร์"},"cardTypes":{"normal_unit":"ยูนิตปกติ","trigger_unit":"ทริกเกอร์ยูนิต","normal_order":"ออร์เดอร์ปกติ","blitz_order":"บลิตซ์ออร์เดอร์","set_order":"เซ็ตออร์เดอร์","ride_deck_crest":"ไรด์เด็คเครสต์","crest":"เครสต์","g_unit":"จียูนิต"}};
  var VERSION = '0.2.0';

  /* ------------------------------------------------------------------ */
  /* Card-id normalisation                                              */
  /* ------------------------------------------------------------------ */

  var ID_IN_URL = /(?:\/jp\/|\/cards\/)([A-Za-z0-9]+(?:-[A-Za-z0-9]+)+)\/([A-Za-z0-9]+)(?=$|[.?#\/])/;
  var ID_BARE = /^\s*([A-Za-z0-9]+(?:-[A-Za-z0-9]+)+)\/([A-Za-z0-9]+)\s*$/;

  /** '/jp/d-sd03/009.webp' | '/cards/DZ-BT01/001' | '/th/cards/DZ-LBT02/004' | 'D-SD03/009' -> 'D-SD03/009' (or null). */
  function normalizeId(input) {
    if (input == null) return null;
    var s = String(input);
    try { s = decodeURIComponent(s); } catch (e) { /* keep raw */ }
    var m = ID_IN_URL.exec(s) || ID_BARE.exec(s);
    return m ? (m[1] + '/' + m[2]).toUpperCase() : null;
  }

  /* ------------------------------------------------------------------ */
  /* Data layer: compact templates + per-card params, hydrated on demand */
  /* ------------------------------------------------------------------ */
  var DATA_URL = 'https://raw.githubusercontent.com/Mosquito5142/optcgsim-thai/main/public/vda/vda-thai.data.js';
  var DATA = null, HYD = {};
  var KINDS = { '0': 'normal_unit', '1': 'normal_unit', '2': 'trigger_unit', '3': 'g_unit', '4': 'crest', '5': 'normal_order', '6': 'blitz_order', '7': 'set_order', '8': 'trigger_unit', '9': 'ride_deck_crest' };
  var NUMW = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20 };
  function setData(d) { if (d && d.c && d.t) { DATA = d; HYD = {}; } return !!DATA; }
  setData(window.VDA_TH_DATA);

  /** Fill one template: {Q#} -> params[#], {N#} -> params[nQ + #] (number words become digits). */
  function fill(tpl, params) {
    var nQ = 0, seen = {};
    (tpl.match(/\{Q\d+\}/g) || []).forEach(function (q) { if (!seen[q]) { seen[q] = 1; nQ++; } });
    return tpl.replace(/\{([QN])(\d+)\}/g, function (m, k, i) {
      var v = params[k === 'Q' ? +i : nQ + +i];
      if (v == null) return m;
      if (k === 'N') { var w = NUMW[String(v).toLowerCase()]; if (w != null) v = String(w); }
      return v;
    });
  }
  function hydrateText(units) {
    var miss = 0;
    var lines = units.map(function (u) {
      var h = u[0] >= 0 ? DATA.h[u[0]] : null;
      var sents = u.slice(2).map(function (s) {
        var th = DATA.t[s[0]];
        if (th == null) { miss++; th = DATA.te[s[0]]; }
        return fill(th, s.slice(1));
      });
      return (u[1] ? '・' : '') + (h ? h + ':' : '') + sents.join(' ');
    });
    return { text: lines.join('\n'), miss: miss };
  }
  function resolve(id) {
    if (!id) return null;
    if (HAND[id]) return id;
    if (!DATA) return null;
    var seen = 0;
    while (id && seen++ < 4) {
      if (HAND[id]) return id;
      if (DATA.c[id]) return id;
      var nx = DATA.j[id] || DATA.a[id];
      if (!nx) {
        var bare = id.replace(/(?:-[A-Z]|EN_\d+)$/, '');
        nx = bare !== id ? bare : null;
      }
      id = nx;
    }
    return null;
  }
  function hydrate(id) {
    if (HYD[id]) return HYD[id];
    var card;
    if (HAND[id]) { card = Object.assign({ source: 'hand' }, HAND[id]); }
    else {
      var r = DATA.c[id];
      var trig = r[6] ? String(r[6]).split(' ')[0].toLowerCase() : null;
      card = { nameEn: r[0], cardType: KINDS[r[1]] || 'normal_unit', grade: r[2], power: r[3], shield: r[4], critical: r[5], trigger: trig, source: 'db' };
      if (!r[7]) { card.textEn = '-'; card.textTh = ''; }
      else { var hy = hydrateText(r[7]); card.textTh = hy.text; card.textEn = hy.text; card.untranslated = hy.miss; }
      if (card.grade == null) delete card.grade;
    }
    HYD[id] = card;
    return card;
  }
  function lookup(id) { var rid = resolve(id); return rid ? { id: rid, card: hydrate(rid) } : null; }
  function cardCount() { return DATA ? Object.keys(DATA.c).length : Object.keys(HAND).length; }

  /* fallback loader (when not provided by @require): fetch the data file once, cache it in IndexedDB per version */
  function idb(fn) {
    try { var rq = indexedDB.open('vda-th', 1); rq.onupgradeneeded = function () { rq.result.createObjectStore('kv'); }; rq.onsuccess = function () { fn(rq.result); }; rq.onerror = function () { fn(null); }; } catch (e) { fn(null); }
  }
  function loadData(done) {
    if (DATA) return done();
    var key = 'data-' + VERSION;
    idb(function (db) {
      var fetchIt = function () {
        if (typeof fetch !== 'function') return done();
        fetch(DATA_URL).then(function (r) { return r.text(); }).then(function (js) {
          var d = JSON.parse(js.slice(js.indexOf('{'), js.lastIndexOf('}') + 1));
          setData(d);
          if (db) try { db.transaction('kv', 'readwrite').objectStore('kv').put(d, key); } catch (e) { /* ignore */ }
          done();
        }).catch(function () { done(); });
      };
      if (!db) return fetchIt();
      try {
        var g = db.transaction('kv').objectStore('kv').get(key);
        g.onsuccess = function () { if (g.result && setData(g.result)) done(); else fetchIt(); };
        g.onerror = fetchIt;
      } catch (e) { fetchIt(); }
    });
  }

  /* ------------------------------------------------------------------ */
  /* Settings (persisted)                                               */
  /* ------------------------------------------------------------------ */

  var STORE_KEY = 'vda-th:settings';
  var DEFAULTS = { text: true, bigOverlay: true, tableOverlay: false, showOrig: false, barOpen: false };
  var settings = Object.assign({}, DEFAULTS);
  try {
    var saved = JSON.parse(window.localStorage.getItem(STORE_KEY) || 'null');
    if (saved && typeof saved === 'object') Object.keys(DEFAULTS).forEach(function (k) { if (typeof saved[k] === 'boolean') settings[k] = saved[k]; });
  } catch (e) { /* storage unavailable */ }
  function saveSettings() { try { window.localStorage.setItem(STORE_KEY, JSON.stringify(settings)); } catch (e) { /* ignore */ } }

  /* ------------------------------------------------------------------ */
  /* DOM helpers                                                        */
  /* ------------------------------------------------------------------ */

  var doc = document;
  var ATTR_ID = 'data-vda-th-id';
  var CLS = 'vda-th';

  function el(tag, cls, text) {
    var n = doc.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function isOurs(node) {
    if (!node || node.nodeType !== 1) return false;
    if (node.classList && (node.classList.contains(CLS) || node.id === 'vda-th-style')) return true;
    return !!(node.closest && node.closest('.' + CLS));
  }
  function isFaceDown(host) {
    if (host.matches('[data-down="1"]') || (host.closest && host.closest('[data-down="1"]')) || host.querySelector('[data-down="1"]')) return true;
    var imgs = host.querySelectorAll('img');
    if (!imgs.length) return true;
    for (var i = 0; i < imgs.length; i++) if (/card-back|cardback|\/back\./i.test(imgs[i].getAttribute('src') || '')) return true;
    return false;
  }
  function imgId(host) {
    var img = host.querySelector('img');
    return img ? normalizeId(img.getAttribute('src')) : null;
  }

  /* ------------------------------------------------------------------ */
  /* Thai text renderer (keyword badges)                                */
  /* ------------------------------------------------------------------ */

  var KW = GLOSSARY.keywords || {};
  var STATS = GLOSSARY.stats || {};
  var TRIGGERS = GLOSSARY.triggers || {};
  var CARD_TYPES = GLOSSARY.cardTypes || {};
  var TAG_CLS = { AUTO: 'auto', CONT: 'cont', ACT: 'act', COST: 'cost' };
  var KW_RE = /(Counter-Blast|Counter-Charge|Soul-Blast|Soul-Charge|Energy-Blast|Energy-Charge)(?: (\d+))?/g;
  var ZONE_RE = /\((VC|RC|GC|V|R|G)\)/g;

  function kwChip(name, num) {
    var info = KW[name] || { th: name, cls: 'cb' };
    var s = el('span', 'kw kw-' + info.cls, info.th + (num ? ' ' + num : ''));
    s.title = name + (num ? ' ' + num : '');
    return s;
  }
  function zoneChip(z) { var s = el('span', 'vda-th-zone', z); return s; }

  /** Plain text -> nodes with zone chips and bare keyword chips. */
  function renderPlain(text, out) {
    var parts = [];
    var last = 0, m;
    var combined = new RegExp(KW_RE.source + '|' + ZONE_RE.source, 'g');
    while ((m = combined.exec(text))) {
      if (m.index > last) parts.push(doc.createTextNode(text.slice(last, m.index)));
      if (m[1]) parts.push(kwChip(m[1], m[2]));
      else parts.push(zoneChip(m[3]));
      last = m.index + m[0].length;
    }
    if (last < text.length) parts.push(doc.createTextNode(text.slice(last)));
    parts.forEach(function (p) { out.appendChild(p); });
  }

  /** One line of card text -> DocumentFragment. Brackets are consumed into badges; text is never parsed as HTML. */
  function renderLine(text, out) {
    var re = /\[([^\[\]]*)\]/g;
    var last = 0, m;
    while ((m = re.exec(text))) {
      if (m.index > last) renderPlain(text.slice(last, m.index), out);
      var inner = m[1], t;
      if (TAG_CLS[inner]) {
        out.appendChild(el('span', 'kw kw-' + TAG_CLS[inner], inner));
      } else if (/^\d+\/turn$/i.test(inner)) {
        out.appendChild(el('span', 'vda-th-turn', inner.replace(/turn/i, 'Turn')));
      } else if (STATS[inner]) {
        var b = el('b', 'vda-th-stat', STATS[inner]);
        b.title = inner;
        out.appendChild(b);
      } else if ((t = /^(Counter-Blast|Counter-Charge|Soul-Blast|Soul-Charge|Energy-Blast|Energy-Charge)(?: (\d+))?$/.exec(inner))) {
        out.appendChild(kwChip(t[1], t[2]));
      } else {
        var paid = el('span', 'kw-paid');
        renderPlain(inner, paid);
        out.appendChild(paid);
      }
      last = m.index + m[0].length;
    }
    if (last < text.length) renderPlain(text.slice(last), out);
    return out;
  }

  function renderText(text) {
    var frag = doc.createDocumentFragment();
    String(text).split('\n').forEach(function (line) {
      if (!line.trim()) return;
      var d = el('div', 'vda-th-line');
      if (/^\s*[・•]/.test(line)) d.className += ' vda-th-bullet';
      renderLine(line, d);
      frag.appendChild(d);
    });
    return frag;
  }

  /* ------------------------------------------------------------------ */
  /* Styles                                                             */
  /* ------------------------------------------------------------------ */

  var CSS = [
    '.vda-th, .vda-th * { box-sizing: border-box; }',
    '.vda-th { font-family: "Noto Sans Thai","Sarabun","Tahoma",system-ui,sans-serif; }',
    /* kw badges: same colours as the site, used even where the site stylesheet is absent */
    '.vda-th .kw { display:inline-block; color:#fff; font-weight:700; font-size:.84em; line-height:1.55; padding:0 .5em; margin:0 .08em; border-radius:999px; white-space:nowrap; vertical-align:.06em; box-shadow:inset 0 0 0 1px #ffffff38; }',
    '.vda-th .kw-auto { background:#157a3c; } .vda-th .kw-act { background:#1f55c9; } .vda-th .kw-cont { background:#c0242b; }',
    '.vda-th .kw-cost { background:#17181c; box-shadow:0 0 0 1px #ffffff61; }',
    '.vda-th .kw-cb { background:#0369a1; } .vda-th .kw-sb { background:#9f1239; } .vda-th .kw-eb { background:#0f766e; }',
    '.vda-th .kw-cc, .vda-th .kw-sc, .vda-th .kw-ec { background:#fff; box-shadow:inset 0 0 0 1.5px; }',
    '.vda-th .kw-cc { color:#0369a1; } .vda-th .kw-sc { color:#9f1239; } .vda-th .kw-ec { color:#0f766e; }',
    '.vda-th .kw-paid { text-decoration:underline; text-decoration-thickness:1.5px; text-underline-offset:.22em; }',
    '.vda-th .vda-th-zone { display:inline-block; font-size:.78em; font-weight:700; line-height:1.4; padding:0 .4em; margin:0 .1em; border-radius:.35em; background:#334155; color:#fff; vertical-align:.08em; }',
    '.vda-th .vda-th-turn { display:inline-block; font-size:.78em; font-weight:700; line-height:1.4; padding:0 .4em; margin:0 .1em; border-radius:.35em; background:#7c3aed; color:#fff; vertical-align:.08em; }',
    '.vda-th .vda-th-stat { font-weight:700; color:#b45309; }',
    '.vda-th .vda-th-line { margin:0 0 .35em; }',
    '.vda-th .vda-th-bullet { padding-left:.8em; text-indent:-.8em; }',

    /* text block (left panel, dialog, detail page) */
    '.vda-th-block { margin:6px 0 8px; padding:8px 10px; border-radius:8px; border:1px solid #c9a24b; background:linear-gradient(180deg,#fff9e8,#fdf1cf); color:#2b2110; font-size:13.5px; line-height:1.55; text-align:left; }',
    '.vda-th-block .vda-th-head { display:flex; align-items:center; gap:6px; margin-bottom:4px; font-size:11px; font-weight:700; color:#7a5b12; letter-spacing:.02em; }',
    '.vda-th-block .vda-th-head .vda-th-title { flex:1 1 auto; }',
    '.vda-th-block .vda-th-stats { font-size:11.5px; color:#6b5a2c; margin-bottom:5px; }',
    '.vda-th-block .vda-th-name { font-weight:700; font-size:13px; }',
    '.vda-th-block .vda-th-orig-toggle { all:unset; cursor:pointer; font-size:10.5px; padding:1px 7px; border-radius:999px; border:1px solid #c9a24b; color:#7a5b12; background:#fff; }',
    '.vda-th-block .vda-th-orig-toggle:hover { background:#fdf1cf; }',
    '.vda-th-block .vda-th-credit { margin-top:4px; font-size:10px; color:#9a8340; text-align:right; }',
    '.vda-th-block.vda-th-missing { border-style:dashed; background:#f6f6f6; color:#666; font-size:11.5px; }',
    '.vda-th-sec { margin:0 0 var(--space-4, 16px); }',
    'html[data-theme="dark"] .vda-th-block { background:linear-gradient(180deg,#2a2412,#1f1b0e); color:#f3e7c3; border-color:#7a6320; }',
    'html[data-theme="dark"] .vda-th-block .vda-th-head, html[data-theme="dark"] .vda-th-block .vda-th-stats, html[data-theme="dark"] .vda-th-block .vda-th-credit { color:#d9bd6a; }',
    'html[data-theme="dark"] .vda-th-block .vda-th-orig-toggle { background:#1f1b0e; color:#d9bd6a; border-color:#7a6320; }',
    'html[data-theme="dark"] .vda-th-block .vda-th-stat { color:#f0b45a; }',

    /* original text hiding (reversible) */
    'html:not([data-vda-th-orig]) [data-vda-th-hide] { display:none !important; }',

    /* host helper */
    '[data-vda-th-rel] { position:relative; }',

    /* card image overlay */
    '.vda-th-ov { position:absolute; z-index:5; pointer-events:none; container-type:inline-size; overflow:hidden; border-radius:4px; }',
    '.vda-th-ov .vda-th-ov-box { position:absolute; inset:0; display:flex; flex-direction:column; border:.45cqw solid #3a2a12; border-radius:4px; background:rgba(255,248,226,.94); color:#241a0a; box-shadow:0 0 0 .3cqw rgba(255,255,255,.6) inset; }',
    '.vda-th-ov .vda-th-ov-body { flex:1 1 auto; overflow:auto; padding:1.4cqw 2.2cqw .4cqw; font-size:var(--vda-fs, 3.4cqw); line-height:1.38; scrollbar-width:thin; }',
    '.vda-th-ov .vda-th-ov-credit { flex:0 0 auto; text-align:right; font-size:2.5cqw; line-height:1.3; padding:0 2.2cqw .6cqw; color:#8a7330; opacity:.9; }',
    '.vda-th-ov .vda-th-ov-chip { display:none; }',
    '.vda-th-ov .vda-th-line { margin:0 0 .3em; }',
    '.vda-th-ov .kw { font-size:.82em; }',
    '.vda-th-ov-dark .vda-th-ov-box { background:rgba(24,20,12,.9); color:#f6ecd0; border-color:#c9a24b; }',
    '.vda-th-ov-dark .vda-th-ov-credit { color:#d9bd6a; }',
    '.vda-th-ov-dark .vda-th-stat { color:#f0b45a; }',
    /* tiny cards (board / tiles): only a small corner chip, no unreadable text */
    '@container (max-width: 140px) { .vda-th-ov .vda-th-ov-box { display:none; } .vda-th-ov .vda-th-ov-chip { display:block; position:absolute; right:2px; bottom:2px; padding:0 4px; font-size:9px; line-height:14px; font-weight:700; color:#fff; background:rgba(122,91,18,.92); border-radius:4px; } }',

    /* floating bar */
    '.vda-th-bar { position:fixed; right:10px; bottom:10px; z-index:2147483000; font:12px/1.3 "Noto Sans Thai","Sarabun","Tahoma",system-ui,sans-serif; color:#fff; user-select:none; }',
    '.vda-th-bar .vda-th-pill { display:flex; align-items:center; gap:6px; flex-wrap:wrap; justify-content:flex-end; padding:4px; border-radius:999px; background:rgba(20,24,38,.88); box-shadow:0 2px 10px rgba(0,0,0,.45), 0 0 0 1px rgba(255,255,255,.15); backdrop-filter:blur(4px); }',
    '.vda-th-bar button { all:unset; cursor:pointer; padding:3px 9px; border-radius:999px; font-size:12px; line-height:1.4; color:#fff; background:rgba(255,255,255,.12); white-space:nowrap; }',
    '.vda-th-bar button:hover { background:rgba(255,255,255,.24); }',
    '.vda-th-bar button[aria-pressed="true"] { background:#b8892b; color:#1a1405; font-weight:700; }',
    '.vda-th-bar .vda-th-main { padding:3px 10px; font-weight:700; }',
    '.vda-th-bar .vda-th-main[aria-pressed="false"] { background:rgba(255,255,255,.12); color:#cbd5e1; }',
    '.vda-th-bar .vda-th-more { padding:3px 7px; }',
    '.vda-th-bar .vda-th-extra { display:none; gap:6px; align-items:center; flex-wrap:wrap; }',
    '.vda-th-bar[data-open="1"] .vda-th-extra { display:flex; }',
    '.vda-th-bar .vda-th-credit-s { font-size:10px; color:#d9bd6a; padding:0 6px; }'
  ].join('\n');

  function ensureStyle() {
    if (doc.getElementById('vda-th-style')) return;
    var s = doc.createElement('style');
    s.id = 'vda-th-style';
    s.textContent = CSS;
    (doc.head || doc.documentElement).appendChild(s);
  }

  /* ------------------------------------------------------------------ */
  /* Builders                                                           */
  /* ------------------------------------------------------------------ */

  function statsLine(card) {
    var bits = [];
    if (card.cardType && CARD_TYPES[card.cardType]) bits.push(CARD_TYPES[card.cardType]);
    if (card.grade != null) bits.push((GLOSSARY.terms && GLOSSARY.terms.Grade || 'เกรด') + ' ' + card.grade);
    if (card.power != null) bits.push((STATS.Power || 'พาวเวอร์') + ' ' + card.power);
    if (card.shield != null) bits.push((STATS.Shield || 'ชิลด์') + ' ' + card.shield);
    if (card.critical != null) bits.push((STATS.Critical || 'คริติคอล') + ' ' + card.critical);
    if (card.trigger && TRIGGERS[card.trigger]) bits.push(TRIGGERS[card.trigger]);
    return bits.join(' · ');
  }

  function buildBlock(id, card, opts) {
    var b = el('div', CLS + ' vda-th-block');
    b.setAttribute(ATTR_ID, id);
    var head = el('div', 'vda-th-head');
    head.appendChild(el('span', 'vda-th-title', 'แปลไทย · ' + id));
    if (opts && opts.toggle) {
      var btn = el('button', 'vda-th-orig-toggle', settings.showOrig ? 'ซ่อนต้นฉบับ EN/JP' : 'ดูต้นฉบับ EN/JP');
      btn.type = 'button';
      btn.setAttribute('data-vda-th-act', 'orig');
      head.appendChild(btn);
    }
    b.appendChild(head);
    var stats = statsLine(card);
    if (stats) b.appendChild(el('div', 'vda-th-stats', stats));
    var body = el('div', 'vda-th-body');
    if (card.textEn.trim() === '-') body.appendChild(el('div', 'vda-th-line', '(การ์ดใบนี้ไม่มีข้อความความสามารถ)'));
    else body.appendChild(renderText(card.textTh));
    if (card.untranslated) body.appendChild(el('div', 'vda-th-line vda-th-partial', '(มี ' + card.untranslated + ' ประโยคที่ยังเป็นต้นฉบับอังกฤษ — กำลังทยอยแปล)'));
    b.appendChild(body);
    b.appendChild(el('div', 'vda-th-credit', CREDIT));
    return b;
  }

  function buildMissing(id) {
    var b = el('div', CLS + ' vda-th-block vda-th-missing');
    b.setAttribute(ATTR_ID, id || '?');
    b.setAttribute('data-vda-th-missing', '1');
    b.appendChild(el('div', 'vda-th-line', 'ยังไม่มีคำแปลไทยสำหรับ ' + (id || 'การ์ดใบนี้')));
    return b;
  }

  /** Overlays are skipped for cards that print no ability text (textEn "-") or that opt out with overlay:false. */
  function wantsOverlay(card) { return card.overlay !== false && card.textEn.trim() !== '-'; }

  /**
   * Where the printed text box is, as % of the image box. The printed box is bottom-anchored just above the
   * name bar (~84.5%) and grows upwards with the amount of text (calibrated against the 20 cards of the
   * prototype deck). Per-card override: "box": {"top": 60, "height": 24}.
   */
  function overlayGeometry(card) {
    if (card.box && card.box.top != null && card.box.height != null) {
      return { left: card.box.left != null ? card.box.left : 3, top: card.box.top, width: card.box.width != null ? card.box.width : 94, height: card.box.height, fs: 3.4 };
    }
    if (card.landscape) return { left: 2.5, top: 31.5, width: 52, height: 40.5, fs: 4.2 };
    var bottom = /order/.test(card.cardType || '') ? 87.2 : 84.6;
    var top = Math.max(48, Math.min(74, 70 - 0.027 * card.textEn.length));
    return { left: 3, top: top, width: 94, height: bottom - top, fs: 3.5 };
  }

  function fontScale(card, fs) {
    var n = card.textTh.length;
    if (n > 380) return fs * 0.8;
    if (n > 260) return fs * 0.88;
    if (n > 160) return fs * 0.95;
    return fs;
  }

  /** Shrink the font, then grow the box upwards, until the Thai text fits (scrolling remains as the last resort). */
  function fitOverlay(ov, tries) {
    var body = ov.querySelector('.vda-th-ov-body');
    if (!body) return;
    if (!body.clientHeight) { if ((tries || 0) < 3 && window.requestAnimationFrame) window.requestAnimationFrame(function () { if (ov.isConnected) fitOverlay(ov, (tries || 0) + 1); }); return; }
    var fs = parseFloat(body.style.getPropertyValue('--vda-fs')) || 3.4;
    var overflow = function () { return body.scrollHeight - body.clientHeight > 1; };
    var guard = 0;
    while (overflow() && fs > 2.9 && guard++ < 12) { fs *= 0.95; body.style.setProperty('--vda-fs', fs.toFixed(2) + 'cqw'); }
    var top = parseFloat(ov.style.top), h = parseFloat(ov.style.height);
    var bottom = top + h;
    while (overflow() && top > 46 && guard++ < 40) { top -= 1.5; ov.style.top = top.toFixed(1) + '%'; ov.style.height = (bottom - top).toFixed(1) + '%'; }
    while (overflow() && fs > 2.4 && guard++ < 60) { fs *= 0.96; body.style.setProperty('--vda-fs', fs.toFixed(2) + 'cqw'); }
  }

  function buildOverlay(id, card, mode) {
    var g = overlayGeometry(card);
    var o = el('div', CLS + ' vda-th-ov');
    o.setAttribute(ATTR_ID, id);
    o.setAttribute('data-vda-th-mode', mode);
    o.setAttribute('aria-hidden', 'true');
    o.style.pointerEvents = 'none';
    o.style.left = g.left + '%';
    o.style.top = g.top + '%';
    o.style.width = g.width + '%';
    o.style.height = g.height + '%';
    var box = el('div', 'vda-th-ov-box');
    var body = el('div', 'vda-th-ov-body');
    body.style.setProperty('--vda-fs', fontScale(card, g.fs).toFixed(2) + 'cqw');
    body.appendChild(renderText(card.textTh));
    if (mode !== 'table' && mode !== 'tile') body.style.pointerEvents = 'auto';
    box.appendChild(body);
    box.appendChild(el('div', 'vda-th-ov-credit', CREDIT));
    o.appendChild(box);
    o.appendChild(el('span', 'vda-th-ov-chip', 'ไทย'));
    return o;
  }

  /* ------------------------------------------------------------------ */
  /* Idempotent sync primitives                                         */
  /* ------------------------------------------------------------------ */

  function directChildOverlay(host) {
    for (var i = 0; i < host.children.length; i++) {
      var c = host.children[i];
      if (c.classList.contains('vda-th-ov')) return c;
    }
    return null;
  }

  /** Ensure `host` has exactly one overlay for `id` (or none when desired=false). */
  function syncOverlay(host, id, desired, mode) {
    var cur = directChildOverlay(host);
    var found = desired ? lookup(id) : null;
    if (found && !wantsOverlay(found.card)) found = null;
    if (!found) {
      if (cur) cur.remove();
      if (host.hasAttribute('data-vda-th-rel')) host.removeAttribute('data-vda-th-rel');
      return;
    }
    if (cur && cur.getAttribute(ATTR_ID) === found.id && cur.getAttribute('data-vda-th-mode') === mode) return;
    if (cur) cur.remove();
    if (!host.hasAttribute('data-vda-th-rel') && window.getComputedStyle(host).position === 'static') host.setAttribute('data-vda-th-rel', '1');
    var ov = buildOverlay(found.id, found.card, mode);
    if (/^(dark)$/.test(doc.documentElement.getAttribute('data-theme') || '') && mode !== 'table') ov.className += ' vda-th-ov-dark';
    host.appendChild(ov);
    fitOverlay(ov, 0);
  }

  /** Ensure a text block sits right before `anchor` (insert='before') or after it ('after'). */
  function syncBlock(anchor, insert, id, desired, opts) {
    if (!anchor || !anchor.parentNode) return;
    var sib = insert === 'before' ? anchor.previousElementSibling : anchor.nextElementSibling;
    var cur = sib && sib.classList.contains('vda-th-block') ? sib : null;
    var found = desired ? lookup(id) : null;
    var wantMissing = desired && !found && opts && opts.showMissing && id;
    if (!found && !wantMissing) { if (cur) cur.remove(); return; }
    var wantId = found ? found.id : id;
    var wantKind = found ? 'ok' : 'missing';
    var curKind = cur ? (cur.hasAttribute('data-vda-th-missing') ? 'missing' : 'ok') : null;
    if (cur && cur.getAttribute(ATTR_ID) === wantId && curKind === wantKind) return;
    if (cur) cur.remove();
    var blk = found ? buildBlock(found.id, found.card, opts) : buildMissing(id);
    anchor.parentNode.insertBefore(blk, insert === 'before' ? anchor : anchor.nextSibling);
  }

  function setHide(nodes, on) {
    Array.prototype.forEach.call(nodes, function (n) {
      if (on) { if (!n.hasAttribute('data-vda-th-hide')) n.setAttribute('data-vda-th-hide', '1'); }
      else if (n.hasAttribute('data-vda-th-hide')) n.removeAttribute('data-vda-th-hide');
    });
  }

  /* ------------------------------------------------------------------ */
  /* Scan                                                               */
  /* ------------------------------------------------------------------ */

  function scanPlayPanel() {
    var panels = doc.querySelectorAll('.ft-left');
    Array.prototype.forEach.call(panels, function (panel) {
      var link = panel.querySelector('a.ft-detail-image');
      var ability = panel.querySelector('.ft-ability');
      var id = null;
      if (link) id = normalizeId(link.getAttribute('href')) || imgId(link);
      var found = lookup(id);
      if (ability) {
        syncBlock(ability, 'before', id, settings.text, { toggle: true, showMissing: !!id });
        setHide([ability], settings.text && !!found);
      }
      if (link) syncOverlay(link, id, settings.bigOverlay && !!found, 'panel');
    });
  }

  function scanDialog() {
    var dialogs = doc.querySelectorAll('dialog.card-dialog[open]');
    Array.prototype.forEach.call(dialogs, function (dlg) {
      var section = dlg.querySelector('.card-dialog-ability');
      var art = dlg.querySelector('.card-dialog-art');
      var id = null;
      var badge = dlg.querySelector('.card-detail-tags .num, .badge.num');
      if (badge) id = normalizeId(badge.textContent);
      if (!id && art) id = imgId(art);
      var found = lookup(id);
      if (section) {
        var head = section.querySelector('.ability-head');
        if (head) syncBlock(head, 'after', id, settings.text, { toggle: true, showMissing: !!id });
        var paras = [];
        Array.prototype.forEach.call(section.children, function (c) { if (c.tagName === 'P' && c.classList.contains('ability')) paras.push(c); });
        setHide(paras, settings.text && !!found);
      }
      if (art) {
        var cards = art.querySelectorAll('.card-art');
        for (var i = 0; i < cards.length; i++) {
          if (cards[i].closest('.printing-picker')) continue;
          syncOverlay(cards[i], id, settings.bigOverlay && !!found, 'dialog');
          break;
        }
      }
    });
  }

  function scanCardPage() {
    var detail = doc.querySelector('.card-detail');
    if (!detail) return;
    var id = normalizeId(window.location.pathname);
    var found = lookup(id);
    var blocks = detail.querySelector('.text-blocks');
    if (blocks) {
      var cur = blocks.querySelector(':scope > .vda-th-sec');
      var desired = settings.text && found;
      if (!desired) { if (cur) cur.remove(); }
      else if (!cur || cur.getAttribute(ATTR_ID) !== found.id) {
        if (cur) cur.remove();
        var sec = el('section', CLS + ' text-block vda-th-sec');
        sec.setAttribute(ATTR_ID, found.id);
        var inner = buildBlock(found.id, found.card, null);
        inner.style.margin = '0';
        sec.appendChild(inner);
        blocks.insertBefore(sec, blocks.firstChild);
      }
    }
    var art = detail.querySelector('.card-detail-art .card-art');
    if (art) syncOverlay(art, id, settings.bigOverlay && !!found, 'page');
  }

  function scanTiles() {
    var arts = doc.querySelectorAll('.tile .card-art, .tile-button .card-art');
    Array.prototype.forEach.call(arts, function (art) {
      if (art.closest('dialog.card-dialog')) return;
      var id = imgId(art);
      syncOverlay(art, id, settings.bigOverlay && !!lookup(id), 'tile');
    });
  }

  function scanTable() {
    var cardsEls = doc.querySelectorAll('.ft-card');
    Array.prototype.forEach.call(cardsEls, function (host) {
      if (host.closest('.ft-left')) return;
      if (isFaceDown(host)) {
        // never touch face-down cards; clean up only if we had decorated it before it was flipped
        var stale = directChildOverlay(host);
        if (stale) { stale.remove(); host.removeAttribute('data-vda-th-rel'); }
        return;
      }
      var id = imgId(host);
      syncOverlay(host, id, settings.tableOverlay && !!lookup(id), 'table');
    });
  }

  function removeAllInjected() {
    Array.prototype.forEach.call(doc.querySelectorAll('.' + CLS + '.vda-th-block, .' + CLS + '.vda-th-sec, .' + CLS + '.vda-th-ov'), function (n) { n.remove(); });
    Array.prototype.forEach.call(doc.querySelectorAll('[data-vda-th-hide]'), function (n) { n.removeAttribute('data-vda-th-hide'); });
    Array.prototype.forEach.call(doc.querySelectorAll('[data-vda-th-rel]'), function (n) { n.removeAttribute('data-vda-th-rel'); });
  }

  var scanning = false;
  function scan() {
    if (scanning) return;
    scanning = true;
    try {
      ensureStyle();
      if (settings.showOrig) doc.documentElement.setAttribute('data-vda-th-orig', '1'); else doc.documentElement.removeAttribute('data-vda-th-orig');
      scanPlayPanel();
      scanDialog();
      scanCardPage();
      scanTiles();
      scanTable();
      refreshBar();
    } finally {
      scanning = false;
      if (observer) observer.takeRecords();
    }
  }

  /* ------------------------------------------------------------------ */
  /* Floating control bar                                               */
  /* ------------------------------------------------------------------ */

  var bar = null;
  var BTN = [
    { key: 'text', label: 'แปลไทย' },
    { key: 'bigOverlay', label: 'Overlay การ์ดใหญ่' },
    { key: 'tableOverlay', label: 'Overlay บนโต๊ะ' }
  ];
  function onOff(v) { return v ? 'เปิด' : 'ปิด'; }

  function buildBar() {
    bar = el('div', CLS + ' vda-th-bar');
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'VGDD แปลไทย');
    var pill = el('div', 'vda-th-pill');
    var extra = el('div', 'vda-th-extra');
    BTN.forEach(function (d, i) {
      var b = el('button', i === 0 ? 'vda-th-main' : '');
      b.type = 'button';
      b.setAttribute('data-vda-th-key', d.key);
      if (i === 0) pill.appendChild(b); else extra.appendChild(b);
    });
    extra.appendChild(el('span', 'vda-th-credit-s', CREDIT));
    pill.appendChild(extra);
    var more = el('button', 'vda-th-more', '⚙');
    more.type = 'button';
    more.title = 'ตั้งค่า แปลไทย';
    more.setAttribute('data-vda-th-act', 'more');
    pill.appendChild(more);
    bar.appendChild(pill);
    bar.addEventListener('click', function (ev) {
      var t = ev.target.closest && ev.target.closest('button');
      if (!t) return;
      ev.stopPropagation();
      var key = t.getAttribute('data-vda-th-key');
      if (key) { setSetting(key, !settings[key]); return; }
      if (t.getAttribute('data-vda-th-act') === 'more') { setSetting('barOpen', !settings.barOpen); }
    });
    (doc.body || doc.documentElement).appendChild(bar);
  }

  function refreshBar() {
    if (!bar || !bar.isConnected) { if (bar) bar.remove(); buildBar(); }
    bar.setAttribute('data-open', settings.barOpen ? '1' : '0');
    Array.prototype.forEach.call(bar.querySelectorAll('button[data-vda-th-key]'), function (b) {
      var key = b.getAttribute('data-vda-th-key');
      var d = BTN.filter(function (x) { return x.key === key; })[0];
      var txt = d.label + ': ' + onOff(settings[key]);
      if (b.textContent !== txt) b.textContent = txt;
      b.setAttribute('aria-pressed', settings[key] ? 'true' : 'false');
    });
  }

  function setSetting(key, value) {
    if (!(key in DEFAULTS)) return;
    settings[key] = !!value;
    saveSettings();
    if (key === 'text' && !settings.text) removeTextOnly();
    if (key === 'bigOverlay' && !settings.bigOverlay) removeOverlaysExcept('table');
    if (key === 'tableOverlay' && !settings.tableOverlay) removeOverlaysOnly('table');
    scan();
  }
  function removeTextOnly() {
    Array.prototype.forEach.call(doc.querySelectorAll('.vda-th-block, .vda-th-sec'), function (n) { n.remove(); });
    Array.prototype.forEach.call(doc.querySelectorAll('[data-vda-th-hide]'), function (n) { n.removeAttribute('data-vda-th-hide'); });
  }
  function removeOverlaysOnly(mode) {
    Array.prototype.forEach.call(doc.querySelectorAll('.vda-th-ov[data-vda-th-mode="' + mode + '"]'), function (n) { cleanHost(n); });
  }
  function removeOverlaysExcept(mode) {
    Array.prototype.forEach.call(doc.querySelectorAll('.vda-th-ov'), function (n) { if (n.getAttribute('data-vda-th-mode') !== mode) cleanHost(n); });
  }
  function cleanHost(ov) {
    var host = ov.parentNode;
    ov.remove();
    if (host && host.removeAttribute) host.removeAttribute('data-vda-th-rel');
  }

  /* "show original" toggle inside text blocks (event delegation, survives re-renders) */
  doc.addEventListener('click', function (ev) {
    var t = ev.target && ev.target.closest && ev.target.closest('[data-vda-th-act="orig"]');
    if (!t) return;
    ev.preventDefault();
    ev.stopPropagation();
    settings.showOrig = !settings.showOrig;
    saveSettings();
    Array.prototype.forEach.call(doc.querySelectorAll('.vda-th-orig-toggle'), function (b) { b.textContent = settings.showOrig ? 'ซ่อนต้นฉบับ EN/JP' : 'ดูต้นฉบับ EN/JP'; });
    scan();
  }, true);

  /* ------------------------------------------------------------------ */
  /* Observer                                                           */
  /* ------------------------------------------------------------------ */

  var timer = null;
  function schedule() {
    if (timer) return;
    timer = setTimeout(function () { timer = null; scan(); }, 60);
  }

  var observer = null;
  function startObserver() {
    if (typeof MutationObserver !== 'function') return;
    observer = new MutationObserver(function (records) {
      for (var i = 0; i < records.length; i++) {
        var r = records[i];
        if (r.type === 'attributes') { if (!isOurs(r.target)) { schedule(); return; } continue; }
        if (isOurs(r.target)) continue;
        var changed = false;
        var j;
        for (j = 0; j < r.addedNodes.length && !changed; j++) if (!isOurs(r.addedNodes[j]) && r.addedNodes[j].nodeType === 1) changed = true;
        for (j = 0; j < r.removedNodes.length && !changed; j++) if (r.removedNodes[j].nodeType === 1) changed = true;
        if (changed) { schedule(); return; }
      }
    });
    observer.observe(doc.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['href', 'src', 'open', 'data-down'] });
  }

  /* ------------------------------------------------------------------ */

  window.VDA_TH = {
    __loaded: true,
    version: VERSION,
    credit: CREDIT,
    normalizeId: normalizeId,
    get cardCount() { return cardCount(); },
    lookup: lookup,
    setData: function (d) { var ok = setData(d); if (ok) scan(); return ok; },
    hasCard: function (id) { return !!lookup(normalizeId(id) || id); },
    getSettings: function () { return Object.assign({}, settings); },
    setSetting: setSetting,
    rescan: scan,
    removeAll: removeAllInjected
  };

  function start() { loadData(function () { scan(); }); scan(); startObserver(); }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start); else start();
})();
