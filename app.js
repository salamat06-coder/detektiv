// ============ 1. FIREBASE (detektiv-bd9c2) ============
firebase.initializeApp({
  apiKey: "AIzaSyA1lYC2DGNC-NynhJXRE70m2bfFp6WfiUU",
  authDomain: "detektiv-bd9c2.firebaseapp.com",
  databaseURL: "https://detektiv-bd9c2-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "detektiv-bd9c2",
  storageBucket: "detektiv-bd9c2.firebasestorage.app",
  messagingSenderId: "157990172133",
  appId: "1:157990172133:web:c93128021ce5f0c1b0eb0c"
});
const db = firebase.database();

// ============ 2. 5 TA XALQARO SYUJET ============
const SCENARIOS = [
  // 1. IPAK YO'LI EKSPRESSI
  {
    id: "silk", theme: "silk",
    title: "Ipak Yo'li Ekspressi, 1931",
    location: "Qizilqum • Toshkent–Buxoro tungi poyezdi",
    stages: [
      { badge: "1-bosqich: Kupe № 7", time: "23:40",
        bg: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=1400&q=80",
        title: "Oltin o'rama yo'qoldi",
        text: "Poyezd Qizilqum cho'lida to'xtovsiz ketmoqda. Professor Bahrom Qosimov o'z kupesida jonsiz topildi. Amir Temur davriga oid «Oltin ipak o'ramasi» g'oyib bo'lgan.",
        alert: "Poyezd Buxorogacha to'xtamaydi. Har bir detektivda faqat bitta aniq dalil bor." },
      { badge: "2-bosqich: Konduktor daftari", time: "01:10",
        bg: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1400&q=80",
        title: "Yirtilgan sahifa",
        text: "Konduktor daftaridan bitta sahifa yirtib olingan. Professorning piyolasidan achchiq bodom hidi kelyapti, cho'ntak soati 23:52 da to'xtagan.",
        alert: "Yangi shaxsiy dalillar tarqatildi. Ziddiyatlarni solishtiring." },
      { badge: "3-bosqich: Cho'l tongi", time: "04:30",
        bg: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1400&q=80",
        title: "Buxoroga bir soat qoldi",
        text: "Oxirgi vagon tamburidan bo'sh mis naycha topildi. Tong otmoqda — qotilni aniqlash uchun kamida 2/3 ovoz kerak.",
        alert: "Yakuniy bosqich: dalillarni jamlab, aniq gumondorga ovoz bering." }
    ],
    traits: [
      { q: "Kupega kirgan yo'li", o: ["konduktor kaliti", "sindirilgan deraza", "soxta chipta"], f: "Kupe eshigi {o} orqali ochilgan." },
      { q: "Qoldirgan izi", o: ["qo'lqopida oltin chang", "etigida qizil loy", "yengida choy dog'i"], f: "Voqea joyida {o} topildi." },
      { q: "Odati", o: ["chap qo'lda yozadi", "doim tamaki chekadi", "chet tilida pichirlaydi"], f: "Guvohlarga ko'ra, qotil {o}." }
    ],
    characters: [
      { name: "Zulayho Sobirova", bio: "Etnograf, professorning sobiq shogirdi.", secret: "Professor sizning ishingizni o'z nomi bilan chop etmoqchi edi." },
      { name: "Mark Dyuval", bio: "Fransuz diplomati va qo'lyozma kollektsioneri.", secret: "Sizda o'ramaning soxta nusxasi bor." },
      { name: "Rustam ota", bio: "Karvon sarkori, eski yo'llarni biladi.", secret: "Qarzdorsiz va o'rama narxini so'rab ko'rgansiz." },
      { name: "Nigora Rashidova", bio: "Professorning shaxsiy hamshirasi.", secret: "Professorga dorini bir marta noto'g'ri bergansiz." }
    ],
    npcs: [
      { name: "Anvar", role: "Konduktor", bio: "Barcha kupe kalitlari uning belbog'ida." },
      { name: "Madam Lena", role: "Sirk raqqosasi", bio: "Oxirgi bekatda ko'tarilgan, yuki juda og'ir." },
      { name: "Kapitan Orlov", role: "Chegarachi", bio: "Cho'lda qidiruv ishlarini olib borgan." },
      { name: "Hasan", role: "Vagon-restoran oshpazi", bio: "Professorga oxirgi choyni damlagan." },
      { name: "Qori Sattor", role: "Moy savdogari", bio: "Poyezdda hamma bilan tanish." }
    ]
  },

  // 2. NEON TOKIO 2089
  {
    id: "neon", theme: "neon",
    title: "Neon Tokio 2089",
    location: "Yaponiya • Shibuya, 88-qavat kvant laboratoriyasi",
    stages: [
      { badge: "1-bosqich: Laboratoriya", time: "03:12",
        bg: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1400&q=80",
        title: "Yadro o'chirildi",
        text: "Kuro korporatsiyasining bosh muhandisi Dr. Hana Mizuki yopiq laboratoriyada jonsiz topildi. Kvant yadrosi stenddan olingan. Binodagi barcha kameralar 90 soniya ishlamagan.",
        alert: "Bino bloklangan. Har bir detektivga alohida dalil kirdi." },
      { badge: "2-bosqich: Server loglari", time: "03:40",
        bg: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1400&q=80",
        title: "Kod ichidagi iz",
        text: "Kiritish tizimi loglari tiklandi. Hana o'z qo'li bilan terminalga yarim xabar qoldirgan, lekin uni kimdir o'chirib ulgurgan. Yomg'ir kislotasi hidi hali ham oynada.",
        alert: "2-bosqich dalillari ochildi. Boshqa o'yinchilar bilan solishtiring." },
      { badge: "3-bosqich: Tom", time: "04:05",
        bg: "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=1400&q=80",
        title: "Dron qoldiqlari",
        text: "Tom ustida yonib ketgan yuk droni va bir juft nam qo'lqop topildi. Qotil yadroni binodan chiqarmoqchi bo'lgan.",
        alert: "Yakuniy bosqich: ovoz berishga tayyorlaning." }
    ],
    traits: [
      { q: "Kirgan yo'li", o: ["klon-barmoq biometrikasi", "buzilgan lift kodi", "tomdan dron orqali"], f: "Laboratoriyaga kirish {o} bilan amalga oshgan." },
      { q: "Qoldirgan izi", o: ["qo'lqopda siber-gel", "etikda yomg'ir kislotasi", "yengida kuygan sim"], f: "Joyda {o} izi aniqlandi." },
      { q: "Tashqi belgisi", o: ["ko'z implanti qizil yonadi", "kiber-protez chap qo'li", "ovozi sintezator orqali"], f: "Kameralar qotilni tasvirlaganda: {o}." }
    ],
    characters: [
      { name: "Kai Tanaka", bio: "Mustaqil xaker, korporatsiyaga yollangan.", secret: "Siz Hana bilan yashirin kelishuv tuzgan edingiz." },
      { name: "Yuna Sato", bio: "Kuro korporatsiyasining advokati.", secret: "Yadro huquqlarini yashirincha boshqa firmaga sotmoqchi edingiz." },
      { name: "Ren Ishida", bio: "Kiber-politsiya inspektori.", secret: "Siz ish boshlanmasdan oldin binoga kirgansiz." },
      { name: "Mika Nomura", bio: "Dron operatori va mustaqil jurnalist.", secret: "Siz Hananing intervyusini yashirincha yozib olgansiz." }
    ],
    npcs: [
      { name: "Hiroshi-9", role: "Robot qorovul", bio: "Qo'riqlash tizimining asosiy interfeysi." },
      { name: "Dr. Sora", role: "Genetik", bio: "Hana bilan bir loyihada ishlagan." },
      { name: "Taro", role: "Bar egasi", bio: "Binoning pastki qavatidagi barni yuritadi." },
      { name: "Akira", role: "Vositachi", bio: "Qora bozor orqali texnologiya savdosini bilib turadi." },
      { name: "Emi-X", role: "Virtual idol", bio: "Hana yaratgan sun'iy ongli xostes." }
    ]
  },

  // 3. ORBITA-9
  {
    id: "orbit", theme: "orbit",
    title: "Orbita-9",
    location: "Yer orbitasi • 400 km balandlikdagi stansiya",
    stages: [
      { badge: "1-bosqich: Shlyuz", time: "Kun 112",
        bg: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1400&q=80",
        title: "Kapitan jim",
        text: "Kapitan Elena Vorobyova ichki shlyuzda jonsiz topildi. Stansiyaning gen-banki ochilgan, namunalar yo'q. Shlyuz jurnali ataylab tozalangan.",
        alert: "Yerga aloqa 6 soatga uzilgan. Har bir detektivda alohida fakt bor." },
      { badge: "2-bosqich: Bort jurnali", time: "Kun 112, +2s",
        bg: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=80",
        title: "Kislorod sarfi",
        text: "Bort kompyuteri 40 daqiqa davomida kislorod sarfi oshganini ko'rsatdi. Kapitanning qo'lida skafandr bo'laklari qolgan.",
        alert: "Yangi dalillar ochildi. Barcha tafsilotlarni muhokama qiling." },
      { badge: "3-bosqich: Ombor", time: "Kun 112, +4s",
        bg: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1400&q=80",
        title: "Yashirin konteyner",
        text: "Omborxonadan namunalar uchun mo'ljallangan sovutgich-konteyner topildi, lekin u bo'sh. Qotil namunalarni boshqa joyga o'tkazgan.",
        alert: "Yakuniy bosqich: qotilni aniqlash vaqti keldi." }
    ],
    traits: [
      { q: "Shlyuzga kirgan yo'li", o: ["zaxira kodi", "texnik tunnel", "skafandr ombori"], f: "Shlyuzga kirish {o} orqali bo'lgan." },
      { q: "Qoldirgan izi", o: ["ballonda bo'yoq dog'i", "qo'lqopda reaktor moyi", "etikda oy changi"], f: "Joyda {o} topildi." },
      { q: "Odati", o: ["chap qo'li titraydi", "uyqusizlikdan ko'zi qizargan", "ovozini o'zgartirgich ishlatadi"], f: "Bort kamerasi qayd etgan: qotil {o}." }
    ],
    characters: [
      { name: "Daniyar Aliyev", bio: "Stansiya uchuvchisi.", secret: "Siz kapitan topshirig'ini bajarmay, ruxsatsiz tashqariga chiqqansiz." },
      { name: "Dr. Ingrid Falk", bio: "Bosh biolog, gen-bank mas'uli.", secret: "Siz namunalardan birini noqonuniy nusxalagansiz." },
      { name: "Sam Okoro", bio: "Bort muhandisi.", secret: "Siz kislorod tizimiga ruxsatsiz o'zgartirish kiritgansiz." },
      { name: "Lin Mei", bio: "Aloqa mutaxassisi.", secret: "Yerga yashirin xabar yuborgansiz." }
    ],
    npcs: [
      { name: "ARIA", role: "Bort AI", bio: "Barcha eshiklarni boshqaradi, jurnal yuritadi." },
      { name: "Dr. Kovalenko", role: "Fizik", bio: "Kapitan bilan tez-tez bahslashgan." },
      { name: "Pablo", role: "Texnik-oshpaz", bio: "Ombor kalitlari unda." },
      { name: "Hana", role: "Astro-geolog", bio: "Tashqi namunalar bilan ishlaydi." },
      { name: "Mayor Brandt", role: "Harbiy kuzatuvchi", bio: "Stansiyaga Yerdan yuborilgan." }
    ]
  },

  // 4. ALP STANSIYASI — MUZLAGAN IZ
  {
    id: "alpine", theme: "alpine",
    title: "Alp Stansiyasi: Muzlagan Iz",
    location: "Shveysariya • 3200m balandlikdagi yopiq qor bazasi",
    stages: [
      { badge: "1-bosqich: Server xonasi", time: "23:40",
        bg: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1400&q=80",
        title: "Bo'ron ichidagi fojia",
        text: "Kuchli qor ko'chkisi bazani tashqi dunyodan uzib qo'ydi. Professor Lukas Veber server xonasida jonsiz topildi, xona harorati esa ataylab -18°C gacha tushirilgan.",
        alert: "Vertolyot tonggacha ucholmaydi. Har bir detektivda alohida fakt bor." },
      { badge: "2-bosqich: Harorat loglari", time: "00:15",
        bg: "https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?auto=format&fit=crop&w=1400&q=80",
        title: "Eritilgan ruxsatnoma",
        text: "Oshxona pechi kulidan yarim erigan plastik karta topildi. Sovutish tizimi 23:25 da qo'lda maksimal darajaga yoqilgani aniqlandi.",
        alert: "Yangi shaxsiy dalillar ochildi. Qarama-qarshi ma'lumotlarni tekshiring." },
      { badge: "3-bosqich: Zaxira generator", time: "00:50",
        bg: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=80",
        title: "Yirtilgan qo'lqop",
        text: "Eshik tutqichida qolgan jun ip va tashqi maydonchadagi qor izlari qotilning yo'nalishini ko'rsatmoqda.",
        alert: "Yakuniy bosqich: dalillarni jamlab, ovoz bering." }
    ],
    traits: [
      { q: "Xonaga kirgan yo'li", o: ["admin magnit kartasi", "ventilyatsiya lyuki", "oshxona zaxira eshigi"], f: "Server xonasiga kirish {o} orqali bo'lgan." },
      { q: "Qoldirgan izi", o: ["etikda qizil antifriz", "qo'lqopda kul izi", "kurtkasida muzlagan choy"], f: "Voqea joyida {o} aniqlandi." },
      { q: "Xususiyati", o: ["og'ir qor etigi kiyadi", "soati 5 daqiqa orqada", "doim termus olib yuradi"], f: "Baza kuzatuviga ko'ra, qotil {o}." }
    ],
    characters: [
      { name: "Klara Lind", bio: "Muzlik qatlamlarini o'rganuvchi glyatsiolog.", secret: "Veber sizning maqolangizni o'z nomidan chop etmoqchi edi." },
      { name: "Marko Rossi", bio: "Aloqa muhandisi, antennalar mas'uli.", secret: "23:15 da shaxsiy ma'lumot uzatish uchun antennani o'zingiz o'chirgansiz." },
      { name: "Sofiya Loren", bio: "Ekspeditsiya shifokori.", secret: "Dori omboridagi hisob-kitobda kamomadni yashirgansiz." },
      { name: "Lukas Jr.", bio: "Yosh texnik operator.", secret: "Boshliqning seyf kodini yashirincha ko'rib olgansiz." }
    ],
    npcs: [
      { name: "Hans", role: "Baza komendanti", bio: "Barcha kalitlar va xavfsizlik tizimi uning qo'lida." },
      { name: "Dr. Elena Novak", role: "Kimyogar", bio: "Laboratoriyada muz namunalarini tahlil qiladi." },
      { name: "Pyer", role: "Oshpaz", bio: "Oshxona va issiq ichimliklarga javobgar." },
      { name: "Greta", role: "Meteorolog", bio: "Tashqi ob-havo datchiklarini tekshiradi." },
      { name: "Tomas", role: "Logist", bio: "Generator va yoqilg'i zaxirasini boshqaradi." }
    ]
  },

  // 5. QOHIRA MUZEYI: TUNGI QUM
  {
    id: "cairo", theme: "cairo",
    title: "Qohira Muzeyi: Tungi Qum",
    location: "Misr • Yopiq qadimiy qo'lyozmalar zali",
    stages: [
      { badge: "1-bosqich: Qirollik zali", time: "01:20",
        bg: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=1400&q=80",
        title: "Qadimiy papirus g'oyib bo'ldi",
        text: "Qohira muzeyining tungi ko'rgazmasidan so'ng bosh kurator doktor Tariq Mansur sarkofag yonida jonsiz topildi. Shisha vitrina ichidagi oltin muhrli papirus yo'qolgan.",
        alert: "Muzey eshiklari bloklangan. Har bir detektivda alohida dalil bor." },
      { badge: "2-bosqich: Lazer signallari", time: "01:55",
        bg: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=1400&q=80",
        title: "O'chirilgan signal",
        text: "Qo'riqlash pulti 01:08 da zal lazerlari 60 soniyaga o'chirilganini ko'rsatmoqda. Kurator qo'lida yirtilgan chipta va oltin chang qolgan.",
        alert: "2-bosqich dalillari tarqatildi. Faktlarni bir-biringizga ayting." },
      { badge: "3-bosqich: Ichki hovli", time: "02:30",
        bg: "https://images.unsplash.com/photo-1568322445389-f64ac2515020?auto=format&fit=crop&w=1400&q=80",
        title: "Favvora yonidagi iz",
        text: "Ichki hovlidagi tosh favvora ortidan bo'sh teri g'ilof va maxsus lupa topildi. Endi qotilni aniqlash vaqti keldi.",
        alert: "Yakuniy bosqich: ovoz berishni boshlang." }
    ],
    traits: [
      { q: "Zalga kirgan yo'li", o: ["kurator ruxsatnomasi", "restavratsiya narvoni", "yerosti ombor yo'lagi"], f: "Qirollik zaliga kirish {o} orqali bo'lgan." },
      { q: "Qoldirgan izi", o: ["poyabzalida sariq qum", "qo'lqopida mum dog'i", "yengida qizil siyoh"], f: "Vitrina yonida {o} topildi." },
      { q: "Belgisi", o: ["qadimiy tilni o'qiy oladi", "kumush uzuk taqadi", "tungi ko'zoynak ishlatadi"], f: "Guvohlar ta'rificha, qotil {o}." }
    ],
    characters: [
      { name: "Laylo Haddod", bio: "Misrshunos olima, papirus tarjimoni.", secret: "Papirusdagi yozuv sizning ilmiy nazariyangizni rad etardi." },
      { name: "Artur Stoun", bio: "Britaniyalik kolleksioner va homiy.", secret: "Papirusni yashirincha sotib olish uchun katta pul taklif qilgansiz." },
      { name: "Karim Nossir", bio: "Muzey xavfsizlik tizimi muhandisi.", secret: "01:05 da shaxsiy telefoningizdan foydalanish uchun tizimni qayta yuklagansiz." },
      { name: "Nadiya Solim", bio: "Hujjatli film rejissyori.", secret: "Ruxsatsiz tungi suratga olish olib borgansiz." }
    ],
    npcs: [
      { name: "Amir", role: "Tungi qo'riqchi", bio: "Kirish-chiqish jurnalini yuritadi." },
      { name: "Samira", role: "Restavrator", bio: "Qadimiy qo'lyozmalarni mum va maxsus eritma bilan tozalaydi." },
      { name: "Mustafo", role: "Arxiv mudiri", bio: "Yerosti ombori kalitlari unda." },
      { name: "Klara", role: "San'at sug'urtachisi", bio: "Eksponatlar qiymatini baholash uchun kelgan." },
      { name: "Farid", role: "Gid-tarjimon", bio: "Muzeyning barcha yashirin yo'laklarini biladi." }
    ]
  }
];

// ============ 3. YORDAMCHILAR ============
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rng = (a) => () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// Har bir o'yinchiga boshqasida uchramaydigan noyob dalil/fakt shakllantiradi
function buildPersonalClue(sc, sus, k, tk, stageIdx, playerIdx, r) {
  const realTraitIdx = stageIdx % sc.traits.length;
  const realTrait = sc.traits[realTraitIdx];
  const realText = realTrait.f.replace("{o}", realTrait.o[tk[realTraitIdx]]);

  // Agar bu bosqichda haqiqiy belgini qotilga ishora qiluvchi dalil sifatida beradigan o'yinchi bo'lsa:
  const truthCarrierIdx = (k + stageIdx) % Math.max(1, sus.length);
  if (playerIdx === truthCarrierIdx) {
    return {
      isReal: true,
      label: `${stageIdx + 1}-bosqich · ASOSIY DALIL`,
      text: realText
    };
  }

  // Qolgan o'yinchilarga boshqa gumondorlardan birining aniq faktini beramiz (takrorlanmasligi uchun)
  const altSusIndex = (k + 1 + stageIdx + playerIdx) % sus.length;
  const altSus = sus[altSusIndex === k ? (altSusIndex + 1) % sus.length : altSusIndex];
  const altTraitIdx = (stageIdx + playerIdx + 1) % sc.traits.length;
  const altTrait = sc.traits[altTraitIdx];
  const altOption = altTrait.o[altSus.tr[altTraitIdx]];
  const isActuallyKillerTrait = altOption === realTrait.o[altTraitIdx];

  const templates = [
    `Qaydga ko‘ra, ${altSus.name} bo‘yicha tafsilot: «${altTrait.q}» — ${altOption}.`,
    `Tekshiruv ma’lumoti: ${altTrait.q.toLowerCase()} bo‘yicha «${altOption}» qayd etilgan.`,
    `Guvohlik yozuvi: «${altOption}» belgisi ${altSus.name} ishi bilan bog‘lanmoqda${isActuallyKillerTrait ? " (qotil belgisiga mos!)" : " (boshqa versiya)"}.`
  ];

  return {
    isReal: isActuallyKillerTrait,
    label: `${stageIdx + 1}-bosqich · SHAXSIY FAKT`,
    text: templates[Math.floor(r() * templates.length)]
  };
}

function derive(room, sc) {
  const r = rng(room.seed || 1);
  const playersObj = room.players || {};
  const pids = Object.keys(playersObj).sort((a, b) => playersObj[a].charIndex - playersObj[b].charIndex);
  const pvp = room.mode === "pvp";
  const sus = pvp
    ? pids.map((p, i) => ({ ...sc.characters[i % sc.characters.length], id: p }))
    : sc.npcs.map((n, i) => ({ ...n, id: "npc_" + i }));

  const k = Math.floor(r() * sus.length);
  const tk = sc.traits.map(() => Math.floor(r() * 3));

  sus.forEach((s, i) => {
    if (i === k) { s.tr = tk.slice(); return; }
    const match = 1 + Math.floor(r() * 2);
    const pos = [0, 1, 2].sort(() => r() - 0.5).slice(0, match);
    s.tr = tk.map((v, j) => (pos.includes(j) ? v : (v + 1 + Math.floor(r() * 2)) % 3));
  });

  // Har bir bosqich va har bir o'yinchi uchun alohida dalil massivi: cluesByStage[stageIdx][playerIdx]
  const cluesByStage = sc.stages.map((_, si) =>
    pids.map((__, pi) => buildPersonalClue(sc, sus, k, tk, si, pi, r))
  );

  // Qotil uchun maxfiy chalg'ituvchi ko'rsatma
  const decoyTraitIdx = (k + 1) % sc.traits.length;
  const decoyTrait = sc.traits[decoyTraitIdx];
  const decoyOption = decoyTrait.o[(tk[decoyTraitIdx] + 1) % 3];
  const killerDirective = `Qotil vazifasi: «${decoyTrait.q}» belgisini «${decoyOption}» deb himoya qiling va gumonni boshqaga burishga urining.`;

  return { pids, sus, k, tk, cluesByStage, killerDirective, pvp };
}

const S = { pid: null, name: "", code: "", host: false, mode: "pvp", sel: null, room: null, lastStage: -1, secret: true, listeningCode: null };
const saved = JSON.parse(localStorage.getItem("c404") || "null");
S.pid = (saved && saved.pid) || "p_" + Math.random().toString(36).slice(2, 9);
const persist = () => localStorage.setItem("c404", JSON.stringify({ pid: S.pid, code: S.code, host: S.host }));
const scOf = (room) => SCENARIOS.find((s) => s.id === room.scenarioId) || SCENARIOS[0];

function setPhoto(url) {
  const p = $("#bg-photo");
  if (!p) return;
  p.style.backgroundImage = url ? `url('${url}')` : "none";
  p.classList.toggle("on", Boolean(url));
}

function show(id) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  $("#" + id).classList.add("active");
  document.body.classList.toggle("in-scene", id === "screen-scene");
}

function resetToHome() {
  if (S.listeningCode) {
    db.ref("rooms/" + S.listeningCode).off();
    S.listeningCode = null;
  }
  S.code = "";
  S.host = false;
  S.sel = null;
  S.room = null;
  S.lastStage = -1;
  localStorage.removeItem("c404");
  localStorage.removeItem("c404_notes");
  if (notesEl) notesEl.value = "";
  setPhoto(null);
  document.body.dataset.stage = "0";
  show("screen-home");
}

// Syujetlar ro'yxatini to'ldirish
SCENARIOS.forEach((sc) => {
  const o = document.createElement("option");
  o.value = sc.id;
  o.textContent = sc.title;
  $("#scenario-select").appendChild(o);
});
$("#scenario-select").addEventListener("change", (e) => {
  document.body.dataset.theme = SCENARIOS.find((s) => s.id === e.target.value).theme;
});
document.body.dataset.theme = SCENARIOS[0].theme;

document.querySelectorAll(".mode-btn").forEach((b) => b.addEventListener("click", () => {
  document.querySelectorAll(".mode-btn").forEach((x) => x.classList.remove("active"));
  b.classList.add("active");
  S.mode = b.dataset.mode;
}));

const notesEl = $("#detective-notes");
if (notesEl) {
  notesEl.value = localStorage.getItem("c404_notes") || "";
  notesEl.addEventListener("input", () => localStorage.setItem("c404_notes", notesEl.value));
}

// ============ 4. XONA VA CHIQISH ============
async function newCode() {
  const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  for (;;) {
    let c = "";
    for (let i = 0; i < 4; i++) c += A[Math.floor(Math.random() * A.length)];
    if (!(await db.ref("rooms/" + c).once("value")).exists()) return c;
  }
}

$("#btn-create-room").addEventListener("click", async () => {
  const name = $("#player-name").value.trim();
  if (!name) { $("#home-error").textContent = "Avval ismingizni kiriting."; return; }
  $("#home-error").textContent = "";
  S.name = name; S.host = true; S.code = await newCode(); S.sel = null; S.lastStage = -1; persist();
  await db.ref("rooms/" + S.code).set({
    code: S.code, hostId: S.pid, scenarioId: $("#scenario-select").value, mode: S.mode,
    status: "lobby", stage: 0, seed: 1,
    players: { [S.pid]: { name, joinedAt: Date.now(), charIndex: 0, vote: null } }
  });
  listen(S.code);
});

$("#btn-join-room").addEventListener("click", async () => {
  const name = $("#player-name").value.trim();
  const code = $("#room-code-input").value.trim().toUpperCase();
  const err = $("#home-error");
  if (!name || code.length !== 4) { err.textContent = "Ismingiz va 4 harfli xona kodini kiriting."; return; }
  const snap = await db.ref("rooms/" + code).once("value");
  if (!snap.exists()) { err.textContent = "Bunday xona topilmadi."; return; }
  const room = snap.val(), ids = Object.keys(room.players || {});
  const already = ids.includes(S.pid);
  if (!already && room.status !== "lobby") { err.textContent = "Bu xonada o'yin boshlangan."; return; }
  if (!already && ids.length >= 4) { err.textContent = "Xona to'lgan (4 o'yinchi)."; return; }
  err.textContent = "";
  S.name = name; S.code = code; S.host = room.hostId === S.pid; S.sel = null; S.lastStage = -1; persist();
  if (!already) await db.ref(`rooms/${code}/players/${S.pid}`).set({ name, joinedAt: Date.now(), charIndex: ids.length, vote: null });
  listen(code);
});

async function leaveRoom() {
  const code = S.code;
  const pid = S.pid;
  if (code && pid) {
    const snap = await db.ref("rooms/" + code).once("value");
    if (snap.exists()) {
      const room = snap.val();
      const players = { ...(room.players || {}) };
      delete players[pid];
      const remainingIds = Object.keys(players).sort((a, b) => players[a].joinedAt - players[b].joinedAt);
      if (remainingIds.length === 0) {
        await db.ref("rooms/" + code).remove();
      } else {
        const updates = { [`players/${pid}`]: null };
        if (room.hostId === pid) {
          updates.hostId = remainingIds[0];
        }
        await db.ref("rooms/" + code).update(updates);
      }
    }
  }
  resetToHome();
}

$("#btn-leave-lobby").addEventListener("click", leaveRoom);
$("#btn-leave-game").addEventListener("click", leaveRoom);

$("#btn-copy-code").addEventListener("click", () => {
  navigator.clipboard.writeText(S.code);
  $("#btn-copy-code").textContent = "Nusxalandi";
  setTimeout(() => ($("#btn-copy-code").textContent = "Nusxalash"), 1500);
});

function listen(code) {
  if (S.listeningCode && S.listeningCode !== code) db.ref("rooms/" + S.listeningCode).off();
  S.listeningCode = code;
  db.ref("rooms/" + code).on("value", (snap) => {
    const room = snap.val();
    if (!room || !room.players || !room.players[S.pid]) {
      resetToHome();
      return;
    }
    S.room = room;
    S.host = room.hostId === S.pid;
    const sc = scOf(room);
    document.body.dataset.theme = sc.theme;
    document.body.dataset.stage = String(room.stage || 0);
    if (room.status === "lobby") renderLobby(room, sc);
    else if (room.status === "playing") renderGame(room, sc);
    else renderResult(room, sc);
  });
}

function renderLobby(room, sc) {
  setPhoto(null);
  document.body.dataset.stage = "0";
  show("screen-lobby");
  $("#lobby-room-code").textContent = room.code;
  $("#lobby-scenario-title").textContent = sc.title;
  $("#lobby-scenario-loc").textContent = sc.location;
  $("#lobby-mode-label").textContent = room.mode === "pvp"
    ? "Ichimizdagi soya (qotil o'yinchilar orasida)"
    : "Yopiq ish (qotil 5 gumondor orasida)";
  const ids = Object.keys(room.players || {});
  $("#player-count").textContent = ids.length;
  $("#lobby-players-list").innerHTML = ids.map((p) =>
    `<li><span>${esc(room.players[p].name)}${p === S.pid ? " (siz)" : ""}</span><span class="tag">${p === room.hostId ? "HOST" : "TAYYOR"}</span></li>`).join("");
  $("#host-lobby-controls").classList.toggle("hidden", !S.host);
  $("#guest-wait-msg").classList.toggle("hidden", S.host);
  const ok = ids.length >= 3 && ids.length <= 4;
  $("#btn-start-game").disabled = !ok;
  $("#btn-start-game").textContent = ok ? `Boshlash (${ids.length} o'yinchi)` : "Boshlash uchun kamida 3 o'yinchi kerak";
}

$("#btn-start-game").addEventListener("click", async () => {
  if (!S.host) return;
  const ids = Object.keys(S.room.players || {}).sort((a, b) => S.room.players[a].joinedAt - S.room.players[b].joinedAt);
  const u = { status: "playing", stage: 0, seed: 1 + Math.floor(Math.random() * 2147483000) };
  ids.forEach((p, i) => {
    u[`players/${p}/charIndex`] = i;
    u[`players/${p}/vote`] = null;
  });
  S.sel = null;
  localStorage.removeItem("c404_notes");
  if (notesEl) notesEl.value = "";
  await db.ref("rooms/" + S.code).update(u);
});

// ============ 5. O'YIN VA DETEKTIV OYNASI ============
const traitsHtml = (sc, tr) => sc.traits.map((t, i) =>
  `<div class="trait"><span>${esc(t.q)}</span><b>${esc(t.o[tr[i]])}</b></div>`).join("");

function renderGame(room, sc) {
  const si = room.stage || 0, st = sc.stages[si];
  document.body.dataset.stage = String(si);
  $("#scene-stage-badge").textContent = st.badge;
  $("#scene-time-badge").textContent = st.time;
  $("#scene-title").textContent = st.title;
  $("#scene-description").textContent = st.text;
  $("#scene-alert-box").textContent = st.alert;
  setPhoto(st.bg);

  if (S.lastStage !== si) {
    S.lastStage = si;
    show("screen-scene");
  }

  const D = derive(room, sc), me = room.players[S.pid], ch = sc.characters[me.charIndex] || sc.characters[0];
  const myIdx = Math.max(0, D.pids.indexOf(S.pid));
  const killer = D.pvp && D.sus[D.k].id === S.pid;

  $("#dash-stage-label").textContent = `${si + 1}-BOSQICH / ${sc.stages.length}`;
  $("#dash-scenario-name").textContent = sc.title;
  $("#my-character-name").textContent = ch.name;
  $("#my-secret-text").textContent = ch.secret;

  const rb = $("#my-role-banner");
  rb.classList.toggle("killer", killer);
  rb.textContent = killer
    ? "MAXFIY ROL: Siz qotilsiz! Qattiq shartlar ostida o'zingizni himoya qiling."
    : D.pvp
      ? "ROL: Detektiv. G'alaba uchun kamida 2/3 ovoz bilan qotilni toping."
      : "ROL: Detektiv. Qotil 5 gumondor ichida — ko'pchilik ovoz bilan toping.";

  const dirBox = $("#my-directive-box");
  if (dirBox) {
    dirBox.classList.toggle("hidden", !killer);
    dirBox.textContent = killer ? D.killerDirective : "";
  }

  let clues = "";
  for (let i = 0; i <= si; i++) {
    const item = D.cluesByStage[i][myIdx];
    if (item) {
      clues += `<li class="${item.isReal ? "real" : ""}"><span class="pill">${esc(item.label)}</span>${esc(item.text)}</li>`;
    }
  }
  $("#my-clues-list").innerHTML = clues;

  const card = (name, role, bio, tr) =>
    `<div class="entity"><div class="entity-head"><strong>${esc(name)}</strong><span>${esc(role)}</span></div><p>${esc(bio)}</p>${tr ? traitsHtml(sc, tr) : ""}</div>`;

  $("#tab-players-btn").textContent = D.pvp ? `Gumondorlar (${D.pids.length})` : `Hamkasblar (${D.pids.length})`;
  $("#tab-npcs-btn").textContent = D.pvp ? `Guvohlar (${sc.npcs.length})` : `Gumondorlar (${sc.npcs.length})`;

  $("#players-cards-container").innerHTML = D.pids.map((p, i) =>
    card(room.players[p].name + (p === S.pid ? " (siz)" : ""), sc.characters[i % sc.characters.length].name, sc.characters[i % sc.characters.length].bio, D.pvp ? D.sus[i].tr : null)).join("");

  $("#npcs-cards-container").innerHTML = sc.npcs.map((n, i) =>
    card(n.name, n.role, n.bio, D.pvp ? null : D.sus[i].tr)).join("");

  $("#tab-hint").textContent = D.pvp
    ? "Qotil o'yinchilardan biri. Har bir detektivdagi farqli faktlarni solishtiring."
    : "Qotil 5 gumondordan biri. Faqat bitta gumondorning barcha belgilari haqiqiy dalillarga mos keladi.";

  renderVote(room, D);
  $("#host-stage-bar").classList.toggle("hidden", !S.host);
  $("#btn-next-stage").textContent = si < sc.stages.length - 1 ? `${si + 2}-bosqichga o'tish (Yangi dalillar)` : "Ovoz berishni yakunlash va Qotilni ochish";
}

$("#btn-enter-dashboard").addEventListener("click", () => show("screen-dashboard"));
$("#btn-reopen-scene").addEventListener("click", () => show("screen-scene"));
$("#btn-toggle-secret").addEventListener("click", () => {
  S.secret = !S.secret;
  $("#secret-content").classList.toggle("hidden", !S.secret);
  $("#secret-hidden-placeholder").classList.toggle("hidden", S.secret);
  $("#btn-toggle-secret").textContent = S.secret ? "Yashirish" : "Ochish";
});
document.querySelectorAll(".tab-btn").forEach((b) => b.addEventListener("click", () => {
  document.querySelectorAll(".tab-btn").forEach((x) => x.classList.remove("active"));
  document.querySelectorAll(".tab-panel").forEach((x) => x.classList.remove("active"));
  b.classList.add("active");
  $("#" + b.dataset.tab).classList.add("active");
}));

$("#btn-next-stage").addEventListener("click", async () => {
  if (!S.host || !S.room) return;
  const sc = scOf(S.room), ref = db.ref("rooms/" + S.code);
  if (S.room.stage < sc.stages.length - 1) {
    await ref.update({ stage: S.room.stage + 1 });
  } else {
    await ref.update({ status: "result" });
  }
});

// ============ 6. OVOZ VA NATIJA (QAT'IY QOIDALAR) ============
function renderVote(room, D) {
  const myVote = room.players[S.pid].vote;
  const done = D.pids.filter((p) => room.players[p].vote).length;
  const voteTabBtn = $("#tab-vote-btn");
  if (voteTabBtn) voteTabBtn.textContent = `Ovoz (${done}/${D.pids.length})`;
  $("#vote-instruction").textContent = D.pvp
    ? "O'yinchilardan kim qotil? (Ovoz berilgach o'zgarmaydi)"
    : "5 gumondordan kim qotil? (Ovoz berilgach o'zgarmaydi)";

  const box = $("#vote-options-container");
  box.innerHTML = "";
  D.sus.forEach((s) => {
    if (D.pvp && s.id === S.pid) return;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "vote-option";
    b.textContent = D.pvp ? `${room.players[s.id].name} (${s.name})` : `${s.name} — ${s.role}`;
    if ((myVote || S.sel) === s.id) b.classList.add("selected");
    b.disabled = Boolean(myVote);
    b.addEventListener("click", () => {
      if (myVote) return;
      S.sel = s.id;
      box.querySelectorAll(".vote-option").forEach((x) => x.classList.remove("selected"));
      b.classList.add("selected");
      $("#btn-submit-vote").disabled = false;
    });
    box.appendChild(b);
  });

  $("#btn-submit-vote").disabled = Boolean(myVote) || !S.sel;
  $("#btn-submit-vote").textContent = myVote ? "Ovozingiz qabul qilindi (qulflangan)" : "Ovozni tasdiqlash";
  $("#vote-status-msg").textContent = `Ovoz berganlar: ${done} / ${D.pids.length}`;
}

$("#btn-submit-vote").addEventListener("click", async () => {
  if (!S.sel || !S.code || !S.pid) return;
  const snap = await db.ref(`rooms/${S.code}/players/${S.pid}/vote`).once("value");
  if (snap.exists() && snap.val()) return;
  await db.ref(`rooms/${S.code}/players/${S.pid}/vote`).set(S.sel);
});

function renderResult(room, sc) {
  show("screen-result");
  document.body.dataset.stage = "2";
  const D = derive(room, sc), K = D.sus[D.k];
  const pl = room.players || {};

  // Qat'iy g'alaba sharti: PvP da ovoz beruvchilarning kamida 2/3 qismi topishi kerak
  const voters = D.pids.filter((p) => !(D.pvp && p === K.id));
  const right = voters.filter((p) => pl[p] && pl[p].vote === K.id).length;
  const win = D.pvp
    ? (voters.length > 0 && right * 3 >= voters.length * 2)
    : (right * 2 > D.pids.length);

  $("#result-headline").textContent = win
    ? "Detektivlar qat'iy g'alaba qildi!"
    : (D.pvp ? "Qotil g'alaba qildi (2/3 ovoz yetarli bo'lmadi)!" : "Qotil qochib ketdi (ko'pchilik ovoz to'planmadi)!");

  $("#result-culprit-name").textContent = D.pvp ? `${pl[K.id].name} (${K.name})` : `${K.name} — ${K.role}`;
  $("#result-explanation").textContent = sc.traits.map((t, i) => t.f.replace("{o}", t.o[D.tk[i]])).join(" ");

  const label = (v) => {
    if (!v) return "ovoz bermagan";
    const s = D.sus.find((x) => x.id === v);
    return s ? (D.pvp ? (pl[s.id] ? pl[s.id].name : "Chiqib ketgan") : s.name) : "?";
  };
  $("#result-votes-list").innerHTML = D.pids.map((p) =>
    `<li><strong>${esc(pl[p].name)}</strong>${p === K.id && D.pvp ? " (qotil)" : ""}: ${esc(label(pl[p].vote))}</li>`).join("");

  const F = FATES[sc.id], box = $("#result-fates");
  if (box && $("#fates-title")) {
    $("#fates-title").textContent = win ? "Qolganlarning taqdiri" : "Ish yopilmadi";
    if (!win || !F) {
      box.innerHTML = `<li>${esc(F ? F.lost : "Qotil izsiz g'oyib bo'ldi.")}</li>`;
      return;
    }
    const rows = [];
    D.pids.forEach((p, i) => {
      if (!(D.pvp && p === K.id)) {
        const ch = sc.characters[i % sc.characters.length];
        rows.push([`${pl[p].name} (${ch.name})`, F.chars[i % F.chars.length]]);
      }
    });
    sc.npcs.forEach((n, i) => { if (D.pvp || "npc_" + i !== K.id) rows.push([`${n.name}, ${n.role}`, F.npcs[i]]); });
    box.innerHTML = `<li class="real"><span class="pill">QOTIL</span>${esc(K.name)} qo'lga olindi.</li>` +
      rows.map((r) => `<li><span class="pill">${esc(r[0])}</span>${esc(r[1])}</li>`).join("");
  }
}

$("#btn-back-home").addEventListener("click", resetToHome);

// Sahifa yangilansa o'yinga qaytish
(async () => {
  if (!saved || !saved.code) return;
  const snap = await db.ref("rooms/" + saved.code).once("value");
  const room = snap.val();
  if (room && room.players && room.players[S.pid]) {
    S.code = saved.code;
    S.host = room.hostId === S.pid;
    listen(S.code);
  } else {
    resetToHome();
  }
})();

// ============ 7. 5 TA SYUJET UCHUN TAQDIRLAR ============
const FATES = {
  silk: {
    chars: [
      "Zulayho tadqiqotini o'z nomi bilan nashr etdi va Buxoro universitetida kafedra mudiri bo'ldi.",
      "Mark soxta nusxani muzeyga topshirib, diplomatik janjaldan zo'rg'a qutuldi.",
      "Rustam ota qarzini to'lab, karvonini Samarqandga eson-omon yetkazdi.",
      "Nigora dori xatosini o'zi tan oldi, afv etildi va shifoxonaga qaytdi."
    ],
    npcs: [
      "Anvar daftarini tuzatib, bosh konduktor bo'ldi.",
      "Madam Lena Buxoro sahnasida so'nggi chiqishini qildi va izsiz ketdi.",
      "Kapitan Orlov cho'ldagi izlarni hisobotiga yozib, mukofot oldi.",
      "Hasan Buxoro bekatida o'z oshxonasini ochdi.",
      "Qori Sattor moy savdosini tashlab, bu kechani butun umr hikoya qilib yurdi."
    ],
    lost: "Poyezd Buxoroga yetdi. Qotil olomon orasida g'oyib bo'ldi, o'rama hech qachon topilmadi."
  },
  neon: {
    chars: [
      "Kai yadro loglarini ochiq e'lon qilib, shaharning eng mashhur xakeriga aylandi.",
      "Yuna firibgarlik rejasini tan olib, litsenziyasidan mahrum bo'ldi.",
      "Ren ishni yopib, kiber-politsiyada bo'lim boshlig'i bo'ldi.",
      "Mika intervyuni nashr etib, jurnalistika mukofotini oldi."
    ],
    npcs: [
      "Hiroshi-9 xotirasi tozalanib, yangi qo'riqlash tarmog'iga ulandi.",
      "Dr. Sora Hananing tadqiqotini davom ettirdi va yangi kashfiyotni uning nomi bilan atadi.",
      "Taro barini yopib, qirg'oqdagi kichik kafega ko'chdi.",
      "Akira vositachilik tarmog'ini tarqatib yubordi va izsiz yo'qoldi.",
      "Emi-X Hananing so'nggi xabarini ovozli yodgorlikka aylantirdi."
    ],
    lost: "Politsiya dronlari yetib kelganda yadro shahar tashqarisida edi. Qotil neon olomonda yo'qoldi."
  },
  orbit: {
    chars: [
      "Daniyar ruxsatsiz chiqishi uchun hisobot berdi va keyingi uchishga ruxsat oldi.",
      "Ingrid nusxalangan namunani topshirib, gen-bank rahbari bo'lib qoldi.",
      "Sam kislorod tizimini qayta yozib, stansiyaning yangi avtomatikasini yaratdi.",
      "Lin yashirin xabarini tan oldi va Yerga qaytarildi."
    ],
    npcs: [
      "ARIA jurnalini ochiq qoldirib, yangi kapitan yordamchisiga aylandi.",
      "Dr. Kovalenko yangi tajriba laboratoriyasiga kapitanning nomini berdi.",
      "Pablo ombor kalitlarini topshirdi va stansiyada oshpaz bo'lib qoldi.",
      "Hana tashqi namunalarni Yerga yetkazib, ekspeditsiyani yakunladi.",
      "Mayor Brandt Yerga to'liq hisobot yuborib, stansiyani tark etdi."
    ],
    lost: "Aloqa tiklanganda qotil namunalarni allaqachon yashirgan edi. Orbita-9 shubha ichida aylanishda davom etdi."
  },
  alpine: {
    chars: [
      "Klara muzlik namunalari bo'yicha yirik ilmiy grant yutib oldi.",
      "Marko aloqa tizimini tiklab, xizmat intizomi bo'yicha ogohlantirish bilan qutuldi.",
      "Sofiya tibbiy ombor hisobotini tartibga keltirib, ekspeditsiyani yakunladi.",
      "Lukas Jr. stansiyaning bosh tizim administratoriga aylandi."
    ],
    npcs: [
      "Hans baza xavfsizlik protokollarini yangiladi.",
      "Dr. Elena Novak yangi muz qatlami kashfiyotini e'lon qildi.",
      "Pyer ekspeditsiya tugagach Shveysariyada tog' restoranini ochdi.",
      "Greta iqlim o'zgarishi bo'yicha muhim ma'ruzani taqdim etdi.",
      "Tomas generator tizimini to'liq modernizatsiya qildi."
    ],
    lost: "Tongda vertolyot yetib keldi, ammo qotil bo'ron izlari orasida haqiqatni yashirib ulgurgan edi."
  },
  cairo: {
    chars: [
      "Laylo qadimiy papirus matnini to'liq tarjima qilib, xalqaro e'tirofga erishdi.",
      "Artur muzey fondiga rasmiy xayriya ajratib, obro'sini saqlab qoldi.",
      "Karim muzeyning barcha xavfsizlik datchiklarini yangiladi.",
      "Nadiya Qohira muzeyi haqida shov-shuvli hujjatli filmni namoyish etdi."
    ],
    npcs: [
      "Amir tungi smena boshlig'i etib tayinlandi.",
      "Samira papirusni maxsus shisha kapsulada qayta tikladi.",
      "Mustafo yerosti arxivini raqamlashtirish loyihasini boshladi.",
      "Klara eksponatlar sug'urtasini muvaffaqiyatli rasmiylashtirdi.",
      "Farid muzeyning eng mashhur ekskursovodiga aylandi."
    ],
    lost: "Tong otib eshiklar ochilganda qadimiy papirus Qohiraning qora bozoriga chiqib ketgan edi."
  }
};
