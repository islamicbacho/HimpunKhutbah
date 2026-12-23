const categories = [
  { name: "อีมานและอิบาดะฮ์", icon: "☾" },
  { name: "ครอบครัวและสังคม", icon: "⌂" },
  { name: "จริยธรรมและหัวใจ", icon: "♡" },
  { name: "อัลกุรอานและซุนนะฮ์", icon: "۞" },
  { name: "เดือนสำคัญ", icon: "☼" },
  { name: "เยาวชนและการศึกษา", icon: "✧" },
];

const translations = {
  th: {
    "brand.name": "คุตบะห์",
    "brand.home": "คุตบะห์ กลับหน้าแรก",
    "brand.tagline": "คลังคุตบะห์วันศุกร์",
    "nav.label": "เมนูหลัก",
    "nav.library": "คุตบะห์ทั้งหมด",
    "nav.categories": "หมวดหมู่",
    "nav.about": "เกี่ยวกับคลัง",
    "nav.submit": "ส่งคุตบะห์",
    "language.label": "เลือกภาษา",
    "hero.eyebrow": "คลังความรู้เพื่อชุมชนมุสลิม",
    "hero.title": "เตรียมคุตบะห์ที่มีคุณค่า",
    "hero.subtitle": "แบ่งปันความรู้สู่ชุมชน",
    "hero.description": "รวบรวมคุตบะห์วันศุกร์ที่คัดสรรแล้ว ค้นหาแรงบันดาลใจ อ่านสะดวก และจัดพิมพ์พร้อมใช้",
    "search.label": "ค้นหาคุตบะห์",
    "search.placeholder": "ลองค้นหา เช่น ความอดทน, ครอบครัว, รอมฎอน",
    "search.button": "ค้นหา",
    "hero.searchHint": "ค้นหาได้จากหัวข้อและเนื้อหา",
    "hero.freeHint": "อ่านและพิมพ์ได้ฟรี",
    "hero.archCaption": "คำเตือนใจในวันศุกร์",
    "hero.sermonsInLibrary": "คุตบะห์ในคลัง",
    "hero.variety": "หลากหลาย",
    "hero.categories": "หมวดหมู่เนื้อหา",
    "hero.printReady": "พร้อมจัดพิมพ์",
    "category.eyebrow": "เลือกหัวข้อที่สนใจ",
    "category.title": "ค้นหาตามหมวดหมู่",
    "category.aria": "หมวดหมู่คุตบะห์",
    "category.showAll": "ดูคุตบะห์ทั้งหมด",
    "library.eyebrow": "คลังเนื้อหาของเรา",
    "library.title": "คุตบะห์สำหรับวันศุกร์",
    "library.subtitle": "เลือกอ่าน แบ่งปัน และนำไปปรับใช้ให้เหมาะกับชุมชนของคุณ",
    "sort.label": "เรียงตาม",
    "sort.aria": "เรียงลำดับคุตบะห์",
    "sort.newest": "ใหม่ล่าสุด",
    "sort.oldest": "เก่าที่สุด",
    "sort.title": "ชื่อเรื่อง ก–ฮ",
    "filter.label": "หมวดหมู่",
    "filter.aria": "กรองตามหมวดหมู่",
    "empty.title": "ยังไม่พบคุตบะห์ที่ตรงกับการค้นหา",
    "empty.description": "ลองเปลี่ยนคำค้นหรือเลือกหมวดหมู่อื่น",
    "empty.clear": "ล้างตัวกรอง",
    "empty.collectionTitle": "คลังคุตบะห์ยังว่างอยู่",
    "empty.collectionDescription": "คุตบะห์ที่ผ่านการตรวจสอบและเผยแพร่จะแสดงที่นี่",
    "state.loading": "กำลังโหลดคุตบะห์จากคลังกลาง…",
    "state.error": "โหลดคุตบะห์ไม่สำเร็จ กรุณาตรวจสอบการเชื่อมต่อแล้วลองอีกครั้ง",
    "state.configError": "ตั้งค่าการเชื่อมต่อไม่ครบ กรุณาระบุ Supabase Project URL และ anon key ใน backend-config.js",
    "state.retry": "ลองอีกครั้ง",
    "backend.demoNotice": "โหมดตัวอย่าง: ข้อมูลที่เพิ่มจะอยู่เฉพาะในเบราว์เซอร์เครื่องนี้",
    "contribute.eyebrow": "ร่วมเป็นส่วนหนึ่งของคลัง",
    "contribute.title": "มีคุตบะห์ดี ๆ อยากแบ่งปันไหม?",
    "contribute.description": "ส่งเนื้อหาของคุณเพื่อแบ่งปันความรู้และเป็นประโยชน์แก่พี่น้องในชุมชน",
    "contribute.button": "ส่งคุตบะห์ของคุณ",
    "footer.description": "แบ่งปันความรู้ด้วยความจริงใจ เพื่อประโยชน์ของชุมชน",
    "footer.note": "อ่าน · เรียนรู้ · แบ่งปัน",
    "footer.admin": "สำหรับผู้ตรวจสอบ",
    "dialog.close": "ปิดหน้าต่าง",
    "submit.eyebrow": "แบ่งปันความรู้",
    "submit.title": "ส่งคุตบะห์เข้าคลัง",
    "submit.description": "กรอกข้อมูลและเนื้อหาให้ครบถ้วน คุตบะห์ที่บันทึกจะปรากฏในคลังบนอุปกรณ์นี้",
    "submit.remoteDescription": "ส่งคุตบะห์ให้ผู้ดูแลตรวจสอบก่อนเผยแพร่สู่คลังกลาง",
    "submit.configurationDescription": "ตั้งค่า Supabase ให้ครบก่อนส่งคุตบะห์เข้าคลังกลาง",
    "form.title": "ชื่อคุตบะห์",
    "form.titlePlaceholder": "เช่น ความอดทนในวันที่ยากลำบาก",
    "form.category": "หมวดหมู่",
    "form.author": "ผู้เรียบเรียง",
    "form.authorPlaceholder": "ชื่อผู้เขียน",
    "form.summary": "คำเกริ่นนำ",
    "form.summaryPlaceholder": "อธิบายเนื้อหาโดยย่อ",
    "form.first": "คุตบะห์ที่หนึ่ง",
    "form.firstPlaceholder": "เขียนเนื้อหาคุตบะห์ที่หนึ่งที่นี่",
    "form.second": "คุตบะห์ที่สอง",
    "form.secondPlaceholder": "เขียนเนื้อหาคุตบะห์ที่สอง (ถ้ามี)",
    "form.references": "แหล่งอ้างอิง",
    "form.referencesPlaceholder": "ระบุอายะฮ์ หะดีษ หรือแหล่งที่มา",
    "form.importTitle": "นำเข้าไฟล์ PDF, Word หรือข้อความ",
    "form.importHelp": "รองรับ .pdf, .docx, .txt และ .md ระบบจะอ่านข้อความใส่คุตบะห์ที่หนึ่งและเปลี่ยนเป็นโหมดข้อความอิสระ ไฟล์ต้นฉบับไม่ถูกเก็บ",
    "import.loading": "กำลังอ่านข้อความจากไฟล์…",
    "import.reading": "กำลังอ่านไฟล์…",
    "import.success": "นำเข้าข้อความจาก {name} แล้ว ตรวจทานก่อนบันทึกได้เลย",
    "import.error.unsupported": "รองรับเฉพาะ PDF, Word (.docx), TXT และ MD ไฟล์ Word .doc กรุณาบันทึกเป็น .docx",
    "import.error.tooLarge": "ไฟล์ใหญ่เกินไป ขนาดสูงสุด 15 MB",
    "import.error.tooManyPages": "PDF มีจำนวนหน้าเกิน 100 หน้า กรุณาแบ่งไฟล์แล้วลองใหม่",
    "import.error.noText": "ไม่พบข้อความในไฟล์ PDF อาจเป็นเอกสารสแกนภาพซึ่งต้องใช้ OCR",
    "import.error.tooLong": "ข้อความยาวเกินกำหนด กรุณาแบ่งคุตบะห์เป็นหลายส่วน",
    "import.error.parser": "โหลดเครื่องมืออ่านเอกสารไม่สำเร็จ ตรวจสอบอินเทอร์เน็ตแล้วลองอีกครั้ง",
    "import.error.read": "อ่านไฟล์ไม่สำเร็จ ไฟล์อาจเสียหายหรือมีรหัสผ่าน",
    "form.localNote": "ต้นแบบนี้บันทึกข้อมูลไว้ในเบราว์เซอร์เครื่องนี้เท่านั้น ยังไม่ได้ส่งขึ้นเซิร์ฟเวอร์",
    "form.remoteNote": "คุตบะห์ที่ส่งจะอยู่ในสถานะรอตรวจสอบ และจะแสดงในคลังหลังผู้ดูแลอนุมัติ",
    "form.configurationNote": "กรุณาใส่ Supabase Project URL และ anon key ใน backend-config.js ก่อนใช้งานระบบกลาง",
    "form.cancel": "ยกเลิก",
    "form.save": "บันทึกคุตบะห์",
    "form.submitting": "กำลังส่งคุตบะห์…",
    "template.modeHeading": "รูปแบบการเขียน",
    "template.modeStandard": "แม่แบบมาตรฐาน",
    "template.modeFree": "ข้อความอิสระ / นำเข้าไฟล์",
    "template.instructions": "กรอกเนื้อหาตามลำดับ ระบบจะจัดหัวข้อให้เป็นรูปแบบเดียวกันเมื่อบันทึก",
    "template.firstHeading": "คุตบะห์ที่หนึ่ง",
    "template.openingLabel": "บทเปิดและคำเตือนให้ยำเกรงอัลลอฮ์",
    "template.openingPlaceholder": "เกริ่นนำและเชื่อมเข้าสู่หัวข้อ",
    "template.mainLabel": "ประเด็นหลักและคำอธิบาย",
    "template.mainPlaceholder": "อธิบายหัวข้อและสาระสำคัญให้ชัดเจน",
    "template.evidenceLabel": "หลักฐานจากอัลกุรอานหรือหะดีษ",
    "template.evidencePlaceholder": "ระบุข้อความหลักฐานและคำอธิบาย (ถ้ามี)",
    "template.actionsLabel": "บทเรียนและแนวทางนำไปปฏิบัติ",
    "template.actionsPlaceholder": "สรุปข้อคิดหรือสิ่งที่ผู้ฟังนำไปทำได้",
    "template.closingLabel": "บทสรุปคุตบะห์ที่หนึ่ง",
    "template.closingPlaceholder": "สรุปใจความหรือเชื่อมไปยังคุตบะห์ที่สอง",
    "template.secondHeading": "คุตบะห์ที่สอง",
    "template.reminderLabel": "คำเตือนใจและสรุปสาระสำคัญ",
    "template.reminderPlaceholder": "ย้ำข้อคิดสำคัญอย่างกระชับ",
    "template.duaLabel": "ดุอาอ์",
    "template.duaPlaceholder": "เขียนดุอาอ์ปิดท้าย (ถ้ามี)",
    "template.previewTitle": "ตัวอย่างรูปแบบหลังบันทึก",
    "template.previewHint": "กรอกเนื้อหาเพื่อดูตัวอย่างการจัดลำดับ",
    "template.part.opening": "บทเปิดและคำเตือน",
    "template.part.main": "ประเด็นหลัก",
    "template.part.evidence": "หลักฐาน",
    "template.part.actions": "บทเรียนและแนวทางปฏิบัติ",
    "template.part.closing": "บทสรุป",
    "template.part.reminder": "คำเตือนใจและสรุป",
    "template.part.dua": "ดุอาอ์",
    "card.read": "อ่านคุตบะห์",
    "card.noSummary": "อ่านเนื้อหาคุตบะห์และแหล่งอ้างอิง",
    "card.noAuthor": "ไม่ระบุผู้เรียบเรียง",
    "detail.first": "คุตบะห์ที่หนึ่ง",
    "detail.second": "คุตบะห์ที่สอง",
    "detail.references": "แหล่งอ้างอิง",
    "print.label": "ตั้งค่าการพิมพ์",
    "print.paper": "ขนาดกระดาษ",
    "print.font": "ขนาดตัวอักษร",
    "print.small": "เล็ก",
    "print.normal": "ปกติ",
    "print.large": "ใหญ่",
    "print.larger": "ใหญ่มาก",
    "print.includeReferences": "พิมพ์แหล่งอ้างอิง",
    "print.close": "ปิด",
    "print.button": "พิมพ์ / บันทึก PDF",
    "date.unknown": "ไม่ระบุวันที่",
    "results": "{count} รายการ",
    "category.count": "{count} คุตบะห์",
    "toast.saved": "บันทึกคุตบะห์แล้ว — แสดงในคลังบนอุปกรณ์นี้",
    "toast.saveFailed": "เพิ่มคุตบะห์แล้ว แต่เบราว์เซอร์บันทึกข้อมูลไม่ได้",
    "toast.submitted": "ส่งคุตบะห์แล้ว รอผู้ดูแลตรวจสอบก่อนเผยแพร่",
    "toast.backendError": "ส่งคุตบะห์ไม่สำเร็จ กรุณาตรวจสอบการเชื่อมต่อแล้วลองอีกครั้ง",
    "toast.imported": "นำเข้าเนื้อหาจาก {name} แล้ว",
    "toast.importFailed": "อ่านไฟล์ไม่สำเร็จ กรุณาลองเลือกไฟล์ .txt หรือ .md",
    "fallback.member": "สมาชิกคลัง",
    "category.iman": "อีมานและอิบาดะฮ์",
    "category.family": "ครอบครัวและสังคม",
    "category.ethics": "จริยธรรมและหัวใจ",
    "category.quran": "อัลกุรอานและซุนนะฮ์",
    "category.seasons": "เดือนสำคัญ",
    "category.youth": "เยาวชนและการศึกษา",
  },
  ms: {
    "brand.name": "Khutbah",
    "brand.home": "Khutbah — kembali ke laman utama",
    "brand.tagline": "Koleksi khutbah Jumaat",
    "nav.label": "Menu utama",
    "nav.library": "Semua khutbah",
    "nav.categories": "Kategori",
    "nav.about": "Tentang koleksi",
    "nav.submit": "Hantar khutbah",
    "language.label": "Pilih bahasa",
    "hero.eyebrow": "Koleksi ilmu untuk masyarakat Islam",
    "hero.title": "Sediakan khutbah yang bermakna",
    "hero.subtitle": "Kongsi ilmu bersama masyarakat",
    "hero.description": "Koleksi khutbah Jumaat pilihan untuk dicari, dibaca dan dicetak dengan mudah.",
    "search.label": "Cari khutbah",
    "search.placeholder": "Cari topik seperti kesabaran, keluarga atau Ramadan",
    "search.button": "Cari",
    "hero.searchHint": "Cari melalui tajuk dan kandungan",
    "hero.freeHint": "Baca dan cetak secara percuma",
    "hero.archCaption": "Peringatan untuk hari Jumaat",
    "hero.sermonsInLibrary": "Khutbah dalam koleksi",
    "hero.variety": "Pelbagai",
    "hero.categories": "Kategori kandungan",
    "hero.printReady": "Sedia untuk dicetak",
    "category.eyebrow": "Pilih topik pilihan anda",
    "category.title": "Cari mengikut kategori",
    "category.aria": "Kategori khutbah",
    "category.showAll": "Lihat semua khutbah",
    "library.eyebrow": "Koleksi kandungan",
    "library.title": "Khutbah untuk hari Jumaat",
    "library.subtitle": "Baca, kongsi dan sesuaikan kandungan untuk komuniti anda",
    "sort.label": "Susun mengikut",
    "sort.aria": "Susun khutbah",
    "sort.newest": "Terbaharu",
    "sort.oldest": "Terlama",
    "sort.title": "Tajuk A–Z",
    "filter.label": "Kategori",
    "filter.aria": "Tapis mengikut kategori",
    "empty.title": "Tiada khutbah yang sepadan ditemui",
    "empty.description": "Cuba kata carian lain atau pilih kategori yang berbeza",
    "empty.clear": "Kosongkan tapisan",
    "empty.collectionTitle": "Koleksi khutbah masih kosong",
    "empty.collectionDescription": "Khutbah yang telah disemak dan diterbitkan akan dipaparkan di sini",
    "state.loading": "Sedang memuatkan khutbah daripada koleksi…",
    "state.error": "Khutbah gagal dimuatkan. Semak sambungan dan cuba lagi.",
    "state.configError": "Tetapan sambungan belum lengkap. Masukkan Supabase Project URL dan anon key dalam backend-config.js.",
    "state.retry": "Cuba lagi",
    "backend.demoNotice": "Mod demo: data yang ditambah hanya disimpan dalam pelayar pada peranti ini.",
    "contribute.eyebrow": "Jadi sebahagian daripada koleksi",
    "contribute.title": "Ada khutbah yang ingin dikongsi?",
    "contribute.description": "Hantar kandungan anda untuk berkongsi ilmu dan memberi manfaat kepada masyarakat.",
    "contribute.button": "Hantar khutbah anda",
    "footer.description": "Berkongsi ilmu dengan ikhlas demi manfaat masyarakat",
    "footer.note": "Baca · Pelajari · Kongsi",
    "footer.admin": "Untuk penyemak",
    "dialog.close": "Tutup tetingkap",
    "submit.eyebrow": "Kongsi ilmu",
    "submit.title": "Hantar khutbah ke koleksi",
    "submit.description": "Lengkapkan maklumat dan kandungan. Khutbah yang disimpan akan muncul dalam koleksi pada peranti ini.",
    "submit.remoteDescription": "Khutbah anda akan disemak oleh penyelia sebelum diterbitkan dalam koleksi.",
    "submit.configurationDescription": "Lengkapkan tetapan Supabase sebelum menghantar khutbah ke koleksi pusat.",
    "form.title": "Tajuk khutbah",
    "form.titlePlaceholder": "Contoh: Kesabaran ketika menghadapi ujian",
    "form.category": "Kategori",
    "form.author": "Disediakan oleh",
    "form.authorPlaceholder": "Nama penulis",
    "form.summary": "Pengenalan ringkas",
    "form.summaryPlaceholder": "Terangkan kandungan secara ringkas",
    "form.first": "Khutbah pertama",
    "form.firstPlaceholder": "Tulis kandungan khutbah pertama di sini",
    "form.second": "Khutbah kedua",
    "form.secondPlaceholder": "Tulis kandungan khutbah kedua (pilihan)",
    "form.references": "Rujukan",
    "form.referencesPlaceholder": "Nyatakan ayat al-Quran, hadis atau sumber",
    "form.importTitle": "Import fail PDF, Word atau teks",
    "form.importHelp": "Menyokong .pdf, .docx, .txt dan .md. Teks akan dimasukkan ke khutbah pertama dan mod teks bebas dipilih. Fail asal tidak disimpan.",
    "import.loading": "Sedang mengekstrak teks daripada fail…",
    "import.reading": "Sedang membaca fail…",
    "import.success": "Teks daripada {name} telah diimport. Semak kandungan sebelum menyimpan.",
    "import.error.unsupported": "Hanya PDF, Word (.docx), TXT dan MD disokong. Simpan fail Word .doc sebagai .docx.",
    "import.error.tooLarge": "Fail terlalu besar. Saiz maksimum ialah 15 MB.",
    "import.error.tooManyPages": "PDF melebihi 100 halaman. Bahagikan fail dan cuba lagi.",
    "import.error.noText": "Tiada teks ditemui dalam PDF. Dokumen imbasan memerlukan OCR.",
    "import.error.tooLong": "Teks melebihi had. Bahagikan khutbah kepada beberapa bahagian.",
    "import.error.parser": "Alat pembaca dokumen gagal dimuatkan. Semak internet dan cuba lagi.",
    "import.error.read": "Fail gagal dibaca. Fail mungkin rosak atau dilindungi kata laluan.",
    "form.localNote": "Prototaip ini hanya menyimpan data dalam pelayar pada peranti ini; data belum dihantar ke pelayan.",
    "form.remoteNote": "Khutbah yang dihantar akan menunggu semakan dan hanya dipaparkan selepas diluluskan.",
    "form.configurationNote": "Masukkan Supabase Project URL dan anon key dalam backend-config.js sebelum menggunakan koleksi pusat.",
    "form.cancel": "Batal",
    "form.save": "Simpan khutbah",
    "form.submitting": "Sedang menghantar khutbah…",
    "template.modeHeading": "Format penulisan",
    "template.modeStandard": "Templat standard",
    "template.modeFree": "Teks bebas / import fail",
    "template.instructions": "Isi kandungan mengikut turutan. Sistem akan menyusun tajuk dalam format yang seragam apabila disimpan.",
    "template.firstHeading": "Khutbah pertama",
    "template.openingLabel": "Pembukaan dan seruan bertakwa kepada Allah",
    "template.openingPlaceholder": "Mulakan mukadimah dan hubungkannya dengan topik",
    "template.mainLabel": "Isi utama dan huraian",
    "template.mainPlaceholder": "Terangkan topik dan mesej utama dengan jelas",
    "template.evidenceLabel": "Dalil daripada al-Quran atau hadis",
    "template.evidencePlaceholder": "Nyatakan dalil dan huraian (jika ada)",
    "template.actionsLabel": "Pengajaran dan amalan",
    "template.actionsPlaceholder": "Rumuskan pengajaran atau amalan yang boleh dilakukan",
    "template.closingLabel": "Penutup khutbah pertama",
    "template.closingPlaceholder": "Rumuskan isi atau hubungkan dengan khutbah kedua",
    "template.secondHeading": "Khutbah kedua",
    "template.reminderLabel": "Peringatan dan rumusan utama",
    "template.reminderPlaceholder": "Ulang isi penting secara ringkas",
    "template.duaLabel": "Doa",
    "template.duaPlaceholder": "Tulis doa penutup (pilihan)",
    "template.previewTitle": "Pratonton format selepas disimpan",
    "template.previewHint": "Isi kandungan untuk melihat susunan khutbah",
    "template.part.opening": "Pembukaan dan peringatan",
    "template.part.main": "Isi utama",
    "template.part.evidence": "Dalil",
    "template.part.actions": "Pengajaran dan amalan",
    "template.part.closing": "Penutup",
    "template.part.reminder": "Peringatan dan rumusan",
    "template.part.dua": "Doa",
    "card.read": "Baca khutbah",
    "card.noSummary": "Baca kandungan khutbah dan rujukannya",
    "card.noAuthor": "Penulis tidak dinyatakan",
    "detail.first": "Khutbah pertama",
    "detail.second": "Khutbah kedua",
    "detail.references": "Rujukan",
    "print.label": "Tetapan cetakan",
    "print.paper": "Saiz kertas",
    "print.font": "Saiz tulisan",
    "print.small": "Kecil",
    "print.normal": "Biasa",
    "print.large": "Besar",
    "print.larger": "Sangat besar",
    "print.includeReferences": "Sertakan rujukan",
    "print.close": "Tutup",
    "print.button": "Cetak / Simpan PDF",
    "date.unknown": "Tarikh tidak diketahui",
    "results": "{count} hasil",
    "category.count": "{count} khutbah",
    "toast.saved": "Khutbah disimpan pada peranti ini",
    "toast.saveFailed": "Khutbah ditambah, tetapi pelayar tidak dapat menyimpan data",
    "toast.submitted": "Khutbah dihantar dan menunggu semakan sebelum diterbitkan",
    "toast.backendError": "Khutbah gagal dihantar. Semak sambungan dan cuba lagi.",
    "toast.imported": "Kandungan daripada {name} telah diimport",
    "toast.importFailed": "Fail tidak dapat dibaca. Cuba fail .txt atau .md",
    "fallback.member": "Ahli koleksi",
    "category.iman": "Iman dan ibadah",
    "category.family": "Keluarga dan masyarakat",
    "category.ethics": "Akhlak dan hati",
    "category.quran": "Al-Quran dan Sunnah",
    "category.seasons": "Bulan-bulan istimewa",
    "category.youth": "Belia dan pendidikan",
  }
};

const categoryTranslationKeys = [
  "category.iman",
  "category.family",
  "category.ethics",
  "category.quran",
  "category.seasons",
  "category.youth",
];
const localeCodes = { th: "th-TH", ms: "ms-MY" };
let currentLanguage = "th";
try {
  currentLanguage = localStorage.getItem("khutbah-language") || "th";
} catch {
  // Use Thai as the default when browser storage is unavailable.
}
if (!translations[currentLanguage]) {
  currentLanguage = "th";
  try {
    localStorage.setItem("khutbah-language", currentLanguage);
  } catch {
    // Keep Thai selected when browser storage is unavailable.
  }
}

function t(key) {
  return translations[currentLanguage]?.[key] ?? translations.th[key] ?? key;
}

function translateDom(root = document) {
  root.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = t(element.dataset.i18n);
    if (value) element.textContent = value;
  });
  root.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  root.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  });
}

function applyLanguage(language) {
  currentLanguage = translations[language] ? language : "th";
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = "ltr";
  document.title = `${currentLanguage === "th" ? "คุตบะห์" : "Khutbah"} — ${t("brand.tagline")}`;
  document.querySelector('meta[name="description"]').content = t("hero.description");
  document.querySelector("#language-select").value = currentLanguage;
  document.querySelector("#submit-description").dataset.i18n = backendMisconfigured ? "submit.configurationDescription" : backendConfigured ? "submit.remoteDescription" : "submit.description";
  document.querySelector("#form-note").dataset.i18n = backendMisconfigured ? "form.configurationNote" : backendConfigured ? "form.remoteNote" : "form.localNote";
  document.querySelector("#backend-notice").hidden = backendConfigured || backendMisconfigured;
  translateDom();
  renderCategories();
  renderSermons();
}

const initialSermons = [
  {
    id: "sabr",
    title: "ความอดทน…แสงสว่างของผู้ศรัทธา",
    category: "อีมานและอิบาดะฮ์",
    author: "อาจารย์มูฮัมหมัด อามีน",
    date: "2025-02-14",
    summary: "ทำความเข้าใจความอดทนในอิสลาม ทั้งในยามที่ต้องอดกลั้นต่อบททดสอบ และในยามที่ยืนหยัดทำความดี",
    first: "الحمد لله رب العالمين، نحمده ونستعينه ونستغفره، ونعوذ بالله من شرور أنفسنا ومن سيئات أعمالنا.\n\nพี่น้องผู้ศรัทธาทั้งหลาย จงยำเกรงอัลลอฮ์ และรู้เถิดว่าความอดทนเป็นคุณลักษณะสำคัญของผู้ศรัทธา ความอดทนมิใช่การยอมจำนนต่อความทุกข์ แต่คือการยืนหยัดอยู่บนความดีและมอบหมายต่อพระองค์\n\nในชีวิตของเราย่อมมีทั้งความสุขและบททดสอบ ขอให้เรารักษาการละหมาด ระลึกถึงอัลลอฮ์ และช่วยเหลือกันด้วยความเมตตา เพราะแท้จริงอัลลอฮ์ทรงอยู่กับบรรดาผู้อดทน",
    second: "الحمد لله، والصلاة والسلام على رسول الله.\n\nพี่น้องทั้งหลาย จงขอความช่วยเหลือด้วยความอดทนและการละหมาด หมั่นขอดุอาอ์ และอย่าตัดสินบททดสอบของพี่น้องด้วยความรีบร้อน ขออัลลอฮ์ทรงทำให้หัวใจของเรามั่นคงและประทานความดีงามแก่ทุกครอบครัว",
    references: "อัลกุรอาน: อัลบะเกาะเราะฮ์ 2:153",
  },
  {
    id: "family",
    title: "ครอบครัวอบอุ่น เริ่มต้นจากความเมตตา",
    category: "ครอบครัวและสังคม",
    author: "อุสตาซอับดุลเลาะห์",
    date: "2025-02-07",
    summary: "บ้านที่สงบสุขสร้างได้ด้วยการรับฟัง การให้อภัย และการปฏิบัติต่อกันด้วยความเมตตาตามแบบอย่างของท่านนบี",
    first: "الحمد لله الذي جعل بيننا مودة ورحمة.\n\nพี่น้องผู้ศรัทธา อัลลอฮ์ทรงให้ความรักและความเมตตาเป็นรากฐานของชีวิตครอบครัว ความอบอุ่นไม่ได้เกิดจากความสมบูรณ์พร้อม แต่เกิดจากการที่สมาชิกในบ้านพร้อมจะรับฟังและให้อภัยกัน\n\nจงกล่าวถ้อยคำที่ดีต่อกัน ให้เวลากับลูกหลาน และเป็นแบบอย่างที่ดีในบ้าน เพราะการดูแลครอบครัวด้วยความรับผิดชอบก็เป็นการงานที่อัลลอฮ์ทรงรัก",
    second: "الحمد لله رب العالمين.\n\nขอให้เราเริ่มเปลี่ยนแปลงจากตนเอง กล่าวสลามด้วยรอยยิ้ม รับฟังด้วยหัวใจ และขอดุอาอ์ให้ครอบครัวอยู่ในความดีงาม อัลลอฮ์ทรงโปรดให้บ้านของเราเป็นที่แห่งความสงบและความเมตตา",
    references: "อัลกุรอาน: อัร-รูม 30:21",
  },
  {
    id: "heart",
    title: "ชำระหัวใจให้บริสุทธิ์ในทุกวัน",
    category: "จริยธรรมและหัวใจ",
    author: "อาจารย์อิสมาอีล",
    date: "2025-01-31",
    summary: "หัวใจที่สะอาดนำพาไปสู่การกระทำที่ดี เรียนรู้วิธีทบทวนตนเองและฝึกฝนคุณธรรมในชีวิตประจำวัน",
    first: "الحمد لله مقلب القلوب والأبصار.\n\nพี่น้องทั้งหลาย หัวใจเป็นจุดเริ่มต้นของการกระทำ เมื่อหัวใจมุ่งสู่ความดี การกระทำและคำพูดย่อมงดงามตามไปด้วย เราจึงควรหมั่นตรวจสอบเจตนาและขออภัยโทษต่ออัลลอฮ์อยู่เสมอ\n\nจงฝึกละทิ้งความริษยา ความโกรธ และการกล่าวร้าย เริ่มต้นด้วยการระลึกถึงความโปรดปรานที่เราได้รับ และปรารถนาความดีให้แก่พี่น้องเช่นเดียวกับที่ปรารถนาให้แก่ตนเอง",
    second: "الحمد لله والصلاة والسلام على رسول الله.\n\nการขัดเกลาหัวใจต้องอาศัยความสม่ำเสมอ จงรักษาการละหมาด อ่านอัลกุรอาน และคบหาผู้ที่เตือนใจให้เราทำความดี ขออัลลอฮ์ทรงประทานหัวใจที่บริสุทธิ์แก่พวกเราทุกคน",
    references: "อัลกุรอาน: อัชชุอะรออ์ 26:88–89",
  },
  {
    id: "quran",
    title: "อัลกุรอาน เพื่อนร่วมทางของผู้ศรัทธา",
    category: "อัลกุรอานและซุนนะฮ์",
    author: "อุสตาซฮาซัน",
    date: "2025-01-24",
    summary: "ชวนกลับมาสร้างความสัมพันธ์กับอัลกุรอานด้วยการอ่าน ทำความเข้าใจ และนำคำสอนไปใช้ในชีวิต",
    first: "الحمد لله الذي أنزل القرآن هدى للناس.\n\nพี่น้องผู้ศรัทธา อัลกุรอานเป็นทางนำและความเมตตา การอ่านแม้เพียงเล็กน้อยอย่างสม่ำเสมอ พร้อมกับใคร่ครวญความหมาย ย่อมช่วยให้หัวใจใกล้ชิดกับอัลลอฮ์มากขึ้น\n\nให้เราจัดเวลาในแต่ละวันสำหรับอัลกุรอาน อ่านด้วยความตั้งใจ เรียนรู้จากผู้รู้ที่เชื่อถือได้ และนำคำสอนมาใช้ในการพูด การทำงาน และการปฏิบัติต่อผู้อื่น",
    second: "الحمد لله رب العالمين.\n\nจงให้บ้านของเรามีเสียงอ่านอัลกุรอาน และสอนลูกหลานให้รักคัมภีร์ของอัลลอฮ์ ขออัลลอฮ์ทรงทำให้อัลกุรอานเป็นแสงสว่างในหัวใจและเป็นทางนำในการดำเนินชีวิต",
    references: "อัลกุรอาน: อัลอิสรออ์ 17:9",
  },
  {
    id: "ramadan",
    title: "เตรียมจิตใจต้อนรับเดือนรอมฎอน",
    category: "เดือนสำคัญ",
    author: "อาจารย์มูฮัมหมัด อามีน",
    date: "2025-01-17",
    summary: "เตรียมตนเองให้พร้อมก่อนเดือนแห่งความประเสริฐ ด้วยการตั้งเป้าหมาย ปรับกิจวัตร และเพิ่มพูนการงานที่ดี",
    first: "الحمد لله الذي بلغنا مواسم الخيرات.\n\nพี่น้องทั้งหลาย ช่วงเวลาแห่งความดีเป็นโอกาสที่อัลลอฮ์ประทานแก่เรา การเตรียมพร้อมสำหรับรอมฎอนเริ่มต้นได้ตั้งแต่วันนี้ ด้วยการทบทวนเจตนา ชดใช้สิ่งที่ค้างอยู่ และฝึกฝนตนเองให้คุ้นเคยกับการอ่านอัลกุรอานและการบริจาค\n\nอย่ารอให้ถึงเดือนรอมฎอนแล้วจึงเริ่มเปลี่ยนแปลง แต่จงเริ่มจากก้าวเล็ก ๆ อย่างสม่ำเสมอ พร้อมวางแผนให้การถือศีลอดเป็นช่วงเวลาแห่งการขัดเกลาจิตใจ",
    second: "الحمد لله والصلاة والسلام على رسول الله.\n\nขอให้เราเตรียมทั้งร่างกายและหัวใจ วางแผนใช้เวลาให้เกิดประโยชน์ และให้อภัยกันก่อนเข้าสู่เดือนอันประเสริฐ ขออัลลอฮ์ทรงให้เรามีชีวิตถึงรอมฎอนและใช้ทุกวันไปกับความดี",
    references: "อัลกุรอาน: อัลบะเกาะเราะฮ์ 2:183",
  },
  {
    id: "youth",
    title: "เยาวชนมุสลิมกับการใช้เวลาอย่างมีคุณค่า",
    category: "เยาวชนและการศึกษา",
    author: "อุสตาซอับดุลเลาะห์",
    date: "2025-01-10",
    summary: "เวลาและวัยหนุ่มสาวคือความโปรดปราน จงใช้เพื่อแสวงหาความรู้ ดูแลครอบครัว และทำประโยชน์แก่สังคม",
    first: "الحمد لله الذي خلق الإنسان وعلّمه البيان.\n\nพี่น้องเยาวชน เวลาเป็นทรัพย์สินที่ไม่อาจเรียกคืนได้ วัยหนุ่มสาวเป็นช่วงที่เรามีพลังและโอกาส จงใช้เวลาเรียนรู้ทักษะที่เป็นประโยชน์ รักษาหน้าที่ต่ออัลลอฮ์ และทำดีกับพ่อแม่\n\nเทคโนโลยีเป็นเครื่องมือที่มีประโยชน์เมื่อเราใช้ด้วยสติ เลือกสิ่งที่ช่วยเพิ่มพูนความรู้ และแบ่งเวลาให้การพักผ่อน การทำงาน และการอยู่ร่วมกับครอบครัวอย่างเหมาะสม",
    second: "الحمد لله رب العالمين.\n\nจงตั้งเป้าหมายที่ดีและก้าวไปทีละขั้น อย่ากลัวการเริ่มต้นใหม่ และปรึกษาผู้มีประสบการณ์เมื่อพบอุปสรรค ขออัลลอฮ์ทรงประทานความจำเริญในเวลาและความพยายามของเยาวชนทุกคน",
    references: "อัลกุรอาน: อัลอัศร์ 103:1–3",
  },
];

const storageKey = "khutbah-library-v1";
const backendConfig = window.KHUTBAH_CONFIG || {};
const supabaseUrl = String(backendConfig.supabaseUrl || "").trim().replace(/\/+$/, "");
const supabaseAnonKey = String(backendConfig.supabaseAnonKey || "").trim();
const backendConfigured = Boolean(supabaseUrl && supabaseAnonKey);
const backendMisconfigured = Boolean(supabaseUrl || supabaseAnonKey) && !backendConfigured;
const sermonGrid = document.querySelector("#sermon-grid");
const searchInput = document.querySelector("#search-input");
const filterChips = document.querySelector("#filter-chips");
const categoryList = document.querySelector("#category-list");
const resultCount = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");
const libraryStatus = document.querySelector("#library-status");
const libraryStatusText = document.querySelector("#library-status-text");
const retryLoadButton = document.querySelector("#retry-load");
const detailDialog = document.querySelector("#detail-dialog");
const submitDialog = document.querySelector("#submit-dialog");
const toast = document.querySelector("#toast");
let selectedCategory = "";
let toastTimer;
let currentSermon = null;
let backendState = backendConfigured ? "loading" : backendMisconfigured ? "configError" : "ready";
let sermons = backendConfigured || backendMisconfigured ? [] : loadSermons();

function loadSermons() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (!saved) return [...initialSermons];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? [...parsed, ...initialSermons] : [...initialSermons];
  } catch {
    return [...initialSermons];
  }
}

function saveSermons() {
  try {
    const userSermons = sermons.filter((sermon) => sermon.userCreated);
    localStorage.setItem(storageKey, JSON.stringify(userSermons));
    return true;
  } catch {
    return false;
  }
}

async function fetchPublishedKhutbahs() {
  const query = new URLSearchParams({
    select: "id,title,category,author,summary,first_content,second_content,source_references,created_at",
    status: "eq.published",
    order: "created_at.desc",
  });
  const response = await fetch(`${supabaseUrl}/rest/v1/khutbahs?${query}`, {
    headers: getSupabaseHeaders({ Accept: "application/json" }),
  });
  if (!response.ok) throw new Error("Khutbah request failed");
  const rows = await response.json();
  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    category: row.category,
    author: row.author,
    summary: row.summary,
    first: row.first_content,
    second: row.second_content,
    references: row.source_references,
    date: String(row.created_at).slice(0, 10),
  }));
}

async function submitKhutbahToSupabase(sermon) {
  const response = await fetch(`${supabaseUrl}/rest/v1/khutbahs`, {
    method: "POST",
    headers: getSupabaseHeaders({
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    }),
    body: JSON.stringify({
      title: sermon.title,
      category: sermon.category,
      author: sermon.author,
      summary: sermon.summary,
      first_content: sermon.first,
      second_content: sermon.second,
      source_references: sermon.references,
      status: "pending",
    }),
  });
  if (!response.ok) throw new Error("Khutbah submission failed");
}

function getSupabaseHeaders(extraHeaders = {}) {
  const headers = { apikey: supabaseAnonKey, ...extraHeaders };
  // Legacy anon keys are JWTs. New sb_publishable_* keys are not bearer tokens.
  if (supabaseAnonKey.startsWith("eyJ")) {
    headers.Authorization = `Bearer ${supabaseAnonKey}`;
  }
  return headers;
}

async function loadRemoteKhutbahs() {
  if (!backendConfigured) return;
  backendState = "loading";
  renderSermons();
  try {
    sermons = await fetchPublishedKhutbahs();
    backendState = "ready";
  } catch {
    backendState = "error";
  }
  renderCategories();
  renderSermons();
}

function formatDate(dateString) {
  const date = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(date.getTime())) return t("date.unknown");
  return new Intl.DateTimeFormat(localeCodes[currentLanguage], { day: "numeric", month: "short", year: "numeric" }).format(date);
}

function categoryName(name) {
  const index = categories.findIndex((category) => category.name === name);
  return index < 0 ? name : t(categoryTranslationKeys[index]);
}

function renderCategories() {
  categoryList.replaceChildren();
  filterChips.replaceChildren();

  categories.forEach(({ name, icon }, index) => {
    const count = sermons.filter((sermon) => sermon.category === name).length;
    const card = document.createElement("button");
    card.type = "button";
    card.className = "category-card";
    card.setAttribute("aria-pressed", String(selectedCategory === name));
    card.innerHTML = `<span class="category-symbol" aria-hidden="true">${icon}</span><strong></strong><small></small>`;
    card.querySelector("strong").textContent = t(categoryTranslationKeys[index]);
    card.querySelector("small").textContent = t("category.count").replace("{count}", new Intl.NumberFormat(localeCodes[currentLanguage]).format(count));
    card.addEventListener("click", () => setCategory(name));
    categoryList.append(card);

    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "filter-chip";
    chip.setAttribute("aria-pressed", String(selectedCategory === name));
    chip.textContent = t(categoryTranslationKeys[index]);
    chip.addEventListener("click", () => setCategory(selectedCategory === name ? "" : name));
    filterChips.append(chip);
  });
}

function setCategory(name) {
  selectedCategory = name;
  renderCategories();
  renderSermons();
  document.querySelector("#library").scrollIntoView({ behavior: "smooth", block: "start" });
}

function matchesSearch(sermon, query) {
  const haystack = [sermon.title, categoryName(sermon.category), sermon.category, sermon.author, sermon.summary, sermon.first, sermon.second, sermon.references]
    .join(" ").toLocaleLowerCase(localeCodes[currentLanguage]);
  return haystack.includes(query.toLocaleLowerCase(localeCodes[currentLanguage]));
}

function renderSermons() {
  const query = searchInput.value.trim();
  const sortBy = document.querySelector("#sort-select").value;
  const heroCount = document.querySelector("#hero-count");
  heroCount.textContent = new Intl.NumberFormat(localeCodes[currentLanguage]).format(sermons.length);

  if (backendState !== "ready") {
    libraryStatus.hidden = false;
    const stateKey = backendState === "loading" ? "state.loading" : backendState === "configError" ? "state.configError" : "state.error";
    libraryStatusText.textContent = t(stateKey);
    retryLoadButton.hidden = backendState !== "error";
    emptyState.hidden = true;
    sermonGrid.hidden = true;
    resultCount.textContent = t("results").replace("{count}", "0");
    return;
  }
  libraryStatus.hidden = true;

  const filtered = sermons.filter((sermon) =>
    (!selectedCategory || sermon.category === selectedCategory) && (!query || matchesSearch(sermon, query))
  );
  filtered.sort((a, b) => {
    if (sortBy === "title") return a.title.localeCompare(b.title, localeCodes[currentLanguage]);
    return sortBy === "oldest" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date);
  });
  sermonGrid.replaceChildren();

  filtered.forEach((sermon) => {
    const card = document.createElement("article");
    card.className = "sermon-card";
    card.innerHTML = `
      <div class="card-top"><span class="category-tag"></span><time class="card-date"></time></div>
      <h3></h3><p class="summary"></p>
      <div class="card-footer"><span class="author"><span class="author-avatar" aria-hidden="true"></span><span class="author-name"></span></span>
      <button class="read-link" type="button"><span data-i18n="card.read">อ่านคุตบะห์</span> <span aria-hidden="true">→</span></button></div>`;
    card.querySelector(".category-tag").textContent = categoryName(sermon.category);
    card.querySelector(".card-date").textContent = formatDate(sermon.date);
    card.querySelector(".card-date").dateTime = sermon.date;
    card.querySelector("h3").textContent = sermon.title;
    card.querySelector(".summary").textContent = sermon.summary || t("card.noSummary");
    card.querySelector(".author-name").textContent = sermon.author || t("card.noAuthor");
    card.querySelector(".author-avatar").textContent = (sermon.author || "خ").trim().charAt(0);
    card.querySelector(".read-link").addEventListener("click", () => openSermon(sermon.id));
    translateDom(card);
    sermonGrid.append(card);
  });

  resultCount.textContent = t("results").replace("{count}", new Intl.NumberFormat(localeCodes[currentLanguage]).format(filtered.length));
  const isEmptyCollection = backendConfigured && sermons.length === 0 && !query && !selectedCategory;
  const hasNoMatches = filtered.length === 0 && !isEmptyCollection;
  emptyState.hidden = filtered.length !== 0 && !isEmptyCollection;
  document.querySelector("#empty-title").textContent = t(isEmptyCollection ? "empty.collectionTitle" : "empty.title");
  document.querySelector("#empty-description").textContent = t(isEmptyCollection ? "empty.collectionDescription" : "empty.description");
  document.querySelector("#clear-filters").hidden = !hasNoMatches;
  sermonGrid.hidden = filtered.length === 0;
}

function appendParagraphs(container, text, isArabic = false) {
  const segments = String(text || "").split(/\n{2,}/).filter(Boolean);
  segments.forEach((segment) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = segment;
    if (isArabic && /[\u0600-\u06FF]/.test(segment)) paragraph.classList.add("arabic-text");
    container.append(paragraph);
  });
}

function openSermon(id) {
  const sermon = sermons.find((item) => item.id === id);
  if (!sermon) return;
  currentSermon = sermon;
  const article = document.querySelector("#detail-content");
  article.replaceChildren();

  const header = document.createElement("header");
  header.className = "detail-header";
  header.innerHTML = `<span class="category-tag"></span><h2 id="detail-title"></h2><div class="detail-meta"><span class="detail-author"></span><time></time></div>`;
  header.querySelector(".category-tag").textContent = categoryName(sermon.category);
  header.querySelector("h2").textContent = sermon.title;
  header.querySelector(".detail-author").textContent = sermon.author || t("card.noAuthor");
  header.querySelector("time").textContent = formatDate(sermon.date);
  article.append(header);

  if (sermon.summary) {
    const summary = document.createElement("p");
    summary.className = "detail-summary";
    summary.textContent = sermon.summary;
    article.append(summary);
  }
  const body = document.createElement("div");
  body.className = "detail-body";
  const firstHeading = document.createElement("h3");
  firstHeading.textContent = t("detail.first");
  body.append(firstHeading);
  appendParagraphs(body, sermon.first, true);
  if (sermon.second) {
    const secondHeading = document.createElement("h3");
    secondHeading.textContent = t("detail.second");
    body.append(secondHeading);
    appendParagraphs(body, sermon.second, true);
  }
  article.append(body);
  if (sermon.references) {
    const refs = document.createElement("div");
    refs.className = "detail-references";
    refs.innerHTML = '<h3 data-i18n="detail.references"></h3><p></p>';
    refs.querySelector("p").textContent = sermon.references;
    article.append(refs);
  }
  article.insertAdjacentHTML("beforeend", `
    <div class="print-options" aria-label="ตั้งค่าการพิมพ์" data-i18n-aria="print.label">
      <label><span data-i18n="print.paper">ขนาดกระดาษ</span><select id="paper-size"><option value="A4">A4</option><option value="A3">A3</option></select></label>
      <label><span data-i18n="print.font">ขนาดตัวอักษร</span><select id="print-font"><option value="11" data-i18n="print.small">เล็ก</option><option value="12" selected data-i18n="print.normal">ปกติ</option><option value="14" data-i18n="print.large">ใหญ่</option><option value="16" data-i18n="print.larger">ใหญ่มาก</option></select></label>
      <label class="checkbox-label"><input id="include-references" type="checkbox" checked> <span data-i18n="print.includeReferences">พิมพ์แหล่งอ้างอิง</span></label>
    </div>
    <div class="detail-actions"><button class="button button-outline" type="button" data-close-dialog data-i18n="print.close">ปิด</button><button class="button button-dark" type="button" id="print-button"><span data-i18n="print.button">พิมพ์ / บันทึก PDF</span> <span aria-hidden="true">↗</span></button></div>
  `);
  translateDom(article);
  article.querySelector("#print-button").addEventListener("click", printCurrentSermon);
  detailDialog.showModal();
}

function printCurrentSermon() {
  if (!currentSermon) return;
  const paperSize = document.querySelector("#paper-size").value;
  const fontSize = document.querySelector("#print-font").value;
  const includeReferences = document.querySelector("#include-references").checked;
  const sheet = document.querySelector("#print-sheet");
  sheet.replaceChildren();
  const title = document.createElement("h1");
  title.className = "print-title";
  title.textContent = currentSermon.title;
  const meta = document.createElement("p");
  meta.className = "print-meta";
  meta.textContent = `${categoryName(currentSermon.category)}  ·  ${currentSermon.author || t("card.noAuthor")}  ·  ${formatDate(currentSermon.date)}`;
  sheet.append(title, meta);

  const addPrintSection = (heading, text) => {
    if (!text) return;
    const sectionHeading = document.createElement("h2");
    sectionHeading.textContent = heading;
    sheet.append(sectionHeading);
    String(text).split(/\n{2,}/).filter(Boolean).forEach((part) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = part;
      if (/[\u0600-\u06FF]/.test(part)) {
        paragraph.style.direction = "rtl";
        paragraph.style.textAlign = "right";
        paragraph.style.fontFamily = '"Amiri", serif';
      }
      sheet.append(paragraph);
    });
  };
  addPrintSection(t("detail.first"), currentSermon.first);
  addPrintSection(t("detail.second"), currentSermon.second);
  if (includeReferences && currentSermon.references) {
    const refs = document.createElement("p");
    refs.className = "print-references";
    refs.textContent = `${t("detail.references")}: ${currentSermon.references}`;
    sheet.append(refs);
  }

  const pageStyle = document.createElement("style");
  pageStyle.id = "dynamic-page-style";
  pageStyle.textContent = `@page { size: ${paperSize} portrait; margin: ${paperSize === "A3" ? "22mm" : "17mm"}; }`;
  document.querySelector("#dynamic-page-style")?.remove();
  document.head.append(pageStyle);
  document.body.style.setProperty("--print-font-size", `${fontSize}pt`);
  detailDialog.close();
  document.body.classList.add("print-mode");
  window.addEventListener("afterprint", finishPrint, { once: true });
  window.print();
}

function finishPrint() {
  document.body.classList.remove("print-mode");
  document.body.style.removeProperty("--print-font-size");
  document.querySelector("#dynamic-page-style")?.remove();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 3200);
}

function openSubmitDialog() {
  submitDialog.showModal();
}

document.querySelectorAll("[data-open-submit]").forEach((button) => button.addEventListener("click", openSubmitDialog));
document.querySelectorAll("[data-close-dialog]").forEach((button) => button.addEventListener("click", () => {
  detailDialog.close();
  submitDialog.close();
}));

document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  renderSermons();
  document.querySelector("#library").scrollIntoView({ behavior: "smooth", block: "start" });
});
searchInput.addEventListener("input", renderSermons);
document.querySelector("#sort-select").addEventListener("change", renderSermons);
document.querySelector("#language-select").addEventListener("change", (event) => {
  currentLanguage = event.currentTarget.value;
  try {
    localStorage.setItem("khutbah-language", currentLanguage);
  } catch {
    // Language switching still works when browser storage is unavailable.
  }
  applyLanguage(currentLanguage);
});
document.querySelector("#show-all-categories").addEventListener("click", () => setCategory(""));
document.querySelector("#clear-filters").addEventListener("click", () => {
  searchInput.value = "";
  selectedCategory = "";
  document.querySelector("#sort-select").value = "newest";
  renderCategories();
  renderSermons();
});

const submitForm = document.querySelector("#submit-form");
const templateFields = document.querySelector("#template-fields");
const freeTextFields = document.querySelector("#free-text-fields");

function composeSections(sections) {
  return sections
    .map(([headingKey, fieldName]) => [t(headingKey), submitForm.elements[fieldName].value.trim()])
    .filter(([, content]) => content)
    .map(([heading, content]) => `${heading}\n\n${content}`)
    .join("\n\n");
}

function buildStandardKhutbah() {
  return {
    first: composeSections([
      ["template.part.opening", "opening"],
      ["template.part.main", "mainPoint"],
      ["template.part.evidence", "evidence"],
      ["template.part.actions", "actions"],
      ["template.part.closing", "closing"],
    ]),
    second: composeSections([
      ["template.part.reminder", "secondReminder"],
      ["template.part.dua", "dua"],
    ]),
  };
}

function updateTemplatePreview() {
  const preview = document.querySelector("#template-preview-content");
  const khutbah = buildStandardKhutbah();
  if (!khutbah.first && !khutbah.second) {
    preview.textContent = t("template.previewHint");
    return;
  }
  preview.textContent = [
    khutbah.first ? `${t("template.firstHeading")}\n\n${khutbah.first}` : "",
    khutbah.second ? `${t("template.secondHeading")}\n\n${khutbah.second}` : "",
  ].filter(Boolean).join("\n\n");
}

function setWritingMode(mode) {
  const useTemplate = mode === "template";
  templateFields.hidden = !useTemplate;
  templateFields.disabled = !useTemplate;
  freeTextFields.hidden = useTemplate;
  freeTextFields.disabled = useTemplate;
  submitForm.querySelector(`[name="writingMode"][value="${useTemplate ? "template" : "free"}"]`).checked = true;
  updateTemplatePreview();
}

submitForm.querySelectorAll('[name="writingMode"]').forEach((radio) => {
  radio.addEventListener("change", () => setWritingMode(radio.value));
});
templateFields.querySelectorAll("textarea").forEach((field) => {
  field.addEventListener("input", updateTemplatePreview);
});
setWritingMode("template");

document.querySelector("#submit-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (backendMisconfigured) {
    showToast(t("state.configError"));
    return;
  }
  const form = event.currentTarget;
  const data = new FormData(form);
  const title = String(data.get("title") || "").trim();
  const isTemplateMode = data.get("writingMode") === "template";
  const structured = isTemplateMode ? buildStandardKhutbah() : null;
  const first = isTemplateMode ? structured.first : String(data.get("first") || "").trim();
  if (!title || !first) return;
  const sermon = {
    id: `user-${Date.now()}`,
    title,
    category: String(data.get("category") || categories[0].name),
    author: String(data.get("author") || "").trim() || t("fallback.member"),
    date: new Date().toISOString().slice(0, 10),
    summary: String(data.get("summary") || "").trim(),
    first,
    second: isTemplateMode ? structured.second : String(data.get("second") || "").trim(),
    references: String(data.get("references") || "").trim(),
    userCreated: true,
  };
  const submitButton = form.querySelector('[type="submit"]');
  const submitLabel = submitButton.querySelector('[data-i18n="form.save"]');
  let saved = true;
  submitButton.disabled = true;
  submitButton.setAttribute("aria-busy", "true");
  submitLabel.textContent = t("form.submitting");
  try {
    if (backendConfigured) {
      await submitKhutbahToSupabase(sermon);
    } else {
      sermons.unshift(sermon);
      saved = saveSermons();
    }
  } catch {
    showToast(t("toast.backendError"));
    return;
  } finally {
    submitButton.disabled = false;
    submitButton.removeAttribute("aria-busy");
    submitLabel.textContent = t("form.save");
  }

  selectedCategory = "";
  searchInput.value = "";
  renderCategories();
  renderSermons();
  submitDialog.close();
  form.reset();
  setWritingMode("template");
  showToast(backendConfigured ? t("toast.submitted") : saved ? t("toast.saved") : t("toast.saveFailed"));
  document.querySelector("#library").scrollIntoView({ behavior: "smooth", block: "start" });
});

const MAX_IMPORT_BYTES = 15 * 1024 * 1024;
const MAX_IMPORT_CHARS = 95000;
const MAX_PDF_PAGES = 100;
let pdfJsPromise;
let mammothPromise;

function importError(code) {
  const error = new Error(code);
  error.importCode = code;
  return error;
}

function showImportStatus(message, kind = "info") {
  const status = document.querySelector("#text-file-status");
  status.textContent = message;
  status.dataset.kind = kind;
  status.hidden = !message;
}

function loadPdfJs() {
  if (!pdfJsPromise) {
    pdfJsPromise = import("https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/build/pdf.mjs")
      .then((pdfjs) => {
        pdfjs.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/build/pdf.worker.mjs";
        return pdfjs;
      })
      .catch(() => {
        pdfJsPromise = null;
        throw importError("parser");
      });
  }
  return pdfJsPromise;
}

function loadMammoth() {
  if (window.mammoth) return Promise.resolve(window.mammoth);
  if (!mammothPromise) {
    mammothPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/npm/mammoth@1.13.1/mammoth.browser.min.js";
      script.async = true;
      script.onload = () => window.mammoth ? resolve(window.mammoth) : reject(importError("parser"));
      script.onerror = () => reject(importError("parser"));
      document.head.append(script);
    }).catch((error) => {
      mammothPromise = null;
      throw error.importCode ? error : importError("parser");
    });
  }
  return mammothPromise;
}

async function extractPdfText(file) {
  const pdfjs = await loadPdfJs();
  const loadingTask = pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) });
  const documentProxy = await loadingTask.promise;
  try {
    if (documentProxy.numPages > MAX_PDF_PAGES) throw importError("tooManyPages");
    const pageTexts = [];
    for (let pageNumber = 1; pageNumber <= documentProxy.numPages; pageNumber += 1) {
      const page = await documentProxy.getPage(pageNumber);
      const content = await page.getTextContent();
      const pageText = content.items
        .map((item) => `${item.str || ""}${item.hasEOL ? "\n" : " "}`)
        .join("")
        .replace(/[ \t]+\n/g, "\n")
        .trim();
      if (pageText) pageTexts.push(pageText);
      page.cleanup();
    }
    return pageTexts.join("\n\n");
  } finally {
    await loadingTask.destroy();
  }
}

async function extractDocxText(file) {
  const mammoth = await loadMammoth();
  const result = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
  return result.value || "";
}

async function extractUploadedText(file) {
  const extension = file.name.split(".").pop().toLowerCase();
  if (!["txt", "md", "pdf", "docx"].includes(extension)) throw importError("unsupported");
  if (file.size > MAX_IMPORT_BYTES) throw importError("tooLarge");
  if (file.size === 0) throw importError("read");
  if (extension === "pdf") return extractPdfText(file);
  if (extension === "docx") return extractDocxText(file);
  return file.text();
}

document.querySelector("#text-file").addEventListener("change", async (event) => {
  const input = event.currentTarget;
  const [file] = input.files || [];
  if (!file) return;

  const submitButton = submitForm.querySelector('[type="submit"]');
  const submitLabel = submitButton.querySelector('[data-i18n="form.save"]');
  input.disabled = true;
  submitButton.disabled = true;
  submitButton.setAttribute("aria-busy", "true");
  submitLabel.textContent = t("import.reading");
  showImportStatus(t("import.loading"));

  try {
    const importedText = (await extractUploadedText(file)).trim();
    if (!importedText) throw importError("noText");
    if (importedText.length > MAX_IMPORT_CHARS) throw importError("tooLong");

    setWritingMode("free");
    const firstKhutbah = submitForm.querySelector('[name="first"]');
    firstKhutbah.value = importedText;
    firstKhutbah.dispatchEvent(new Event("input", { bubbles: true }));
    showImportStatus(t("import.success").replace("{name}", file.name), "success");
  } catch (error) {
    const code = error.importCode || "read";
    showImportStatus(t(`import.error.${code}`), "error");
  } finally {
    input.disabled = false;
    input.value = "";
    submitButton.disabled = false;
    submitButton.removeAttribute("aria-busy");
    submitLabel.textContent = t("form.save");
  }
});

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

retryLoadButton.addEventListener("click", loadRemoteKhutbahs);

const categorySelect = document.querySelector('[name="category"]');
categories.forEach(({ name }, index) => {
  const option = document.createElement("option");
  option.value = name;
  option.dataset.i18n = categoryTranslationKeys[index];
  categorySelect.append(option);
});

applyLanguage(currentLanguage);
if (backendConfigured) loadRemoteKhutbahs();
