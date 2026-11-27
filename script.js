/* =========================================================================
   IMAGINE CITY — INTERACTIVE STORY & ATMOSPHERE ENGINE (script.js)
   School of Digital Media (SDM)
   ========================================================================= */

// =========================================================================
// 1. STATE & CONSTANTS
// =========================================================================
const STORAGE_KEY_CUSTOM_IMAGES = 'imagine_city_custom_images_v1';

const MAJORS = {
  DGA: {
    code: 'DGA',
    shortName: 'Digital Arts (DGA)',
    districtName: 'ย่านศิลป์: ตรอกจินตนาการ',
    title: 'นักรังสรรค์จินตนาการ',
    colorHex: '#f472b6',
    badgeClass: 'text-pink-300 border-pink-400/40 bg-pink-500/15',
    description:
      'เธอใช้ปลายพู่กันและจินตนาการปลุกชีวิตให้เมืองที่ซีดจาง เปลี่ยนความว่างเปล่าให้กลายเป็นงานศิลปะที่สะกดทุกสายตา',
    quote: '“สีสันไม่ได้หายไปไหน มันแค่รอคนที่กล้าฝันหยิบมันขึ้นมาวาดใหม่อีกครั้ง”'
  },
  DGD: {
    code: 'DGD',
    shortName: 'Digital Graphic Design (DGD)',
    districtName: 'ย่านดีไซน์: ถนนเอกลักษณ์',
    title: 'นักสร้างอัตลักษณ์แห่งธานี',
    colorHex: '#38bdf8',
    badgeClass: 'text-sky-300 border-sky-400/40 bg-sky-500/15',
    description:
      'เธอมองเห็นระเบียบท่ามกลางความสับสน จัดวางสัญลักษณ์และอัตลักษณ์ให้เมืองกลับมามีตัวตนที่ชัดเจนและสื่อสารกับผู้คนได้อีกครั้ง',
    quote: '“ดีไซน์ที่ดีไม่ใช่แค่ความสวยงาม แต่คือการทำให้เมืองทั้งเมืองพูดภาษาเดียวกัน”'
  },
  IGD: {
    code: 'IGD',
    shortName: 'Interactive & Game Design (IGD)',
    districtName: 'ย่านเกม: สนามแห่งการเล่น',
    title: 'นักสร้างเป้าหมายแห่งเกม',
    colorHex: '#34d399',
    badgeClass: 'text-emerald-300 border-emerald-400/40 bg-emerald-500/15',
    description:
      'เธอเปลี่ยนความกลัวและอุปสรรคให้กลายเป็นความท้าทายที่ชวนค้นหา สร้างกติกาและแรงบันดาลใจให้ชาวเมืองกล้าก้าวไปข้างหน้า',
    quote: '“ทุกด่านที่มืดมิด ล้วนซ่อนกลไกที่รอให้ผู้กล้าเข้ามาค้นพบและเอาชนะ”'
  },
  AFX: {
    code: 'AFX',
    shortName: 'Animation & Visual Effects (AFX)',
    districtName: 'ย่านภาพยนตร์: กำแพงแห่งเรื่องราว',
    title: 'ผู้มอบชีวิตแด่ภาพ',
    colorHex: '#fbbf24',
    badgeClass: 'text-amber-300 border-amber-400/40 bg-amber-500/15',
    description:
      'เธอมอบจังหวะการเคลื่อนไหวและแสงเงาให้เรื่องราวที่หยุดนิ่ง ปลุกความทรงจำและอารมณ์ของชาวเมืองให้โลดแล่นมีชีวิตชีวา',
    quote: '“เพียงหนึ่งเฟรมที่ขยับ แสงเงาก็สามารถเล่าเรื่องราวแทนคำพูดนับพัน”'
  },
  DEN: {
    code: 'DEN',
    shortName: 'Digital Entertainment (DEN)',
    districtName: 'ย่านบันเทิง: เวทีแห่งตัวตน',
    title: 'ผู้รวมใจให้เป็นหนึ่ง',
    colorHex: '#c084fc',
    badgeClass: 'text-purple-300 border-purple-400/40 bg-purple-500/15',
    description:
      'เธอคือศูนย์กลางของเสียงเพลง แสงไฟ และพลังของผู้คน เชื่อมโยงหัวใจที่โดดเดี่ยวให้กลับมาเต้นเป็นจังหวะเดียวกันบนเวทีแห่งความหวัง',
    quote: '“แสงไฟบนเวทีจะสว่างที่สุด เมื่อผู้คนต่างยืนเคียงข้างและเปล่งเสียงไปด้วยกัน”'
  }
};

// ลำดับฉากทั้งหมดในเกม
const SCENES = [
  {
    id: 'prologue',
    chapterTag: 'บทนำ • ก่อนออกเดินทาง',
    landmarkIcon: '🕯️',
    landmarkName: 'ชายขอบหมอกแห่ง Imagine City',
    imgId: 'img_prologue',
    progress: 6,
    colorPercent: 0,
    title: 'เสียงกระซิบจากเมืองไร้สี',
    narrative:
      'หมอกหนาทึบปกคลุมซากเมืองที่เคยรุ่งเรือง สีสันทั้งหมดถูกดูดกลืนจนเหลือเพียงเงาขาวดำ มีเพียงตะเกียงวิญญาณในมือเธอที่ยังส่องแสงสีฟ้าจางๆ... ก่อนก้าวข้ามประตูเมือง เธอตั้งใจจะพกสิ่งใดติดตัวไว้เป็นหลักยึด?',
    choices: [
      { text: 'สมุดสเก็ตช์เปล่าที่พร้อมแต่งแต้มภาพในฝัน', scores: { DGA: 2, AFX: 1 } },
      { text: 'เข็มทิศและแผนผังสัญลักษณ์ของเมืองเก่า', scores: { DGD: 2, IGD: 1 } },
      { text: 'กล่องดนตรีไขลานที่ยังบรรเลงทำนองแผ่วเบา', scores: { DEN: 2, AFX: 1 } }
    ]
  },
  {
    id: 'scene_1.1',
    chapterTag: 'บทที่ 1 • ตื่นขึ้นในเมืองไร้สี',
    landmarkIcon: '🏚️',
    landmarkName: 'ฉาก 1.1: ซากจัตุรัสกลางเมือง',
    imgId: 'img_scene_1.1',
    progress: 13,
    colorPercent: 6,
    title: 'ตื่นขึ้นมาท่ามกลางความเงียบงัน',
    narrative:
      'ทันทีที่ก้าวพ้นม่านหมอก อาคารสูงตระหง่านตั้งตระหง่านราวกับรูปปั้นหินไร้ชีวิต ดวงไฟวิญญาณดวงน้อยลอยวนรอบตัวเธอคล้ายกำลังชี้ทาง เธอเลือกที่จะสำรวจสิ่งใดก่อน?',
    choices: [
      { text: 'เพ่งมองลวดลายจิตรกรรมที่ซีดจางบนกำแพงหิน', scores: { DGA: 2 } },
      { text: 'สังเกตป้ายบอกทางและสัญลักษณ์ที่แตกหักตามเสาไฟ', scores: { DGD: 2 } },
      { text: 'ลองแตะกลไกแท่นหินประหลาดกลางลานกว้าง', scores: { IGD: 2 } }
    ]
  },
  {
    id: 'scene_1.2',
    chapterTag: 'บทที่ 1 • ตื่นขึ้นในเมืองไร้สี',
    landmarkIcon: '🎒',
    landmarkName: 'ฉาก 1.2: ตรอกแห่งความทรงจำ',
    imgId: 'img_scene_1.2',
    progress: 20,
    colorPercent: 12,
    title: 'ของติดตัวที่เรืองแสง',
    narrative:
      'ท่ามกลางเศษซากปรักหักพัง มีวัตถุชิ้นหนึ่งส่องประกายตอบรับกับตะเกียงในมือเธออย่างน่าประหลาด สิ่งนั้นคืออะไร?',
    choices: [
      { text: 'เลนส์แก้วโบราณที่มองเห็นภาพเคลื่อนไหวในอดีต', scores: { AFX: 2, DGA: 1 } },
      { text: 'ไมโครโฟนและเครื่องขยายเสียงขนาดพกพา', scores: { DEN: 2 } },
      { text: 'ลูกเต๋ารูนเรืองแสงที่เปลี่ยนรูปร่างได้ตามความคิด', scores: { IGD: 2, DGD: 1 } }
    ]
  },
  {
    id: 'scene_1.3',
    chapterTag: 'บทที่ 1 • ตื่นขึ้นในเมืองไร้สี',
    landmarkIcon: '🧭',
    landmarkName: 'ฉาก 1.3: ทางแยกห้าสาย',
    imgId: 'img_scene_1.3',
    progress: 27,
    colorPercent: 18,
    title: 'ทางแยกห้าสายใจกลางหมอก',
    narrative:
      'ถนนเบื้องหน้าแยกออกเป็น 5 เส้นทาง แต่ละสายมีกลิ่นอายของพลังสร้างสรรค์ที่แตกต่างกัน เส้นทางไหนที่ดึงดูดหัวใจของเธอมากที่สุด?',
    choices: [
      { text: 'เส้นทางที่มีละอองสีลอยฟุ้งดั่งภาพวาดมีชีวิต', scores: { DGA: 2 } },
      { text: 'เส้นทางที่เรียงรายด้วยซุ้มประตูเรขาคณิตสุดประณีต', scores: { DGD: 2 } },
      { text: 'เส้นทางที่เต็มไปด้วยแท่นกระโดดและปริศนาแสงไฟ', scores: { IGD: 2 } },
      { text: 'เส้นทางที่ฉายเงาเรื่องราวเคลื่อนไหวบนผนังตึก', scores: { AFX: 2 } },
      { text: 'เส้นทางที่ได้ยินเสียงจังหวะดนตรีและเสียงเชียร์ก้องกังวาน', scores: { DEN: 2 } }
    ]
  },
  {
    id: 'scene_2.1',
    chapterTag: 'บทที่ 2 • ปัญหาของชาวเมือง',
    landmarkIcon: '🌉',
    landmarkName: 'ฉาก 2.1: สะพานที่พังครึ่งหนึ่ง',
    imgId: 'img_scene_2.1',
    progress: 35,
    colorPercent: 25,
    title: 'สะพานที่ขาดสะบั้นกลางหุบเหว',
    narrative:
      'ชาวเมืองกลุ่มหนึ่งยืนลังเลอยู่หน้าสะพานหินที่พังทลายไปครึ่งหนึ่ง ไม่มีใครกล้าข้ามไปยังอีกฝั่ง เธอจะช่วยพวกเขาสร้างทางข้ามอย่างไร?',
    choices: [
      { text: 'ออกแบบโครงสร้างสะพานชั่วคราวให้สมดุลและปลอดภัย', scores: { DGD: 2, IGD: 1 } },
      { text: 'วาดเส้นแสงเชื่อมช่องว่างให้กลายเป็นสะพานแห่งจินตนาการ', scores: { DGA: 2, AFX: 1 } },
      { text: 'สร้างเกมท้าทายให้ทุกคนช่วยกันต่อชิ้นส่วนสะพานทีละขั้น', scores: { IGD: 2, DEN: 1 } }
    ]
  },
  {
    id: 'scene_2.2',
    chapterTag: 'บทที่ 2 • ปัญหาของชาวเมือง',
    landmarkIcon: '💧',
    landmarkName: 'ฉาก 2.2: ลานน้ำพุที่แห้งเหือด',
    imgId: 'img_scene_2.2',
    progress: 43,
    colorPercent: 32,
    title: 'เด็กน้อยที่ลืมรอยยิ้ม',
    narrative:
      'เด็กน้อยคนหนึ่งนั่งกอดเข่าร้องไห้อยู่ข้างน้ำพุที่หยุดไหล เพราะจำไม่ได้แล้วว่าโลกที่มีสีสันเคยสนุกแค่ไหน เธอจะปลอบโยนเด็กคนนี้อย่างไร?',
    choices: [
      { text: 'ฉายภาพเงาตัวละครเต้นรำสุดมหัศจรรย์ให้ดูบนกำแพง', scores: { AFX: 2, DGA: 1 } },
      { text: 'ร้องเพลงและสร้างจังหวะปรบมือชวนเด็กน้อยขยับตาม', scores: { DEN: 2 } },
      { text: 'ชวนเล่นเกมทายปริศนาซ่อนหาแสงไฟรอบลานน้ำพุ', scores: { IGD: 2 } }
    ]
  },
  {
    id: 'scene_2.3',
    chapterTag: 'บทที่ 2 • ปัญหาของชาวเมือง',
    landmarkIcon: '🏮',
    landmarkName: 'ฉาก 2.3: ร้านเก่าแก่ที่ใกล้ปิดตัว',
    imgId: 'img_scene_2.3',
    progress: 51,
    colorPercent: 40,
    title: 'ร้านแห่งความทรงจำที่ถูกลืม',
    narrative:
      'ช่างฝีมือชราเตรียมปิดประตูร้านเก่าแก่เป็นครั้งสุดท้าย เพราะไม่มีผู้คนแวะเวียนเข้ามาอีกเลย เธอจะช่วยปลุกชีวิตให้ร้านนี้อย่างไร?',
    choices: [
      { text: 'ออกแบบป้ายหน้าร้านและเอกลักษณ์ใหม่ให้โดดเด่นสะดุดตา', scores: { DGD: 3 } },
      { text: 'วาดภาพจิตรกรรมเล่าเรื่องราวอันอบอุ่นของร้านบนผนัง', scores: { DGA: 3 } },
      { text: 'จัดแสดงโชว์เล็กๆ หน้าร้านเพื่อดึงดูดผู้คนให้กลับมามุงดู', scores: { DEN: 2, AFX: 1 } }
    ]
  },
  {
    id: 'scene_district',
    chapterTag: 'บทที่ 3 • ย่านของเธอ',
    landmarkIcon: '✨',
    landmarkName: 'ย่านแห่งพลังสร้างสรรค์',
    imgId: 'img_district_DGA',
    dynamicDistrict: true,
    progress: 60,
    colorPercent: 50,
    title: 'เสียงสะท้อนจากย่านที่คุ้นเคย',
    narrative:
      'เมื่อแสงสีเริ่มแผ่ขยาย ดวงไฟวิญญาณนำเธอมายังย่านที่ตอบรับกับพลังในตัวเธอมากที่สุด อาคารรอบด้านค่อยๆ เปลี่ยนจากสีเทาหม่นเป็นประกายเรืองรอง เธอตัดสินใจฝากอะไรไว้ ณ ที่แห่งนี้?',
    choices: [
      { text: 'ผลงานศิลปะต้นแบบที่จุดประกายแรงบันดาลใจไม่รู้จบ', scores: { DGA: 2 } },
      { text: 'ระบบสัญลักษณ์นำทางที่เชื่อมทุกย่านเข้าด้วยกัน', scores: { DGD: 2 } },
      { text: 'กลไกการเล่นแบบอินเทอร์แอคทีฟที่ตอบสนองต่อผู้คน', scores: { IGD: 2 } },
      { text: 'ฉากภาพเคลื่อนไหวเสมือนจริงที่เล่าประวัติศาสตร์เมือง', scores: { AFX: 2 } },
      { text: 'เวทีเปิดที่ใครก็สามารถขึ้นมาร่วมแสดงความสามารถได้', scores: { DEN: 2 } }
    ]
  },
  {
    id: 'scene_gate',
    chapterTag: 'บททดสอบ • ประตูหินผา',
    landmarkIcon: '⛩️',
    landmarkName: 'ด่านทดสอบหน้าประตูหินผา',
    imgId: 'img_scene_gate',
    progress: 68,
    colorPercent: 58,
    title: 'ผู้พิทักษ์แห่งเงามืด',
    narrative:
      'ประตูหินผาขนาดมหึมาขวางทางเข้าสู่ใจกลางเมือง คำจารึกบนบานประตูถามว่า “เมื่อความมืดพยายามกลืนกินความฝัน อะไรคืออาวุธที่แท้จริงของนักสร้างสรรค์?”',
    choices: [
      { text: 'จินตนาการที่ไร้ขอบเขตและการกล้าถ่ายทอดออกมา', scores: { DGA: 2, AFX: 1 } },
      { text: 'ความเข้าใจผู้คนและการสื่อสารที่ตรงจุด', scores: { DGD: 2, DEN: 1 } },
      { text: 'การทดลองแก้ปัญหาอย่างไม่ยอมแพ้จนกว่าจะผ่านด่าน', scores: { IGD: 3 } }
    ]
  },
  {
    id: 'scene_4.1',
    chapterTag: 'บทที่ 4 • พลังของการร่วมมือ',
    landmarkIcon: '🤝',
    landmarkName: 'ฉาก 4.1: ลานรวมพลนักเดินทาง',
    imgId: 'img_scene_4.1',
    progress: 76,
    colorPercent: 66,
    title: 'พบเพื่อนร่วมทางทั้งสี่',
    narrative:
      'หลังผ่านประตูหินผา เธอได้พบกับนักเดินทางอีก 4 คนที่ถือตะเกียงคนละสี ทุกคนต่างมีเป้าหมายเดียวกันคือการฟื้นฟูเวทีเทศกาลกลางเมือง เธอจะเริ่มต้นพูดคุยกับพวกเขาอย่างไร?',
    choices: [
      { text: 'แชร์ภาพร่างและไอเดียภาพรวมของเทศกาลในฝันให้ทุกคนเห็น', scores: { DGA: 2, DGD: 1 } },
      { text: 'วางแผนแบ่งหน้าที่และกำหนดเป้าหมายแต่ละช่วงให้ชัดเจน', scores: { IGD: 2, DGD: 1 } },
      { text: 'สร้างบรรยากาศที่เป็นกันเองและปลุกพลังใจให้ทุกคนฮึกเหิม', scores: { DEN: 2, AFX: 1 } }
    ]
  },
  {
    id: 'scene_4.2',
    chapterTag: 'บทที่ 4 • พลังของการร่วมมือ',
    landmarkIcon: '⚡',
    landmarkName: 'ฉาก 4.2: จุดตัดทางความคิด',
    imgId: 'img_scene_4.2',
    progress: 83,
    colorPercent: 74,
    title: 'เมื่อความเห็นไม่ตรงกัน',
    narrative:
      'ระหว่างเตรียมงานเทศกาล เพื่อนๆ เริ่มถกเถียงกันว่าควรเน้นความสวยงาม การเล่าเรื่อง หรือความสนุกของงานก่อนดี บรรยากาศเริ่มตึงเครียด เธอจะคลี่คลายสถานการณ์นี้อย่างไร?',
    choices: [
      { text: 'รวมไอเดียของทุกคนมาจัดวางโครงสร้างใหม่ให้ลงตัว', scores: { DGD: 2, IGD: 1 } },
      { text: 'ทำตัวอย่างภาพเคลื่อนไหวสั้นๆ ให้เห็นว่าทุกอย่างผสานกันได้', scores: { AFX: 2, DGA: 1 } },
      { text: 'เปิดพื้นที่ให้ทุกคนได้แสดงจุดเด่นของตัวเองบนเวทีเดียวกัน', scores: { DEN: 2, IGD: 1 } }
    ]
  },
  {
    id: 'scene_5.1',
    chapterTag: 'บทที่ 5 • แสงสว่างแห่งเทศกาล',
    landmarkIcon: '🎭',
    landmarkName: 'ฉาก 5.1: เวทีใหญ่กลางเมือง',
    imgId: 'img_scene_5.1',
    progress: 90,
    colorPercent: 85,
    title: 'ก้าวขึ้นสู่เวทีแห่งความหวัง',
    narrative:
      'ผู้คนทั้งเมืองมารวมตัวกันหน้าเวทีใหญ่ในความมืดสลัว ทันทีที่เธอและเพื่อนๆ ก้าวขึ้นเวที แสงสปอตไลต์ดวงแรกส่องลงมา เธอเลือกที่จะรับหน้าที่ใดในช่วงเวลาสำคัญนี้?',
    choices: [
      { text: 'เนรมิตฉากหลังและงานศิลป์ตระการตาให้สะกดทั้งจัตุรัส', scores: { DGA: 2 } },
      { text: 'ควบคุมอัตลักษณ์ภาพและกราฟิกบนจอหลักทั้งหมด', scores: { DGD: 2 } },
      { text: 'คุมระบบอินเทอร์แอคทีฟให้ผู้ชมร่วมสนุกกับเวทีได้แบบเรียลไทม์', scores: { IGD: 2 } },
      { text: 'ปล่อยเอฟเฟกต์แสงสีและแอนิเมชันทะยานขึ้นสู่ท้องฟ้า', scores: { AFX: 2 } },
      { text: 'นำเสียงเพลงและพลังการแสดงปลุกใจชาวเมืองทั้งเมือง', scores: { DEN: 2 } }
    ]
  },
  {
    id: 'scene_5.2',
    chapterTag: 'บทที่ 5 • แสงสว่างแห่งเทศกาล',
    landmarkIcon: '🌈',
    landmarkName: 'ฉาก 5.2: จัตุรัสแห่งสีสัน',
    imgId: 'img_scene_5.2',
    progress: 96,
    colorPercent: 100,
    title: 'สีสันกลับคืนสู่ Imagine City!',
    narrative:
      'คลื่นแสงสีพวยพุ่งออกจากเวทีหลัก ซึมซาบไปตามอาคาร สะพาน และท้องฟ้า หมอกทมิฬสลายหายไปจนหมดสิ้น เสียงโห่ร้องแห่งความยินดีดังกึกก้องไปทั่วเมืองแห่งจินตนาการ!',
    choices: [
      { text: 'ก้าวสู่ประตูสุดท้ายเพื่อรับบัตรผ่านนักเดินทาง (Passport)', nextAction: 'passport' }
    ]
  }
];

// Game State
let gameState = {
  currentSceneIndex: 0,
  history: [],
  scores: { DGA: 0, DGD: 0, IGD: 0, AFX: 0, DEN: 0 },
  playerName: '',
  isEnding: false,
  isPassport: false,
  soundEnabled: true
};

let audioCtx = null;

// =========================================================================
// 2. GOOGLE DRIVE IMAGE FALLBACK HELPER & CUSTOM IMAGE STORAGE
// =========================================================================
function handleGDriveImgError(imgEl, driveId) {
  if (!imgEl) return;
  const step = parseInt(imgEl.dataset.fallbackStep || '0', 10);
  if (step === 0) {
    imgEl.dataset.fallbackStep = '1';
    imgEl.src = `https://lh3.googleusercontent.com/d/${driveId}=w1920`;
  } else if (step === 1) {
    imgEl.dataset.fallbackStep = '2';
    imgEl.src = `https://drive.google.com/uc?export=view&id=${driveId}`;
  } else {
    imgEl.dataset.broken = '1';
    imgEl.classList.add('hidden');
  }
}

function getCustomImagesMap() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY_CUSTOM_IMAGES) || '{}');
  } catch (e) {
    return {};
  }
}

function saveCustomImagesMap(map) {
  try {
    localStorage.setItem(STORAGE_KEY_CUSTOM_IMAGES, JSON.stringify(map));
  } catch (e) {
    console.warn('Unable to save custom images to localStorage:', e);
  }
}

function applySavedCustomImages() {
  const map = getCustomImagesMap();
  Object.keys(map).forEach((imgId) => {
    const el = document.getElementById(imgId);
    if (el && map[imgId]) {
      delete el.dataset.broken;
      el.src = map[imgId];
    }
  });
}

// =========================================================================
// 3. WEB AUDIO API — AMBIENT HORROR, SFX & BACKGROUND MUSIC (.MP3)
// =========================================================================
let ambientDroneStarted = false;
let droneGainNode = null;
let droneFilterNode = null;
let droneOsc1 = null;
let droneOsc2 = null;

let bgMusicAudio = null;
let currentMusicSrc = '';

function initAudio() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  if (audioCtx && !ambientDroneStarted && gameState.soundEnabled) {
    startDarkAmbientDrone();
  }
}

function startDarkAmbientDrone() {
  try {
    if (!audioCtx || ambientDroneStarted) return;
    ambientDroneStarted = true;
    const now = audioCtx.currentTime;

    droneOsc1 = audioCtx.createOscillator();
    droneOsc2 = audioCtx.createOscillator();
    droneFilterNode = audioCtx.createBiquadFilter();
    droneGainNode = audioCtx.createGain();

    droneOsc1.type = 'sawtooth';
    droneOsc1.frequency.setValueAtTime(55, now);
    droneOsc2.type = 'sine';
    droneOsc2.frequency.setValueAtTime(82.41, now);

    droneFilterNode.type = 'lowpass';
    droneFilterNode.frequency.setValueAtTime(150, now);

    droneGainNode.gain.setValueAtTime(0.022, now);

    droneOsc1.connect(droneFilterNode);
    droneOsc2.connect(droneFilterNode);
    droneFilterNode.connect(droneGainNode);
    droneGainNode.connect(audioCtx.destination);

    droneOsc1.start(now);
    droneOsc2.start(now);
  } catch (e) {}
}

function updateAmbientMood(mood = 'grim') {
  if (!audioCtx || !droneFilterNode || !droneOsc2 || !droneGainNode || !gameState.soundEnabled) return;
  try {
    const now = audioCtx.currentTime;
    if (mood === 'festival') {
      droneFilterNode.frequency.setTargetAtTime(320, now, 0.5);
      droneOsc2.frequency.setTargetAtTime(110, now, 0.5);
      droneGainNode.gain.setTargetAtTime(0.028, now, 0.5);
    } else if (mood === 'district') {
      droneFilterNode.frequency.setTargetAtTime(220, now, 0.5);
      droneOsc2.frequency.setTargetAtTime(98, now, 0.5);
      droneGainNode.gain.setTargetAtTime(0.025, now, 0.5);
    } else {
      droneFilterNode.frequency.setTargetAtTime(145, now, 0.5);
      droneOsc2.frequency.setTargetAtTime(82.41, now, 0.5);
      droneGainNode.gain.setTargetAtTime(0.022, now, 0.5);
    }
  } catch (e) {}
}

function playBgm(src, volume = 0.25) {
  if (!src) return;
  try {
    if (!bgMusicAudio) {
      bgMusicAudio = new Audio();
      bgMusicAudio.loop = true;
    }
    if (currentMusicSrc !== src) {
      bgMusicAudio.src = src;
      currentMusicSrc = src;
    }
    bgMusicAudio.volume = gameState.soundEnabled ? volume : 0;
    if (gameState.soundEnabled && bgMusicAudio.paused) {
      bgMusicAudio.play().catch((err) => {
        console.error('เล่นเพลงไม่สำเร็จ:', err);
      });
    }
  } catch (e) {}
}

function playTone(type = 'click') {
  if (!gameState.soundEnabled) return;
  try {
    initAudio();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'whisper') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(680, now + 0.09);
      gain.gain.setValueAtTime(0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.11);
    } else if (type === 'choice') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(580, now + 0.18);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.23);
    } else if (type === 'triumph') {
      const notes = [392.0, 493.88, 587.33, 783.99];
      notes.forEach((freq, idx) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, now + idx * 0.08);
        g.gain.setValueAtTime(0.06, now + idx * 0.08);
        g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.55);
        o.connect(g);
        g.connect(audioCtx.destination);
        o.start(now + idx * 0.08);
        o.stop(now + idx * 0.08 + 0.56);
      });
    }
  } catch (e) {}
}

function toggleSound() {
  gameState.soundEnabled = !gameState.soundEnabled;
  const onIcon = document.getElementById('soundIconOn');
  const offIcon = document.getElementById('soundIconOff');
  const titleIndicator = document.getElementById('titleSoundIndicator');

  if (gameState.soundEnabled) {
    onIcon?.classList.remove('hidden');
    offIcon?.classList.add('hidden');
    if (titleIndicator) titleIndicator.textContent = '🔊';
    initAudio();
    if (droneGainNode && audioCtx) {
      droneGainNode.gain.setTargetAtTime(0.022, audioCtx.currentTime, 0.2);
    }
    if (bgMusicAudio && currentMusicSrc) {
      bgMusicAudio.volume = 0.25;
      bgMusicAudio.play().catch(() => {});
    }
    playTone('whisper');
  } else {
    onIcon?.classList.add('hidden');
    offIcon?.classList.remove('hidden');
    if (titleIndicator) titleIndicator.textContent = '🔇';
    if (droneGainNode && audioCtx) {
      droneGainNode.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.1);
    }
    if (bgMusicAudio) {
      bgMusicAudio.volume = 0;
      bgMusicAudio.pause();
    }
  }
}
// =========================================================================
// 4. TITLE SCREEN, EXIT SCREEN & MODAL CONTROLS
// =========================================================================
function enterGameFromTitle(resetAll = false) {
  initAudio();
  playTone('choice');
  playBgm('bgm-district.mp3', 0.25);

  const titleOverlay = document.getElementById('titleScreenOverlay');
  if (titleOverlay) {
    titleOverlay.classList.add('opacity-0', 'pointer-events-none', 'transition-opacity', 'duration-500');
    setTimeout(() => {
      titleOverlay.classList.add('hidden');
      titleOverlay.classList.remove('opacity-0', 'pointer-events-none');
    }, 500);
  }

  if (resetAll || gameState.currentSceneIndex === 0) {
    resetGameState();
  }
  renderCurrentView();
}

function returnToTitleScreen() {
  playTone('whisper');
  document.getElementById('exitScreenOverlay')?.classList.add('hidden');
  document.getElementById('exitScreenOverlay')?.classList.remove('flex');
  const titleOverlay = document.getElementById('titleScreenOverlay');
  if (titleOverlay) {
    titleOverlay.classList.remove('hidden');
  }
}

function openExitScreen() {
  playTone('whisper');
  const exitEl = document.getElementById('exitScreenOverlay');
  if (exitEl) {
    exitEl.classList.remove('hidden');
    exitEl.classList.add('flex');
  }
}

function openHowToPlayModal() {
  playTone('whisper');
  showModal({
    icon: '🕯️',
    title: 'วิธีเล่น Imagine City',
    body: 'ออกเดินทางผ่านเมืองที่สูญเสียสีสัน เลือกการตัดสินใจที่สะท้อนตัวตนและความถนัดของคุณในแต่ละสถานการณ์ ทุกทางเลือกจะค่อยๆ เติมแสงสีคืนสู่เมือง และค้นพบสายอาชีพดิจิทัลที่ตรงกับตัวคุณที่สุด!',
    actions: [
      {
        label: 'เริ่มออกเดินทางเลย',
        primary: true,
        onClick: () => {
          closeModal();
          enterGameFromTitle(false);
        }
      },
      {
        label: 'ปิดหน้าต่าง',
        primary: false,
        onClick: closeModal
      }
    ]
  });
}

function confirmRestartInGame() {
  playTone('whisper');
  showModal({
    icon: '↻',
    title: 'เริ่มต้นการเดินทางใหม่?',
    body: 'ความคืบหน้าและแสงสีที่รวบรวมไว้ในรอบนี้จะถูกรีเซ็ตกลับไปที่จุดเริ่มต้น',
    actions: [
      {
        label: 'ยืนยันเริ่มใหม่',
        primary: true,
        onClick: () => {
          closeModal();
          resetGameState();
          renderCurrentView();
        }
      },
      {
        label: 'เล่นต่อ',
        primary: false,
        onClick: closeModal
      }
    ]
  });
}

function showModal({ icon = '🕯️', title = 'แจ้งเตือน', body = '', actions = [] }) {
  const modal = document.getElementById('customModal');
  if (!modal) return;

  document.getElementById('modalIcon').textContent = icon;
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').textContent = body;

  const actionsContainer = document.getElementById('modalActions');
  actionsContainer.innerHTML = '';

  const btnList = actions.length
    ? actions
    : [{ label: 'ตกลง', primary: true, onClick: closeModal }];

  btnList.forEach((act) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = act.label;
    btn.className = act.primary
      ? 'w-full py-3 px-5 rounded-2xl font-semibold text-slate-950 bg-gradient-to-r from-cyan-200 via-teal-300 to-cyan-400 hover:brightness-110 transition cursor-pointer'
      : 'w-full py-3 px-5 rounded-2xl font-medium text-slate-200 bg-white/10 hover:bg-white/20 border border-white/10 transition cursor-pointer';
    btn.onclick = act.onClick;
    actionsContainer.appendChild(btn);
  });

  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeModal() {
  const modal = document.getElementById('customModal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

// =========================================================================
// 5. GAMEPLAY LOGIC, SCORING & NAVIGATION
// =========================================================================
function resetGameState() {
  gameState = {
    ...gameState,
    currentSceneIndex: 0,
    history: [],
    scores: { DGA: 0, DGD: 0, IGD: 0, AFX: 0, DEN: 0 },
    isEnding: false,
    isPassport: false
  };
}

function getTopMajorCode() {
  const entries = Object.entries(gameState.scores);
  entries.sort((a, b) => b[1] - a[1]);
  return entries[0][0] || 'DGA';
}

function handleChoiceSelect(choiceIndex) {
  playTone('choice');
  const scene = SCENES[gameState.currentSceneIndex];
  const choice = scene.choices[choiceIndex];
  if (!choice) return;

  // Save snapshot to history for Back button
  gameState.history.push({
    sceneIndex: gameState.currentSceneIndex,
    scores: { ...gameState.scores },
    isPassport: gameState.isPassport,
    isEnding: gameState.isEnding
  });

  // Add scores
  if (choice.scores) {
    Object.entries(choice.scores).forEach(([major, pts]) => {
      gameState.scores[major] = (gameState.scores[major] || 0) + pts;
    });
  }

  // Trigger walking animation on traveler
  const traveler = document.getElementById('travelerGroup');
  if (traveler) {
    traveler.classList.add('char-walking');
    setTimeout(() => traveler.classList.remove('char-walking'), 950);
  }

  if (choice.nextAction === 'passport') {
    gameState.isPassport = true;
    gameState.isEnding = false;
  } else if (gameState.currentSceneIndex < SCENES.length - 1) {
    gameState.currentSceneIndex += 1;
  } else {
    gameState.isPassport = true;
  }

  renderCurrentView();
}

function goBack() {
  if (gameState.history.length === 0) return;
  playTone('whisper');
  const prev = gameState.history.pop();
  gameState.currentSceneIndex = prev.sceneIndex;
  gameState.scores = { ...prev.scores };
  gameState.isPassport = prev.isPassport;
  gameState.isEnding = prev.isEnding;
  renderCurrentView();
}

function submitPassportAndRevealEnding(event) {
  if (event) event.preventDefault();
  const input = document.getElementById('travelerNameInput');
  const nameVal = input ? input.value.trim() : '';
  gameState.playerName = nameVal || 'นักเดินทางนิรนาม';
  gameState.isPassport = false;
  gameState.isEnding = true;

  playTone('triumph');
  renderCurrentView();
}

// =========================================================================
// 6. VIEW RENDERING (STAGE + STORY PANEL)
// =========================================================================
function updateVisualStage({ imgId, landmarkIcon, landmarkName, chapterTag, progress, colorPercent, endingMajorCode = null }) {
  // Update Header Tag & Color Meter
  const headerTag = document.getElementById('headerChapterTag');
  if (headerTag) headerTag.textContent = chapterTag;

  const colorBar = document.getElementById('colorMeterBar');
  const colorLabel = document.getElementById('colorPercentLabel');
  if (colorBar) colorBar.style.width = `${colorPercent}%`;
  if (colorLabel) colorLabel.textContent = `${colorPercent}%`;

  // Update CSS Variable for Panorama Color Wipe & Image Desaturation
  document.documentElement.style.setProperty('--color-wipe', `${colorPercent}%`);

  // Update Landmark Badge
  const iconEl = document.getElementById('stageLandmarkIcon');
  const nameEl = document.getElementById('stageLandmarkName');
  if (iconEl) iconEl.textContent = landmarkIcon;
  if (nameEl) nameEl.textContent = landmarkName;

  // Update Traveler Position & Ground Path Progress
  const traveler = document.getElementById('travelerGroup');
  const groundProgress = document.getElementById('groundPathProgress');
  const clampedPos = Math.min(82, Math.max(8, progress));
  if (traveler) traveler.style.left = `${clampedPos}%`;
  if (groundProgress) groundProgress.style.width = `${Math.min(100, progress)}%`;

  // Update Waypoint Dots
  const dotsContainer = document.getElementById('waypointDots');
  if (dotsContainer) {
    dotsContainer.innerHTML = SCENES.map((s, idx) => {
      const isDone = idx < gameState.currentSceneIndex || gameState.isPassport || gameState.isEnding;
      const isCurrent = idx === gameState.currentSceneIndex && !gameState.isPassport && !gameState.isEnding;
      const cls = isCurrent
        ? 'w-2.5 h-2.5 bg-cyan-300 shadow-[0_0_8px_#22d3ee]'
        : isDone
          ? 'w-1.5 h-1.5 bg-teal-400/80'
          : 'w-1.5 h-1.5 bg-white/20';
      return `<span class="rounded-full transition-all ${cls}"></span>`;
    }).join('');
  }

  // Toggle Scene Background Images
  document.querySelectorAll('.scene-bg-img').forEach((img) => {
    img.classList.add('hidden');
    img.classList.remove('active-scene');
  });

  if (imgId) {
    const activeImg = document.getElementById(imgId);
    if (activeImg && !activeImg.dataset.broken) {
      activeImg.classList.remove('hidden');
      requestAnimationFrame(() => activeImg.classList.add('active-scene'));
    }
  }

  // Render Ending Character Overlay if on Ending Screen
  const propOverlay = document.getElementById('scenePropOverlay');
  if (propOverlay) {
    if (endingMajorCode) {
      const charImgEl = document.getElementById(`img_ending_char_${endingMajorCode}`);
      const charSrc = charImgEl ? charImgEl.src : '';
      const majorInfo = MAJORS[endingMajorCode];

      propOverlay.innerHTML = `
        <div class="flex flex-col items-center justify-center panel-enter">
          <div class="relative">
            <div class="absolute inset-0 rounded-full blur-2xl opacity-60" style="background:${majorInfo.colorHex};"></div>
            <img src="${charSrc}" alt="${majorInfo.title}" referrerpolicy="no-referrer"
              class="relative w-44 h-44 sm:w-56 sm:h-56 object-contain ending-char-float" />
          </div>
          <span class="mt-2 px-3.5 py-1 rounded-full bg-black/75 border border-white/20 text-xs font-semibold text-amber-200 backdrop-blur-md shadow-lg">
            ${majorInfo.title} • ${majorInfo.code}
          </span>
        </div>
      `;
    } else {
      propOverlay.innerHTML = '';
    }
  }

  // Show/Hide Back Button
  const backBtn = document.getElementById('headerBackBtn');
  if (backBtn) {
    if (gameState.history.length > 0 && !gameState.isEnding) {
      backBtn.classList.remove('hidden');
    } else {
      backBtn.classList.add('hidden');
    }
  }
}

function renderCurrentView() {
  const storyPanel = document.getElementById('storyActionPanel');
  if (!storyPanel) return;

  // 1. ENDING SCREEN
  if (gameState.isEnding) {
    const topCode = getTopMajorCode();
    const major = MAJORS[topCode];

    updateAmbientMood('festival');
    playBgm('bgm-district.mp3', 0.28);

    updateVisualStage({
      imgId: 'img_result',
      landmarkIcon: '🎆',
      landmarkName: 'คืนเทศกาล Imagine Design Event',
      chapterTag: 'บทสรุป • คืนสีสันสำเร็จ',
      progress: 92,
      colorPercent: 100,
      endingMajorCode: topCode
    });

    storyPanel.innerHTML = `
      <div class="max-w-lg mx-auto w-full space-y-5 panel-enter">
        <div class="flex items-center justify-between gap-2">
          <span class="px-3 py-1 rounded-full text-xs font-semibold border ${major.badgeClass}">
            ${major.shortName}
          </span>
          <button type="button" onclick="openSceneImageManager()"
            class="px-3 py-1 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-[11px] text-slate-300 transition cursor-pointer">
            🖼️ จัดการรูปฉาก
          </button>
        </div>

        <div class="p-5 sm:p-6 rounded-3xl bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-white/15 shadow-2xl space-y-3">
          <div class="text-xs uppercase tracking-widest text-amber-300/90 font-semibold">
            บัตรผ่านนักเดินทางแห่ง IMAGINE CITY
          </div>
          <h2 class="text-2xl sm:text-3xl font-bold text-white leading-tight">
            ${major.title}
          </h2>
          <p class="text-sm text-cyan-200 font-medium">
            ผู้ถือบัตร: <span class="text-white underline decoration-cyan-400/60">${escapeHtml(gameState.playerName)}</span>
          </p>
          <p class="text-slate-300 text-sm sm:text-base leading-relaxed pt-1">
            ${major.description}
          </p>
          <blockquote class="p-3.5 rounded-2xl bg-black/45 border-l-2 border-amber-300 text-xs sm:text-sm text-amber-100/90 italic">
            ${major.quote}
          </blockquote>
        </div>

        <!-- Score Breakdown Bars -->
        <div class="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2.5">
          <div class="text-xs font-semibold text-slate-400">สัดส่วนพลังสร้างสรรค์ของคุณ</div>
          ${renderScoreBreakdown()}
        </div>

        <div class="flex flex-col sm:flex-row gap-2.5 pt-1">
          <button type="button" onclick="confirmRestartInGame()"
            class="flex-1 py-3.5 px-5 rounded-2xl font-semibold text-sm text-slate-950 bg-gradient-to-r from-cyan-200 via-teal-300 to-amber-300 hover:brightness-110 transition shadow-lg cursor-pointer">
            ↻ เล่นอีกครั้งเพื่อค้นหาเส้นทางอื่น
          </button>
          <button type="button" onclick="returnToTitleScreen()"
            class="py-3.5 px-5 rounded-2xl font-medium text-sm text-slate-200 bg-white/10 hover:bg-white/20 border border-white/10 transition cursor-pointer">
            กลับหน้าหลัก
          </button>
        </div>
      </div>
    `;
    return;
  }

  // 2. PASSPORT INPUT SCREEN
  if (gameState.isPassport) {
    updateAmbientMood('festival');
    playBgm('bgm-district.mp3', 0.25);

    updateVisualStage({
      imgId: 'img_passport',
      landmarkIcon: '🛂',
      landmarkName: 'ประตูสุดท้าย: บัตรผ่านนักเดินทาง',
      chapterTag: 'ประตูสุดท้าย • จารึกนามนักเดินทาง',
      progress: 88,
      colorPercent: 100
    });

    storyPanel.innerHTML = `
      <form onsubmit="submitPassportAndRevealEnding(event)" class="max-w-lg mx-auto w-full space-y-5 panel-enter">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-300/35 text-xs text-amber-200 font-medium">
          <span>✨</span>
          <span>เมืองทั้งเมืองกลับมามีชีวิตอีกครั้ง</span>
        </div>

        <h2 class="text-2xl sm:text-3xl font-bold text-white leading-snug">
          จารึกชื่อของคุณลงบนบัตรผ่านนักเดินทาง
        </h2>
        <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
          แสงสีแห่ง Imagine City ได้จดจำทุกการตัดสินใจของคุณไว้แล้ว กรอกชื่อหรือนามแฝงของคุณเพื่อรับฉายาและสายพลังสร้างสรรค์ประจำตัว
        </p>

        <div class="space-y-2">
          <label for="travelerNameInput" class="block text-xs font-medium text-slate-400">
            ชื่อนักเดินทาง (Traveler Name)
          </label>
          <input id="travelerNameInput" type="text" maxlength="32" placeholder="พิมพ์ชื่อเล่น หรือนามแฝงของคุณ..."
            value="${escapeHtml(gameState.playerName)}"
            class="w-full px-4 py-3.5 rounded-2xl bg-black/60 border border-white/20 focus:border-cyan-300 focus:outline-none text-white placeholder-slate-500 text-sm sm:text-base transition" />
        </div>

        <button type="submit"
          class="w-full py-3.5 px-6 rounded-2xl font-bold text-sm sm:text-base text-slate-950 bg-gradient-to-r from-cyan-200 via-teal-300 to-amber-300 hover:brightness-110 transition shadow-[0_0_25px_rgba(34,211,238,0.3)] cursor-pointer">
          เปิดเผยตัวตนและรับบัตรผ่าน →
        </button>
      </form>
    `;
    return;
  }

  // 3. STANDARD STORY SCENE
  const scene = SCENES[gameState.currentSceneIndex];
  const topCode = getTopMajorCode();
  const topMajor = MAJORS[topCode];

  const activeImgId = scene.dynamicDistrict ? `img_district_${topCode}` : scene.imgId;
  const activeLandmarkName = scene.dynamicDistrict ? topMajor.districtName : scene.landmarkName;

  if (scene.dynamicDistrict || scene.id === 'scene_5.1' || scene.id === 'scene_5.2') {
    updateAmbientMood('district');
    playBgm('bgm-district.mp3', 0.6);
  } else {
    updateAmbientMood('grim');
    playBgm('bgm-district.mp3', 0.6);
  }

  updateVisualStage({
    imgId: activeImgId,
    landmarkIcon: scene.landmarkIcon,
    landmarkName: activeLandmarkName,
    chapterTag: scene.chapterTag,
    progress: scene.progress,
    colorPercent: scene.colorPercent
  });

  storyPanel.innerHTML = `
    <div class="max-w-lg mx-auto w-full space-y-5 panel-enter">
      <!-- Top Meta Row -->
      <div class="flex items-center justify-between gap-2">
        <span class="text-xs font-medium text-cyan-300/90 tracking-wide">
          ฉากที่ ${gameState.currentSceneIndex + 1} / ${SCENES.length}
        </span>
        <button type="button" onclick="openSceneImageManager()"
          class="px-2.5 py-1 rounded-full bg-white/[0.05] hover:bg-white/15 border border-white/10 text-[11px] text-slate-400 hover:text-slate-200 transition cursor-pointer">
          🖼️ เปลี่ยนรูปฉาก
        </button>
      </div>

      <!-- Scene Title & Narrative -->
      <div class="space-y-3">
        <h2 class="text-xl sm:text-2xl lg:text-[1.65rem] font-bold text-white leading-snug">
          ${scene.title}
        </h2>
        <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
          ${scene.narrative}
        </p>
      </div>

      <!-- Interactive Choices -->
      <div class="space-y-2.5 pt-2">
        ${scene.choices
          .map(
            (choice, idx) => `
          <button type="button" onmouseenter="playTone('whisper')" onclick="handleChoiceSelect(${idx})"
            class="choice-btn w-full text-left p-3.5 sm:p-4 rounded-2xl bg-white/[0.05] border border-white/10 text-slate-100 flex items-center justify-between gap-3 cursor-pointer group">
            <span class="text-sm sm:text-[15px] leading-snug font-normal group-hover:text-cyan-200 transition-colors">
              ${choice.text}
            </span>
            <span class="w-7 h-7 rounded-full bg-white/5 group-hover:bg-cyan-400/20 border border-white/10 group-hover:border-cyan-300/50 flex items-center justify-center text-xs text-slate-400 group-hover:text-cyan-200 shrink-0 transition">
              →
            </span>
          </button>
        `
          )
          .join('')}
      </div>
    </div>
  `;
}

function renderScoreBreakdown() {
  const total = Object.values(gameState.scores).reduce((sum, v) => sum + v, 0) || 1;
  return Object.values(MAJORS)
    .map((m) => {
      const val = gameState.scores[m.code] || 0;
      const pct = Math.round((val / total) * 100);
      return `
        <div class="space-y-1">
          <div class="flex justify-between text-[11px]">
            <span class="text-slate-300 font-medium">${m.code} — ${m.title}</span>
            <span class="text-slate-400">${pct}%</span>
          </div>
          <div class="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div class="h-full rounded-full transition-all duration-700" style="width:${pct}%; background:${m.colorHex};"></div>
          </div>
        </div>
      `;
    })
    .join('');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// =========================================================================
// 7. SCENE IMAGE MANAGER MODAL (UPLOAD / URL CUSTOMIZATION)
// =========================================================================
function openSceneImageManager() {
  playTone('whisper');
  const modal = document.getElementById('sceneImageModal');
  const listContainer = document.getElementById('sceneImageListContainer');
  if (!modal || !listContainer) return;

  const imgs = Array.from(document.querySelectorAll('#sceneImagesBank img'));
  listContainer.innerHTML = imgs
    .map((img) => {
      const id = img.id;
      const label = img.alt || id;
      const currentSrc = img.src || '';
      return `
        <div class="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <img id="preview_${id}" src="${currentSrc}" alt="${escapeHtml(label)}" referrerpolicy="no-referrer"
            class="w-20 h-14 rounded-xl object-cover bg-slate-900 border border-white/15 shrink-0" />
          <div class="flex-1 min-w-0 w-full space-y-1.5">
            <div class="text-xs font-semibold text-white truncate">${escapeHtml(label)} <span class="text-slate-500 font-normal">(${id})</span></div>
            <div class="flex flex-col sm:flex-row gap-2">
              <input type="text" value="${escapeHtml(currentSrc)}" placeholder="วางลิงก์รูปภาพ URL..."
                onchange="updateSingleSceneImage('${id}', this.value)"
                class="flex-1 px-3 py-1.5 rounded-xl bg-black/60 border border-white/15 text-xs text-slate-200 focus:border-cyan-300 focus:outline-none" />
              <label class="px-3 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/30 text-xs text-cyan-200 font-medium text-center cursor-pointer shrink-0 transition">
                อัปโหลดไฟล์
                <input type="file" accept="image/*" class="hidden" onchange="handleSceneFileUpload('${id}', this)" />
              </label>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeSceneImageManager() {
  const modal = document.getElementById('sceneImageModal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  renderCurrentView();
}

function updateSingleSceneImage(imgId, newUrl) {
  const trimmed = (newUrl || '').trim();
  if (!trimmed) return;
  const target = document.getElementById(imgId);
  const preview = document.getElementById(`preview_${imgId}`);
  if (target) {
    delete target.dataset.broken;
    target.src = trimmed;
  }
  if (preview) {
    preview.src = trimmed;
  }
  const map = getCustomImagesMap();
  map[imgId] = trimmed;
  saveCustomImagesMap(map);
}

function handleSceneFileUpload(imgId, inputEl) {
  const file = inputEl.files && inputEl.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const dataUrl = e.target.result;
    updateSingleSceneImage(imgId, dataUrl);
  };
  reader.readAsDataURL(file);
}

function clearAllCustomSceneImages() {
  localStorage.removeItem(STORAGE_KEY_CUSTOM_IMAGES);
  showModal({
    icon: '🧹',
    title: 'ล้างรูปภาพที่กำหนดเองแล้ว',
    body: 'ระบบจะรีเฟรชหน้าจอเพื่อคืนค่ารูปภาพต้นฉบับของเกมทั้งหมด',
    actions: [
      {
        label: 'รีเฟรชตอนนี้',
        primary: true,
        onClick: () => window.location.reload()
      }
    ]
  });
}

// =========================================================================
// 8. CANVAS ATMOSPHERIC EFFECTS (TITLE LANTERN WISPS & STAGE FOG/ASH)
// =========================================================================
function initAtmosphericCanvases() {
  // 1. Title Screen Canvas (Floating Soul Wisps & Fog)
  const titleCanvas = document.getElementById('titleAtmosphereCanvas');
  if (titleCanvas) {
    const ctx = titleCanvas.getContext('2d');
    const wisps = Array.from({ length: 28 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1 + Math.random() * 2.5,
      vx: (Math.random() - 0.5) * 0.0006,
      vy: -0.0004 - Math.random() * 0.0008,
      alpha: 0.2 + Math.random() * 0.6
    }));

    function drawTitleCanvas() {
      if (!titleCanvas.offsetParent) {
        requestAnimationFrame(drawTitleCanvas);
        return;
      }
      titleCanvas.width = titleCanvas.clientWidth;
      titleCanvas.height = titleCanvas.clientHeight;
      ctx.clearRect(0, 0, titleCanvas.width, titleCanvas.height);

      wisps.forEach((w) => {
        w.x += w.vx;
        w.y += w.vy;
        if (w.y < 0) w.y = 1;
        if (w.x < 0) w.x = 1;
        if (w.x > 1) w.x = 0;

        const px = w.x * titleCanvas.width;
        const py = w.y * titleCanvas.height;

        const grad = ctx.createRadialGradient(px, py, 0, px, py, w.r * 5);
        grad.addColorStop(0, `rgba(103, 232, 249, ${w.alpha})`);
        grad.addColorStop(1, 'rgba(34, 211, 238, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, w.r * 5, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(drawTitleCanvas);
    }
    drawTitleCanvas();
  }

  // 2. Stage Weather Canvas (Drifting Ash & Light Motes)
  const stageCanvas = document.getElementById('stageWeatherCanvas');
  if (stageCanvas) {
    const sCtx = stageCanvas.getContext('2d');
    const motes = Array.from({ length: 35 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 1 + Math.random() * 2,
      speedY: -0.0006 - Math.random() * 0.001,
      driftX: (Math.random() - 0.5) * 0.0008,
      opacity: 0.25 + Math.random() * 0.55
    }));

    function drawStageWeather() {
      stageCanvas.width = stageCanvas.clientWidth;
      stageCanvas.height = stageCanvas.clientHeight;
      sCtx.clearRect(0, 0, stageCanvas.width, stageCanvas.height);

      const isColorful = gameState.isEnding || gameState.isPassport || gameState.currentSceneIndex >= 7;

      motes.forEach((m) => {
        m.y += m.speedY;
        m.x += m.driftX;
        if (m.y < 0) m.y = 1;
        if (m.x < 0) m.x = 1;
        if (m.x > 1) m.x = 0;

        const x = m.x * stageCanvas.width;
        const y = m.y * stageCanvas.height;

        sCtx.fillStyle = isColorful
          ? `rgba(253, 224, 71, ${m.opacity})`
          : `rgba(148, 163, 184, ${m.opacity * 0.7})`;
        sCtx.beginPath();
        sCtx.arc(x, y, m.size, 0, Math.PI * 2);
        sCtx.fill();
      });

      requestAnimationFrame(drawStageWeather);
    }
    drawStageWeather();
  }

  // 3. DOM Floating Spirit Particles
  const container = document.getElementById('particlesContainer');
  if (container && container.children.length === 0) {
    for (let i = 0; i < 16; i++) {
      const dot = document.createElement('div');
      dot.className = 'spirit-particle bg-cyan-200/70';
      const size = 2 + Math.random() * 3;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.bottom = `${Math.random() * 30}%`;
      dot.style.animationDuration = `${4 + Math.random() * 6}s`;
      dot.style.animationDelay = `${Math.random() * 4}s`;
      container.appendChild(dot);
    }
  }
}

// =========================================================================
// 9. INITIALIZE ON DOM READY
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
  applySavedCustomImages();
  initAtmosphericCanvases();
  renderCurrentView();
});