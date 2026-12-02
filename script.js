/**
 * BookVerse — O‘zbek Elektron Kutubxonasi
 * Sof HTML5, CSS3 va Vanilla JavaScript arxitekturasi
 */

const STORAGE_KEYS = {
  theme: "bookverse_theme_v1",
  readerTheme: "bookverse_reader_theme_v1",
  readerFontSize: "bookverse_reader_font_v1",
  favorites: "bookverse_favorites_v1",
  completed: "bookverse_completed_v1",
  lists: "bookverse_lists_v1",
  bookmarks: "bookverse_bookmarks_v1",
  progress: "bookverse_progress_v1",
  history: "bookverse_history_v1",
  searchHistory: "bookverse_search_history_v1",
  reviews: "bookverse_reviews_v1",
};

const CATEGORIES = [
  "Badiiy adabiyot",
  "Tarixiy kitoblar",
  "Romanlar",
  "Fantastika",
  "Detektiv",
  "Psixologiya",
  "Falsafa",
  "Ilmiy kitoblar",
  "Biznes va moliya",
  "Diniy adabiyot",
  "Bolalar adabiyoti",
  "She'riyat",
  "Sarguzasht",
  "Biografiya",
  "O‘zbek klassikasi",
  "Jahon adabiyoti",
  "Ta'lim va rivojlanish",
];

const AUTHORS = [
  {
    id: "abdulla-qodiriy",
    name: "Abdulla Qodiriy",
    dates: "1894 — 1938",
    birthPlace: "Toshkent",
    era: "XX asr o‘zbek adabiyoti · O‘zbek romanchiligi asoschisi",
    bio: "Abdulla Qodiriy (Julqunboy) — o‘zbek romanchiligining asoschisi, publitsist va jamoat arbobi. Uning tarixiy-maishiy romanlari o‘zbek nasrini jahon badiiy tafakkuri darajasiga olib chiqqan.",
    famousWorks: ["O‘tkan kunlar", "Mehrobdan chayon", "Obid ketmon"],
    related: ["cholpon", "oybek", "abdulla-qahhor"],
  },
  {
    id: "cholpon",
    name: "Abdulhamid Cho‘lpon",
    dates: "1897 — 1938",
    birthPlace: "Andijon",
    era: "Jadid adabiyoti va yangi o‘zbek she'riyati",
    bio: "Abdulhamid Sulaymon o‘g‘li Cho‘lpon — XX asr o‘zbek she'riyati, nasri va dramaturgiyasining yirik namoyandasi, mahoratli tarjimon. Uning asarlarida ozodlik, ma'rifat va insoniy qadr-qimmat g‘oyalari yetakchi o‘rin tutadi.",
    famousWorks: ["Kecha va kunduz", "Uyg‘onish", "Buloqlar"],
    related: ["abdulla-qodiriy", "abdulla-avloniy", "oybek"],
  },
  {
    id: "oybek",
    name: "Oybek",
    dates: "1905 — 1968",
    birthPlace: "Toshkent",
    era: "XX asr o‘zbek nasri va adabiyotshunosligi",
    bio: "Muso Toshmuhammad o‘g‘li Oybek — O‘zbekiston xalq yozuvchisi, shoir va akademik. Tarixiy-biografik va ijtimoiy romanlari orqali o‘zbek adabiyotida chuqur psixologik tasvir maktabini yaratgan.",
    famousWorks: ["Qutlug‘ qon", "Navoiy", "Oltin vodiydan shabadalar"],
    related: ["abdulla-qodiriy", "gafur-gulom", "pirimqul-qodirov"],
  },
  {
    id: "gafur-gulom",
    name: "G‘afur G‘ulom",
    dates: "1903 — 1966",
    birthPlace: "Toshkent",
    era: "O‘zbek she'riyati va hajviy nasri",
    bio: "G‘afur G‘ulom — O‘zbekiston xalq shoiri, akademik. Uning she'riyati xalqona ohang va falsafiy teranlik bilan ajralib tursa, «Shum bola» qissasi o‘zbek adabiyotining eng sevimli nasriy asarlaridan biridir.",
    famousWorks: ["Shum bola", "Yodgor", "Sen yetim emassan"],
    related: ["oybek", "abdulla-qahhor", "said-ahmad"],
  },
  {
    id: "abdulla-qahhor",
    name: "Abdulla Qahhor",
    dates: "1907 — 1968",
    birthPlace: "Qo‘qon",
    era: "O‘zbek hikoyachiligi va dramaturgiyasi",
    bio: "Abdulla Qahhor — O‘zbekiston xalq yozuvchisi, hikoya janrining beqiyos ustasi. Qisqa, lo‘nda jumlalar orqali chuqur ijtimoiy va ma'naviy haqiqatlarni ochib berish mahorati bilan mashhur.",
    famousWorks: ["O‘g‘ri", "Anor", "Sinchalak", "Sarob"],
    related: ["said-ahmad", "utkir-hoshimov", "gafur-gulom"],
  },
  {
    id: "said-ahmad",
    name: "Said Ahmad",
    dates: "1920 — 2007",
    birthPlace: "Toshkent",
    era: "Zamonaviy o‘zbek nasri va hajviyoti",
    bio: "Said Ahmad (Husanxo‘jayev) — O‘zbekiston Qahramoni, xalq yozuvchisi. «Ufq» trilogiyasi va o‘tkir hajviy hikoyalari bilan keng kitobxonlar mehrini qozongan.",
    famousWorks: ["Ufq", "Jimjitlik", "Kelinlar qo‘zg‘oloni"],
    related: ["abdulla-qahhor", "utkir-hoshimov", "xudoyberdi-toxtaboyev"],
  },
  {
    id: "utkir-hoshimov",
    name: "O‘tkir Hoshimov",
    dates: "1941 — 2013",
    birthPlace: "Toshkent",
    era: "XX asr oxiri — XXI asr boshlari o‘zbek nasri",
    bio: "O‘tkir Hoshimov — O‘zbekiston xalq yozuvchisi. Insoniy mehr-oqibat, ona siymosi, urush va tinchlik davri taqdirlarini samimiy va ta'sirchan uslubda tasvirlagan.",
    famousWorks: ["Dunyoning ishlari", "Ikki eshik orasi", "Tushda kechgan umrlar"],
    related: ["said-ahmad", "shukur-xolmirzayev", "togay-murod"],
  },
  {
    id: "togay-murod",
    name: "Tog‘ay Murod",
    dates: "1948 — 2003",
    birthPlace: "Denov tumani, Surxondaryo",
    era: "Milliy ruhdagi zamonaviy o‘zbek nasri",
    bio: "Tog‘ay Murod (Mengnorov) — O‘zbekiston xalq yozuvchisi. Surxon vohasi xalqining tili, ohangdor uslubi va milliy ruhiyatini o‘ziga xos lirik-epik nasrga olib kirgan.",
    famousWorks: ["Otamdan qolgan dalalar", "Yulduzlar mangu yonadi", "Ot kishnagan oqshom"],
    related: ["shukur-xolmirzayev", "utkir-hoshimov", "isajon-sulton"],
  },
  {
    id: "pirimqul-qodirov",
    name: "Pirimqul Qodirov",
    dates: "1928 — 2010",
    birthPlace: "O‘ratepa",
    era: "O‘zbek tarixiy romanchiligi",
    bio: "Pirimqul Qodirov — O‘zbekiston xalq yozuvchisi, adabiyotshunos olim. Bobur va Boburiylar davriga bag‘ishlangan tarixiy romanlari o‘zbek adabiyotining oltin xazinasidan joy olgan.",
    famousWorks: ["Yulduzli tunlar", "Avlodlar dovoni", "Uch ildiz"],
    related: ["odil-yoqubov", "zahiriddin-bobur", "oybek"],
  },
  {
    id: "erkin-vohidov",
    name: "Erkin Vohidov",
    dates: "1936 — 2016",
    birthPlace: "Oltiariq tumani, Farg‘ona",
    era: "Zamonaviy o‘zbek she'riyati va mumtoz an'analar",
    bio: "Erkin Vohidov — O‘zbekiston Qahramoni, xalq shoiri va tarjimon. G‘azal, doston va zamonaviy lirik she'rlari, shuningdek Gyotening «Faust» asari tarjimasi bilan mashhur.",
    famousWorks: ["Ruhlar isyoni", "O‘zbegim", "Nido"],
    related: ["abdulla-oripov", "muhammad-yusuf", "alisher-navoiy"],
  },
  {
    id: "abdulla-oripov",
    name: "Abdulla Oripov",
    dates: "1941 — 2016",
    birthPlace: "Koson tumani, Qashqadaryo",
    era: "Falsafiy o‘zbek she'riyati",
    bio: "Abdulla Oripov — O‘zbekiston Qahramoni, xalq shoiri, O‘zbekiston Davlat madhiyasi matni muallifi. Uning she'riyati chuqur falsafiy mushohada va badiiy barkamollik bilan ajralib turadi.",
    famousWorks: ["Jannatga yo‘l", "O‘zbekiston", "Hakim va ajal"],
    related: ["erkin-vohidov", "muhammad-yusuf", "alisher-navoiy"],
  },
  {
    id: "muhammad-yusuf",
    name: "Muhammad Yusuf",
    dates: "1954 — 2001",
    birthPlace: "Marhamat tumani, Andijon",
    era: "Xalqona zamonaviy o‘zbek she'riyati",
    bio: "Muhammad Yusuf — O‘zbekiston xalq shoiri. Sodda, samimiy, yurt va ona tabiatga muhabbat bilan yo‘g‘rilgan she'rlari keng xalq ommasining qalbidan joy olgan.",
    famousWorks: ["Saylanma", "Vatanim", "Erka kiyik"],
    related: ["erkin-vohidov", "abdulla-oripov"],
  },
  {
    id: "alisher-navoiy",
    name: "Alisher Navoiy",
    dates: "1441 — 1501",
    birthPlace: "Hirot",
    era: "XV asr Temuriylar uyg‘onish davri · Mumtoz o‘zbek adabiyoti",
    bio: "Nizomiddin Mir Alisher Navoiy — buyuk mutafakkir, shoir va davlat arbobi. Turkiy (eski o‘zbek) adabiy tilining asoschisi, besh dostondan iborat «Xamsa» hamda axloqiy-falsafiy asarlar muallifi.",
    famousWorks: ["Xamsa", "Xazoyin ul-maoniy", "Mahbub ul-qulub"],
    related: ["zahiriddin-bobur", "oybek", "odil-yoqubov"],
  },
  {
    id: "zahiriddin-bobur",
    name: "Zahiriddin Muhammad Bobur",
    dates: "1483 — 1530",
    birthPlace: "Andijon",
    era: "XVI asr o‘zbek adabiyoti va tarixnavisligi",
    bio: "Zahiriddin Muhammad Bobur — shoh, sarkarda, shoir va tarixchi. Uning «Boburnoma» asari jahon memuar adabiyotining nodir yodgorligi sifatida tan olingan.",
    famousWorks: ["Boburnoma", "Devon", "Mubayyin"],
    related: ["alisher-navoiy", "pirimqul-qodirov"],
  },
  {
    id: "hamza",
    name: "Hamza Hakimzoda Niyoziy",
    dates: "1889 — 1929",
    birthPlace: "Qo‘qon",
    era: "XX asr boshlari ma'rifatparvarlik va dramaturgiya",
    bio: "Hamza Hakimzoda Niyoziy — shoir, dramaturg, bastakor va pedagog. O‘zbek milliy teatri va jadid maktablari rivojida muhim o‘rin tutgan.",
    famousWorks: ["Boy ila xizmatchi", "Maysaraning ishi"],
    related: ["cholpon", "abdulla-avloniy"],
  },
  {
    id: "shukur-xolmirzayev",
    name: "Shukur Xolmirzayev",
    dates: "1940 — 2005",
    birthPlace: "Boysun tumani, Surxondaryo",
    era: "Zamonaviy o‘zbek hikoya va qissachiligi",
    bio: "Shukur Xolmirzayev — O‘zbekiston xalq yozuvchisi. Tabiat va inson ruhiyati o‘rtasidagi nozik bog‘liqlikni teran badiiy mahorat bilan tasvirlagan.",
    famousWorks: ["O‘n sakkizga kirmagan kim bor", "Qora kamar", "Olabo‘ji"],
    related: ["togay-murod", "utkir-hoshimov"],
  },
  {
    id: "isajon-sulton",
    name: "Isajon Sulton",
    dates: "1967",
    birthPlace: "Rishton tumani, Farg‘ona",
    era: "XXI asr zamonaviy o‘zbek nasri",
    bio: "Isajon Sulton — O‘zbekiston xalq yozuvchisi. Falsafiy-ramziy va tarixiy-ma'rifiy romanlari bilan zamonaviy o‘zbek adabiyotini boyitib kelayotgan adib.",
    famousWorks: ["Boqiy darbadar", "Ozod", "Alisher Navoiy"],
    related: ["ulugbek-hamdam", "togay-murod"],
  },
  {
    id: "xudoyberdi-toxtaboyev",
    name: "Xudoyberdi To‘xtaboyev",
    dates: "1932 — 2021",
    birthPlace: "O‘zbekiston tumani, Farg‘ona",
    era: "O‘zbek bolalar va o‘smirlar adabiyoti",
    bio: "Xudoyberdi To‘xtaboyev — O‘zbekiston xalq yozuvchisi. Sarguzasht, hajv va tarbiyaviy ruhdagi asarlari bir necha avlod bolalarining eng sevimli kitoblariga aylangan.",
    famousWorks: ["Sariq devni minib", "Sariq devning o‘limi", "Shirin qovunlar mamlakati"],
    related: ["gafur-gulom", "tohir-malik"],
  },
  {
    id: "tohir-malik",
    name: "Tohir Malik",
    dates: "1946 — 2019",
    birthPlace: "Toshkent",
    era: "Detektiv, fantastika va ma'naviy-axloqiy nasr",
    bio: "Tohir Malik (Hobilov) — O‘zbekiston xalq yozuvchisi. Detektiv va ma'naviy-tarbiyaviy mavzudagi asarlari bilan o‘zbek kitobxonlari orasida katta shuhrat qozongan.",
    famousWorks: ["Shaytanat", "Alvido, bolalik", "Odamiylik mulki"],
    related: ["xudoyberdi-toxtaboyev", "utkir-hoshimov"],
  },
  {
    id: "ulugbek-hamdam",
    name: "Ulug‘bek Hamdam",
    dates: "1968",
    birthPlace: "Marhamat tumani, Andijon",
    era: "Mustaqillik davri o‘zbek nasri va adabiyotshunosligi",
    bio: "Ulug‘bek Hamdam — yozuvchi, shoir va adabiyotshunos olim. «Muvozanat» romani insonning o‘zgaruvchan davrdagi ma'naviy izlanishlarini chuqur yoritadi.",
    famousWorks: ["Muvozanat", "Sabo va Samandar", "Isyon va itoat"],
    related: ["isajon-sulton", "togay-murod"],
  },
  {
    id: "odil-yoqubov",
    name: "Odil Yoqubov",
    dates: "1926 — 2009",
    birthPlace: "Qarnoq, Turkiston",
    era: "O‘zbek tarixiy va ijtimoiy romanchiligi",
    bio: "Odil Yoqubov — O‘zbekiston xalq yozuvchisi. Mirzo Ulug‘bek va Ibn Sino davriga bag‘ishlangan tarixiy romanlari bilan mashhur.",
    famousWorks: ["Ulug‘bek xazinasi", "Ko‘hna dunyo", "Diyonat"],
    related: ["pirimqul-qodirov", "oybek"],
  },
  {
    id: "abdulla-avloniy",
    name: "Abdulla Avloniy",
    dates: "1878 — 1934",
    birthPlace: "Toshkent",
    era: "Jadid ma'rifatparvarligi va pedagogika",
    bio: "Abdulla Avloniy — ma'rifatparvar pedagog, shoir va dramaturg. Axloq va tarbiya masalalariga bag‘ishlangan «Turkiy guliston yoxud axloq» asari o‘zbek pedagogikasining asosiy manbalaridandir.",
    famousWorks: ["Turkiy guliston yoxud axloq", "Advokatlik osonmi?"],
    related: ["cholpon", "hamza"],
  },
  {
    id: "yusuf-xos-hojib",
    name: "Yusuf Xos Hojib",
    dates: "XI asr (taxm. 1020)",
    birthPlace: "Bolosog‘un",
    era: "Qoraxoniylar davri turkiy adabiyot va falsafa",
    bio: "Yusuf Xos Hojib — turkiy xalqlarning buyuk mutafakkir shoiri. 1069–1070-yillarda yozilgan «Qutadg‘u bilig» («Saodatga eltuvchi bilim») dostoni davlat boshqaruvi, adolat va axloq haqidagi qomusiy asardir.",
    famousWorks: ["Qutadg‘u bilig"],
    related: ["alisher-navoiy", "forobiy"],
  },
  {
    id: "forobiy",
    name: "Abu Nasr Forobiy",
    dates: "873 — 950",
    birthPlace: "Forob (O‘tror)",
    era: "Sharq Uyg‘onish davri falsafasi",
    bio: "Abu Nasr Muhammad ibn Muhammad Forobiy — «Muallimi soniy» unvoni bilan mashhur buyuk faylasuf, musiqashunos va qomusiy olim.",
    famousWorks: ["Fozil odamlar shahri", "Ilmlarning kelib chiqishi"],
    related: ["ibn-sino", "yusuf-xos-hojib"],
  },
  {
    id: "ibn-sino",
    name: "Abu Ali ibn Sino",
    dates: "980 — 1037",
    birthPlace: "Afshona, Buxoro",
    era: "Sharq Uyg‘onish davri tibbiyoti va falsafasi",
    bio: "Abu Ali al-Husayn ibn Abdulloh ibn Sino — jahon ilm-fani tarixida chuqur iz qoldirgan tabib, faylasuf va alloma. «Tib qonunlari» asari asrlar davomida asosiy tibbiy qo‘llanma bo‘lib xizmat qilgan.",
    famousWorks: ["Tib qonunlari", "Kitob ash-shifo", "Donishnoma"],
    related: ["forobiy", "alisher-navoiy"],
  },
  {
    id: "jahon-mualliflari",
    name: "Jahon adabiyoti tarjimalari",
    dates: "Turli davrlar",
    birthPlace: "Jahon adabiyoti",
    era: "O‘zbek tiliga o‘girilgan sara asarlar",
    bio: "O‘zbek tarjima maktabi ustalarining sa'y-harakati bilan jahon adabiyotining mashhur namunalari o‘zbek tilida nashr etilgan.",
    famousWorks: ["Kichkina shahzoda", "Alkimyogar", "Sherlok Xolms sarguzashtlari"],
    related: ["abdulla-qodiriy", "erkin-vohidov"],
  },
];

const BOOKS = [
  {
    id: "otkan-kunlar",
    title: "O‘tkan kunlar",
    authorId: "abdulla-qodiriy",
    genre: "O‘zbek klassikasi",
    categories: ["O‘zbek klassikasi", "Romanlar", "Tarixiy kitoblar", "Badiiy adabiyot"],
    year: 1925,
    language: "O‘zbek tili",
    pages: 384,
    description:
      "O‘zbek adabiyotidagi ilk to‘laqonli roman. XIX asr o‘rtalaridagi Toshkent va Marg‘ilon ijtimoiy hayoti fonida Otabek va Kumushbibining sof muhabbati hamda fojiali taqdiri tasvirlanadi.",
    keywords: ["otabek", "kumush", "margilon", "toshkent", "roman", "klassika"],
    coverImage: "/src/assets/images/cover_otkan_kunlar_1796220083858.jpg",
    coverStyle: { bg: "#4a3228", accent: "#d8b482", motif: "arch" },
    accessType: "open",
    shelves: ["readers-choice", "most-read", "week-books"],
    popularityScore: 98,
    demoRating: 4.9,
    chapters: [
      {
        title: "Muqaddima: Yozg‘uvchidan",
        text: [
          "Modomiki, biz yangi davrga oyoq qo‘ydik, bas, biz har bir yo‘sunda ham shu yangi davrning yangiliklari ketidan ergashamiz va shunga o‘xshash dostonchilik, ro‘monchilik va hikoyachiliklarda ham yangarishg‘a, xalqimizni shu zamonning «Tohir-Zuhra»lari, «Chor darvesh»lari, «Farhod-Shirin» va «Bahromgo‘r»lari bilan tanishtirishka o‘zimizda majburiyat his etamiz.",
          "Yozmoqqa niyatlanganim ushbu — «O‘tkan kunlar», yangi zamon ro‘monchilig‘i bilan tanishish yo‘lida kichkina bir tajriba, yana to‘g‘risi, bir havasdir. Ma'lumki, har bir ishning ham yangi — ibtidoiy davrida talay kamchiliklar bilan maydong‘a chiqishi, ahllarining yetishmaklari ila sekin-sekin tuzalib, takomulga yuz tutishi tabiiy bir holdir.",
          "Mana shuning daldasida havasimda jasorat etdim, havaskorlik orqasida kechaturgan qusur va xatolardan cho‘chib turmadim. Moziyg‘a qaytib ish ko‘rish xayrlik, deydilar. Shunga ko‘ra mavzu'ni moziydan, yaqin o‘tkan kunlardan, tariximizning eng kirlik, qora kunlari bo‘lg‘an keyingi «xon zamonlari»dan belguladim.",
        ],
      },
      {
        title: "1-bob. Toshkentliklar Marg‘ilonda",
        text: [
          "1264-inchi hijriya, dalv oyining o‘n yettinchisi, qishki kunlarning biri, quyosh botqan, tevarakdan shom azoni eshitiladir... Darbozasi sharqi-janubiyga qaratib qurilg‘an bu dongdor saroyni Toshkent, Samarqand va Buxoro savdogarlari egallaganlar, saroydagi bir-ikki hujrani istisno qilish bilan boshqalari musofirlar ila to‘la.",
          "Saroy ahli kunduzgi ish kuchlaridan bo‘shab hujralariga qaytqanlar, ko‘b hujralar kechlik osh pishirish ila mashg‘ul, shuning uchun kunduzgiga qarag‘anda saroy jonliq: kishilarning shaqillashib so‘zlashishlari, xoxolab kulishishlari saroyni ko‘kka ko‘targudek.",
          "Saroyning to‘rida boshqalarg‘a qarag‘anda ko‘rkamrak bir hujra, anovi hujralarga kiygiz to‘shalgani holda bu hujrada qip-qizil gilam, uttalarda bo‘z ko‘rpalar ko‘rilgan bo‘lsa, munda ipak va adras ko‘rpalar, narigilarda qora charoq sasig‘anda, bu hujrada sham' yonadir, o‘zga hujralarda yengil tabiatlik, serchaqchaq kishilar bo‘lg‘anida bu hujraning egasi boshqacha yaratilishda.",
        ],
      },
      {
        title: "2-bob. Xon qizig‘a loyiq bir yigit",
        text: [
          "Og‘ir tabiatlik, ulug‘ gavdalik, ko‘rkam va oq yuzlik, kelishgan, qora ko‘zlik, mutanosib qora qoshliq va endigina murti sabz urgan bir yigit. Bas, bu hujra bino va jihoz jihatidan ham, ega jihatidan ham diqqatni o‘ziga jalb etarlik edi.",
          "Qutidor bilan Ziyo shohichi hamda Rahmatlar hujraga kirib ko‘rishdilar. Otabek mehmonlarga joy ko‘rsatib, choy va shirinliklar qo‘ydi. Suhbat asnosida Marg‘ilonning tinchligi, savdo yo‘llarining ahvoli va zamona tartibsizliklari haqida mulohaza yuritildi.",
          "Rahmat Otabekning teran fikri, odobi va so‘zga chechanligini ko‘rib, ko‘nglida unga nisbatan chuqur hurmat uyg‘ondi. O‘sha kecha boshlangan tanishuv keyinchalik ikki shahar taqdirini bog‘lagan buyuk voqealarga debocha bo‘ldi.",
        ],
      },
    ],
  },
  {
    id: "yulduzli-tunlar",
    title: "Yulduzli tunlar",
    authorId: "pirimqul-qodirov",
    genre: "Tarixiy kitoblar",
    categories: ["Tarixiy kitoblar", "Romanlar", "Biografiya", "Badiiy adabiyot"],
    year: 1979,
    language: "O‘zbek tili",
    pages: 560,
    description:
      "Zahiriddin Muhammad Boburning murakkab hayot yo‘li, Andijon taxtidan boshlab Hirot, Qobul va Hindistongacha kechgan tarixiy kurashlari hamda ijodiy qalbi haqida mahobatli tarixiy roman.",
    keywords: ["bobur", "andijon", "samarqand", "tarix", "temuriylar"],
    coverImage: "/src/assets/images/cover_yulduzli_tunlar_1796220084605.jpg",
    coverStyle: { bg: "#1c2d42", accent: "#d7b377", motif: "star" },
    accessType: "preview",
    shelves: ["readers-choice", "most-read", "week-books"],
    popularityScore: 96,
    demoRating: 4.9,
    legitimateOptions: [
      "Alisher Navoiy nomidagi O‘zbekiston Milliy kutubxonasi fondi",
      "G‘afur G‘ulom va Sharq nashriyotlarining rasmiy bosma nashrlari",
      "O‘zbekiston bo‘ylab kitob do‘konlari va viloyat axborot-kutubxona markazlari",
    ],
  },
  {
    id: "xamsa",
    title: "Xamsa: Hayrat ul-abror",
    authorId: "alisher-navoiy",
    genre: "She'riyat",
    categories: ["She'riyat", "O‘zbek klassikasi", "Falsafa", "Diniy adabiyot"],
    year: 1483,
    language: "Chig‘atoy / O‘zbek tili",
    pages: 420,
    description:
      "Alisher Navoiyning mashhur «Xamsa» majmuasining birinchi falsafiy-axloqiy dostoni. Unda adolat, saxovat, kamtarlik, ilm-ma'rifat va insoniy komillik ulug‘lanadi.",
    keywords: ["navoiy", "xamsa", "hayrat ul-abror", "doston", "hikmat"],
    coverImage: "/src/assets/images/cover_navoiy_xamsa_1796220084962.jpg",
    coverStyle: { bg: "#1f3252", accent: "#e0b96b", motif: "girih" },
    accessType: "open",
    shelves: ["readers-choice", "week-books"],
    popularityScore: 95,
    demoRating: 4.9,
    chapters: [
      {
        title: "So‘z ta'rifi va ilohiy hikmat",
        text: [
          "So‘zdurki nishon berur o‘likka jondin, / So‘zdurki berur jong‘a xabar jonondin. / Insonni so‘z ayladi judo hayvondin, / Bilkim, guhare sharifroq yo‘q ondin.",
          "Alisher Navoiy «Hayrat ul-abror» dostonida so‘z qudratini olam yaratilishining ma'naviy kaliti sifatida ta'riflaydi. Shoir fikricha, insonning qadri uning tili va dilidagi poklik, ezgu niyat va ilmga intilish bilan o‘lchanadi.",
          "Doston maqolotlardan tashkil topib, har bir maqolotda jamiyatning ma'naviy tayanchlari — imon, adolat, hayo, vafo va saxovat haqida hikmatli fikrlar va ibratli hikoyatlar keltiriladi.",
        ],
      },
      {
        title: "Adolat va sultonlik odobi haqida",
        text: [
          "Shoh kerakkim, xalq g‘amidin ogoh bo‘lsa, adl ila mulk binosini mustahkam tutsa. Zolimning zulmi o‘z saltanati poydevorini yemirur, odil hukmdorning adolati esa yurtga obodlik va baraka keltirur.",
          "Navoiy Nushiravon va Iskandar timsollari orqali mamlakat obodligi xazina boyligida emas, balki raiyatning xotirjamligi va haqiqatning ustuvorligida ekanini uqtiradi.",
        ],
      },
      {
        title: "Saxovat va himmat fazilati",
        text: [
          "Hotam Toyiy rivoyatida shoir chinakam saxovatning o‘lchovini ko‘rsatadi: kishi qo‘lidagi ortiqcha molni emas, o‘ziga zarur bo‘lgan narsani ham muhtoj bilan baham ko‘ra olishi yuksak himmat belgisidir.",
          "Baxillik ruhni qashshoqlashtirsa, saxovat insonni ma'naviy jihatdan yuksaltiradi va el orasida boqiy nom qoldiradi.",
        ],
      },
    ],
  },
  {
    id: "shum-bola",
    title: "Shum bola",
    authorId: "gafur-gulom",
    genre: "Bolalar adabiyoti",
    categories: ["Bolalar adabiyoti", "Sarguzasht", "O‘zbek klassikasi", "Badiiy adabiyot"],
    year: 1936,
    language: "O‘zbek tili",
    pages: 176,
    description:
      "XX asr boshlaridagi eski Toshkent hayoti sho‘x, topqir va xayolparast Qoravoy ismli bolaning ko‘zlari bilan hajviy va samimiy ohangda tasvirlangan mashhur qissa.",
    keywords: ["qoravoy", "shum bola", "toshkent", "sarguzasht", "qissa"],
    coverImage: "/src/assets/images/cover_shum_bola_1796220085267.jpg",
    coverStyle: { bg: "#7d4a2d", accent: "#f0c98d", motif: "botanical" },
    accessType: "preview",
    shelves: ["readers-choice", "most-read", "week-books"],
    popularityScore: 94,
    demoRating: 4.8,
    legitimateOptions: [
      "G‘afur G‘ulom nomidagi nashriyot-matbaa ijodiy uyi rasmiy nashrlari",
      "Maktab va tuman axborot-resurs markazlari",
      "O‘zbekiston Milliy kutubxonasi elektron va bosma katalogi",
    ],
  },
  {
    id: "mehrobdan-chayon",
    title: "Mehrobdan chayon",
    authorId: "abdulla-qodiriy",
    genre: "O‘zbek klassikasi",
    categories: ["O‘zbek klassikasi", "Romanlar", "Tarixiy kitoblar", "Badiiy adabiyot"],
    year: 1929,
    language: "O‘zbek tili",
    pages: 320,
    description:
      "Qo‘qon xonligi davrida adolatparvar mirzo Anvar va aqlli, ma'rifatli Ra'noning muhabbati, saroy intrigalari va zolim amaldorlarga qarshi jasorati haqidagi roman.",
    keywords: ["anvar", "rano", "qoqon", "roman", "qodiriy"],
    coverStyle: { bg: "#5a2b2c", accent: "#e3c08d", motif: "girih" },
    accessType: "open",
    shelves: ["most-read"],
    popularityScore: 91,
    demoRating: 4.9,
    chapters: [
      {
        title: "1-bob. Solih maxdum maktabi",
        text: [
          "Qo‘qon xonligining keyingi davrlarida shaharning chetroq mahallalaridan birida Solih maxdum degan kishi maktabdorlik qilar edi. Maxdumning xonadoni tashqaridan qaraganda tinch va kamtarona ko‘rinsa-da, unda o‘ziga xos tartib va intizom hukm surardi.",
          "Uning qizi Ra'no zakovati, she'riyatga muhabbati va husni xulqi bilan atrofdagilardan ajralib turardi. Anvar esa yetim bo‘lsa-da, Solih maxdum qo‘lida saboq olib, tez orada xattotlik va adabiyotda tengsiz iste'dodini namoyon etdi.",
        ],
      },
      {
        title: "2-bob. Anvar va Ra'noning mushoirasi",
        text: [
          "Bahor oqshomlarining birida hovlidagi gulzor bo‘yida Anvar va Ra'no she'riy baytlar aytishib, so‘z o‘yinida kuch sinashdilar. Bu beg‘ubor musobaqa ikki yosh qalbidagi o‘zaro hurmat va mehrni yanada mustahkamladi.",
          "Anvar xon saroyida bosh mirzo lavozimiga ko‘tarilgach, uning halolligi va mustaqil fikri ayrim hasadgo‘y amaldorlarning g‘ashiga tega boshladi.",
        ],
      },
    ],
  },
  {
    id: "kecha-va-kunduz",
    title: "Kecha va kunduz",
    authorId: "cholpon",
    genre: "O‘zbek klassikasi",
    categories: ["O‘zbek klassikasi", "Romanlar", "Badiiy adabiyot"],
    year: 1936,
    language: "O‘zbek tili",
    pages: 312,
    description:
      "Jadid adabiyotining shoh asarlaridan biri. Asarda Razzoq so‘fi xonadoni va Zebi taqdiri orqali o‘lkadagi ijtimoiy qoloqlik, ma'rifatga tashnalik va uyg‘onish ruhi tasvirlanadi.",
    keywords: ["zebi", "miryoqub", "cholpon", "jadid", "roman"],
    coverStyle: { bg: "#273732", accent: "#d9bc8c", motif: "arch" },
    accessType: "open",
    shelves: ["readers-choice", "most-read"],
    popularityScore: 92,
    demoRating: 4.8,
    chapters: [
      {
        title: "1-bob. Bahor va Zebi",
        text: [
          "Har yil bir keladigan bahor sevinchi yana qishloqni qo‘yniga oldi. Qishning sovuq va og‘ir tunlaridan chiqqan hovlilarda ariq suvlari shildirab, daraxt shoxlarida kurtaklar bo‘rta boshladi.",
          "Razzoq so‘fining qizi Zebi dugonalari bilan arava qo‘shib qishloqdan tashqariga sayrga chiqishni orzu qilar, uning tiniq ovozi qo‘shni hovlilargacha eshitilib turardi. Biroq uyda ota hukmi va qat'iy cheklovlar uning har bir qadamini band etib turardi.",
        ],
      },
      {
        title: "2-bob. Miryoqubning mulohazalari",
        text: [
          "Akbarali mingboshining ishonchli kishisi Miryoqub safarlari davomida yangi dunyo qarashlari, gazeta va ma'rifatparvarlar bilan uchrashib, o‘z hayotiga boshqa ko‘z bilan qaray boshlaydi.",
          "Cho‘lpon asar davomida «kecha» — jaholat va zulmatni, «kunduz» esa ma'rifat va erkinlik sari intilishni ramziy ma'noda qarama-qarshi qo‘yadi.",
        ],
      },
    ],
  },
  {
    id: "qutlug-qon",
    title: "Qutlug‘ qon",
    authorId: "oybek",
    genre: "Romanlar",
    categories: ["Romanlar", "O‘zbek klassikasi", "Tarixiy kitoblar", "Badiiy adabiyot"],
    year: 1940,
    language: "O‘zbek tili",
    pages: 416,
    description:
      "Oybekning mashhur ijtimoiy-tarixiy romani. Unda Yo‘lchi va Gulnor taqdiri misolida XX asr boshidagi Toshkent muhiti, adolatsizlik va xalqning uyg‘onishi yuksak badiiylik bilan yoritilgan.",
    keywords: ["yolchi", "gulnor", "oybek", "toshkent", "roman"],
    coverStyle: { bg: "#4e2621", accent: "#dcb57c", motif: "quill" },
    accessType: "preview",
    shelves: ["most-read"],
    popularityScore: 89,
    demoRating: 4.8,
    legitimateOptions: [
      "O‘zbekiston Milliy kutubxonasi bosma va elektron katalogi",
      "Oybek uy-muzeyi va adabiy nashriyotlar to‘plamlari",
    ],
  },
  {
    id: "ogri",
    title: "O‘g‘ri (Hikoyalar to‘plami)",
    authorId: "abdulla-qahhor",
    genre: "Badiiy adabiyot",
    categories: ["Badiiy adabiyot", "O‘zbek klassikasi"],
    year: 1936,
    language: "O‘zbek tili",
    pages: 192,
    description:
      "Abdulla Qahhorning o‘zbek hikoyachiligida namuna sanalgan «O‘g‘ri», «Bemor», «Anor» va «Dahshat» kabi sara hikoyalaridan iborat majmua.",
    keywords: ["qahhor", "hikoya", "qobil bobo", "anor", "bemor"],
    coverStyle: { bg: "#3b352f", accent: "#cfa876", motif: "quill" },
    accessType: "open",
    shelves: ["week-books"],
    popularityScore: 88,
    demoRating: 4.8,
    chapters: [
      {
        title: "O‘g‘ri",
        text: [
          "Kampirning «ho‘kizingni o‘g‘ri oldi» degan gapi Qobil boboning boshiga osmon qulaganday ta'sir qildi. U yalangoyoq, yalangbosh og‘ilxonaga yugurdi.",
          "Haqiqatan ham, qora qashqa ho‘kizning joyi bo‘sh, oxur oldida esa faqat uzilgan arqon uchi osilib turardi. Qobil bobo uchun bu ho‘kiz — tirikchilik, ro‘zg‘or va bir yillik mehnat umidi edi.",
          "Boboning ellikboshi, amin va pristav eshiklarida sarson bo‘lishi, har bir idorada adolat o‘rniga ta'magirlikka duch kelishi yozuvchi tomonidan nihoyatda siqiq va ta'sirli satrlarda tasvirlanadi.",
        ],
      },
      {
        title: "Anor",
        text: [
          "Turobjonning xotini boshqorong‘i bo‘lib, qish chillasida anor tusadi. Oddiy bir istak ortida kambag‘al oilaning dardi, g‘ururi va noilojlik iztirobi yotadi.",
          "Abdulla Qahhor atigi bir necha sahifada butun bir ijtimoiy manzarani va inson qalbining nozik tebranishlarini ko‘rsatib beradi.",
        ],
      },
    ],
  },
  {
    id: "ufq",
    title: "Ufq (Trilogiya)",
    authorId: "said-ahmad",
    genre: "Romanlar",
    categories: ["Romanlar", "Badiiy adabiyot", "Tarixiy kitoblar"],
    year: 1964,
    language: "O‘zbek tili",
    pages: 640,
    description:
      "«Qirq besh kun», «Hijron kunlarida» va «Ufq bo‘sag‘asida» kitoblaridan iborat epik trilogiya. Ikkinchi jahon urushi va undan keyingi davr o‘zbek xalqi matonati haqida.",
    keywords: ["said ahmad", "ikromjon", "tursunboy", "trilogiya", "ufq"],
    coverStyle: { bg: "#3d3328", accent: "#d8b47b", motif: "arch" },
    accessType: "preview",
    shelves: ["most-read"],
    popularityScore: 87,
    demoRating: 4.8,
    legitimateOptions: [
      "«Yangi asr avlodi» va «Sharq» nashriyotlarining rasmiy bosma nashrlari",
      "Respublika va viloyat kutubxonalari fondi",
    ],
  },
  {
    id: "dunyoning-ishlari",
    title: "Dunyoning ishlari",
    authorId: "utkir-hoshimov",
    genre: "Badiiy adabiyot",
    categories: ["Badiiy adabiyot", "O‘zbek klassikasi"],
    year: 1982,
    language: "O‘zbek tili",
    pages: 256,
    description:
      "Ona mehri va xotirasiga bag‘ishlangan lirik qissa. Bir-biriga bog‘langan ta'sirchan hikoyalar orqali o‘zbek onasining fidoyiligi va hayot falsafasi aks ettirilgan.",
    keywords: ["ona", "otkir hoshimov", "xotira", "qissa", "mehr"],
    coverStyle: { bg: "#5c4338", accent: "#ebd0aa", motif: "botanical" },
    accessType: "preview",
    shelves: ["readers-choice", "most-read", "week-books"],
    popularityScore: 97,
    demoRating: 4.9,
    legitimateOptions: [
      "«Sharq» va «O‘zbekiston» nashriyotlarining rasmiy kitob do‘konlari",
      "O‘zbekiston Milliy kutubxonasi o‘quv zallari",
    ],
  },
  {
    id: "ikki-eshik-orasi",
    title: "Ikki eshik orasi",
    authorId: "utkir-hoshimov",
    genre: "Romanlar",
    categories: ["Romanlar", "Badiiy adabiyot", "Tarixiy kitoblar"],
    year: 1986,
    language: "O‘zbek tili",
    pages: 528,
    description:
      "Inson umrining tug‘ilish va o‘lim — ikki eshik orasidagi ma'nosi, urush yillari va tinchlik davridagi vijdon sinovlari haqida ko‘p qirrali roman.",
    keywords: ["rohatoy", "kimsan", "muzaffar", "roman", "vijdon"],
    coverStyle: { bg: "#2e2926", accent: "#cfa874", motif: "arch" },
    accessType: "preview",
    shelves: ["readers-choice", "most-read"],
    popularityScore: 95,
    demoRating: 4.9,
    legitimateOptions: [
      "Rasmiy nashriyot do‘konlari (Yangi asr avlodi, Asaxiy Books)",
      "Mahalliy axborot-kutubxona markazlari",
    ],
  },
  {
    id: "otamdan-qolgan-dalalar",
    title: "Otamdan qolgan dalalar",
    authorId: "togay-murod",
    genre: "Romanlar",
    categories: ["Romanlar", "Badiiy adabiyot", "Tarixiy kitoblar"],
    year: 1993,
    language: "O‘zbek tili",
    pages: 272,
    description:
      "Dehqonqul va uning ajdodlari taqdiri orqali o‘zbek dehqonining yerga, mehnatga sadoqati va tarixiy sinovlar davridagi qismati ohangdor milliy tilda tasvirlangan roman.",
    keywords: ["dehqonqul", "togay murod", "surxon", "roman"],
    coverStyle: { bg: "#5a4229", accent: "#e5c690", motif: "botanical" },
    accessType: "preview",
    shelves: ["readers-choice"],
    popularityScore: 89,
    demoRating: 4.8,
    legitimateOptions: [
      "«Sharq» nashriyoti rasmiy nashrlari",
      "O‘zbekiston Milliy kutubxonasi fondi",
    ],
  },
  {
    id: "avlodlar-dovoni",
    title: "Avlodlar dovoni",
    authorId: "pirimqul-qodirov",
    genre: "Tarixiy kitoblar",
    categories: ["Tarixiy kitoblar", "Romanlar"],
    year: 1988,
    language: "O‘zbek tili",
    pages: 496,
    description:
      "«Yulduzli tunlar» romanining mantiqiy davomi. Boburning vorislari — Humoyun va Akbarshoh davridagi davlatchilik, bunyodkorlik va avlodlararo vorisiylik haqida.",
    keywords: ["humoyun", "akbar", "boburiylar", "tarixiy roman"],
    coverStyle: { bg: "#29354a", accent: "#dfba7c", motif: "star" },
    accessType: "preview",
    shelves: ["new-books"],
    popularityScore: 86,
    demoRating: 4.8,
    legitimateOptions: [
      "O‘zbekiston Milliy kutubxonasi va hududiy kutubxonalar",
      "Yangi asr avlodi nashriyoti",
    ],
  },
  {
    id: "ulugbek-xazinasi",
    title: "Ulug‘bek xazinasi",
    authorId: "odil-yoqubov",
    genre: "Tarixiy kitoblar",
    categories: ["Tarixiy kitoblar", "Romanlar", "Biografiya"],
    year: 1973,
    language: "O‘zbek tili",
    pages: 368,
    description:
      "Buyuk olim va hukmdor Mirzo Ulug‘bek hayotining so‘nggi yillari, Samarqand rasadxonasi va uning noyob kutubxonasi hamda ilmiy merosini asrab qolish yo‘lidagi fidokorlik haqida roman.",
    keywords: ["ulugbek", "ali qushchi", "samarqand", "rasadxona", "kutubxona"],
    coverStyle: { bg: "#1d383b", accent: "#dec089", motif: "star" },
    accessType: "preview",
    shelves: ["most-read"],
    popularityScore: 91,
    demoRating: 4.9,
    legitimateOptions: [
      "G‘afur G‘ulom nomidagi nashriyot bosma nashrlari",
      "O‘zbekiston Milliy kutubxonasi fondi",
    ],
  },
  {
    id: "ruhlar-isyoni",
    title: "Ruhlar isyoni",
    authorId: "erkin-vohidov",
    genre: "She'riyat",
    categories: ["She'riyat", "Falsafa"],
    year: 1979,
    language: "O‘zbek tili",
    pages: 160,
    description:
      "Erkin Vohidovning bengal shoiri Nazrul Islom taqdiri misolida haqiqat, erk va shoirning jamiyat oldidagi burchi haqida yaratgan falsafiy-dramatik dostoni.",
    keywords: ["doston", "erkin vohidov", "sheriyat", "falsafa"],
    coverStyle: { bg: "#3a2e3f", accent: "#e0be8a", motif: "quill" },
    accessType: "preview",
    shelves: ["week-books"],
    popularityScore: 85,
    demoRating: 4.8,
    legitimateOptions: [
      "Erkin Vohidov saylanma asarlari (Sharq nashriyoti)",
      "O‘zbekiston Milliy kutubxonasi",
    ],
  },
  {
    id: "jannatga-yol",
    title: "Jannatga yo‘l",
    authorId: "abdulla-oripov",
    genre: "She'riyat",
    categories: ["She'riyat", "Falsafa"],
    year: 1978,
    language: "O‘zbek tili",
    pages: 144,
    description:
      "Abdulla Oripovning insonning hayotdagi ma'naviy mas'uliyati, yaxshilik va yomonlik mezoni haqida yozilgan mashhur dramatik dostoni va falsafiy she'rlari.",
    keywords: ["abdulla oripov", "doston", "falsafiy sheriyat"],
    coverStyle: { bg: "#29332c", accent: "#d7bb83", motif: "quill" },
    accessType: "preview",
    shelves: [],
    popularityScore: 84,
    demoRating: 4.8,
    legitimateOptions: [
      "Abdulla Oripov to‘la asarlar to‘plami",
      "Hududiy axborot-kutubxona markazlari",
    ],
  },
  {
    id: "muhammad-yusuf-saylanma",
    title: "Saylanma (She'rlar)",
    authorId: "muhammad-yusuf",
    genre: "She'riyat",
    categories: ["She'riyat", "Badiiy adabiyot"],
    year: 2001,
    language: "O‘zbek tili",
    pages: 224,
    description:
      "Muhammad Yusufning Vatan, ona, muhabbat va oddiy insoniy tuyg‘ularni samimiy ohangda tarannum etuvchi eng mashhur she'rlari jamlanmasi.",
    keywords: ["muhammad yusuf", "vatanim", "sherlar", "saylanma"],
    coverStyle: { bg: "#4e3c2e", accent: "#edd09f", motif: "botanical" },
    accessType: "preview",
    shelves: ["readers-choice"],
    popularityScore: 90,
    demoRating: 4.9,
    legitimateOptions: [
      "O‘zbekiston Yozuvchilar uyushmasi va Sharq nashriyoti nashrlari",
      "Mahalliy kitob do‘konlari",
    ],
  },
  {
    id: "boburnoma",
    title: "Boburnoma",
    authorId: "zahiriddin-bobur",
    genre: "Biografiya",
    categories: ["Biografiya", "Tarixiy kitoblar", "O‘zbek klassikasi"],
    year: 1530,
    language: "Chig‘atoy / O‘zbek tili",
    pages: 480,
    description:
      "Zahiriddin Muhammad Boburning Farg‘ona, Samarqand, Qobul va Hindistondagi voqealar, geografiya, tabiat va tarixiy shaxslar haqidagi bebaho memuar asari.",
    keywords: ["boburnoma", "memuar", "fargona", "andijon", "samarqand"],
    coverStyle: { bg: "#5b3727", accent: "#e4c287", motif: "arch" },
    accessType: "open",
    shelves: ["most-read", "week-books"],
    popularityScore: 93,
    demoRating: 4.9,
    chapters: [
      {
        title: "Farg‘ona viloyati tasviri",
        text: [
          "Tangri taoloning inoyati bila va hazrati on Sarvari koinotning shafoati bila va chahoryori bosafolarning himmati bila seshanba kuni ramazon oyining beshida tarix to‘qquz yuz to‘qquzda Farg‘ona viloyatida o‘n ikki yoshda podshoh bo‘ldum.",
          "Farg‘ona viloyati beshinchi iqlimdindur. Ma'muraning kanorasida voqe' bo‘lubtur. Sharqi Koshg‘ar, g‘arbi Samarqand, janubi Badaxshonning sarhadi tog‘lar, shimolida agarche burun shaharlar bor ekandur, misli Olmaliq va Olmatu va Yangikim, kutubda O‘tror bitirlar, mog‘ul va o‘zbek jihatidin bu tarixda buzuluptur, aslo ma'mura qolmaydur.",
          "Andijonning oshlig‘i vofir, mevasi farovon, qovun va uzumi yaxshi bo‘lur. Qovun mahalida poliz boshida qovun sotmoq rasm emas. Andijonning noshpotisidin yaxshiroq noshpoti bo‘lmas.",
        ],
      },
      {
        title: "Samarqand shahri va Ulug‘bek rasadxonasi",
        text: [
          "Rub'i maskunda Samarqandcha latif shahar kamroqdur. Beshinchi iqlimdindur... Shahri Samarqandning tarixi va obidalarining go‘zalligi kishini hayratga soladi.",
          "Ulug‘bek mirzo imoratlaridin Samarqand qal'asining ichida madrasa va xonaqohdur... Yana bir oliy imorati Pushtai Ko‘hak domanasida rasaddurkim, zij bitmakning olati andadur.",
        ],
      },
    ],
  },
  {
    id: "boy-ila-xizmatchi",
    title: "Boy ila xizmatchi",
    authorId: "hamza",
    genre: "O‘zbek klassikasi",
    categories: ["O‘zbek klassikasi", "Badiiy adabiyot"],
    year: 1918,
    language: "O‘zbek tili",
    pages: 112,
    description:
      "O‘zbek milliy dramaturgiyasining poydevor asarlaridan biri. G‘ofir va Jamila fojiasi orqali ijtimoiy tengsizlik va adolat uchun kurash aks ettirilgan.",
    keywords: ["hamza", "gofir", "jamila", "drama"],
    coverStyle: { bg: "#3f2e2b", accent: "#d7b483", motif: "quill" },
    accessType: "open",
    shelves: [],
    popularityScore: 80,
    demoRating: 4.6,
    chapters: [
      {
        title: "1-parda: Solihboy hovlisida",
        text: [
          "Solihboyning hashamatli hovlisida mehnatkash xizmatchi G‘ofir halol mehnati bilan kun kechiradi. Uning yosh turmush o‘rtog‘i Jamila sadoqati va pok qalbi bilan ajralib turadi.",
          "Biroq boyning niyati va soxta tuhmatlari ikki begunoh inson hayotini og‘ir sinovlarga soladi. Asar sahnada o‘zbek dramaturgiyasining ilk kuchli ijtimoiy konfliktlaridan birini namoyish etgan.",
        ],
      },
    ],
  },
  {
    id: "sariq-devni-minib",
    title: "Sariq devni minib",
    authorId: "xudoyberdi-toxtaboyev",
    genre: "Bolalar adabiyoti",
    categories: ["Bolalar adabiyoti", "Sarguzasht", "Fantastika"],
    year: 1968,
    language: "O‘zbek tili",
    pages: 240,
    description:
      "Hoshimjon Ro‘ziyev va sehrli qalpoqcha haqidagi mashhur sarguzasht roman. Bilimsizlik va dangasalik oqibatlari hamda ilm-hunar qadri qiziqarli voqealar orqali ko‘rsatiladi.",
    keywords: ["hoshimjon", "sehrli qalpoqcha", "bolalar", "sarguzasht"],
    coverStyle: { bg: "#765423", accent: "#f5d79b", motif: "star" },
    accessType: "preview",
    shelves: ["readers-choice", "most-read"],
    popularityScore: 95,
    demoRating: 4.9,
    legitimateOptions: [
      "«Yangi asr avlodi» nashriyoti rasmiy nashrlari",
      "Bolalar kutubxonalari va maktab axborot-resurs markazlari",
    ],
  },
  {
    id: "alvido-bolalik",
    title: "Alvido, bolalik",
    authorId: "tohir-malik",
    genre: "Detektiv",
    categories: ["Detektiv", "Badiiy adabiyot", "Psixologiya"],
    year: 1989,
    language: "O‘zbek tili",
    pages: 256,
    description:
      "O‘smirlar tarbiyasi, do‘stlik, noto‘g‘ri yo‘lning oqibatlari va ma'naviy mas'uliyat haqida o‘tkir syujetli qissa.",
    keywords: ["tohir malik", "tarbiya", "qissa", "osmirlar"],
    coverStyle: { bg: "#2e323c", accent: "#d4b487", motif: "quill" },
    accessType: "preview",
    shelves: ["most-read"],
    popularityScore: 89,
    demoRating: 4.8,
    legitimateOptions: [
      "«Hilol-Nashr» va «Sharq» nashriyoti rasmiy kitoblari",
      "Respublika kutubxonalari",
    ],
  },
  {
    id: "shaytanat",
    title: "Shaytanat (1-kitob)",
    authorId: "tohir-malik",
    genre: "Detektiv",
    categories: ["Detektiv", "Romanlar"],
    year: 1994,
    language: "O‘zbek tili",
    pages: 384,
    description:
      "Asadbek va Elchin taqdiri orqali jinoyat olamining fojialari, inson vijdoni va haqiqat izlash mavzusini yorituvchi mashhur o‘zbek detektiv romani.",
    keywords: ["asadbek", "elchin", "detektiv", "tohir malik"],
    coverStyle: { bg: "#222429", accent: "#c99f6b", motif: "girih" },
    accessType: "preview",
    shelves: ["most-read", "week-books"],
    popularityScore: 94,
    demoRating: 4.8,
    legitimateOptions: [
      "«Sharq» nashriyoti to‘liq besh jildlik rasmiy nashri",
      "O‘zbekiston Milliy kutubxonasi fondi",
    ],
  },
  {
    id: "muvozanat",
    title: "Muvozanat",
    authorId: "ulugbek-hamdam",
    genre: "Romanlar",
    categories: ["Romanlar", "Badiiy adabiyot", "Psixologiya"],
    year: 2003,
    language: "O‘zbek tili",
    pages: 288,
    description:
      "O‘tish davrida inson ruhiyatidagi ziddiyatlar, Yusufning ma'naviy izlanishlari va hayotiy muvozanatni topish yo‘lidagi kechinmalari haqida zamonaviy roman.",
    keywords: ["ulugbek hamdam", "yusuf", "zamonaviy roman"],
    coverStyle: { bg: "#35403c", accent: "#dcc091", motif: "arch" },
    accessType: "preview",
    shelves: ["new-books"],
    popularityScore: 84,
    demoRating: 4.7,
    legitimateOptions: [
      "«Yangi asr avlodi» va «Akademnashr» kitob do‘konlari",
      "O‘zbekiston Milliy kutubxonasi",
    ],
  },
  {
    id: "boqiy-darbadar",
    title: "Boqiy darbadar",
    authorId: "isajon-sulton",
    genre: "Fantastika",
    categories: ["Fantastika", "Romanlar", "Falsafa"],
    year: 2011,
    language: "O‘zbek tili",
    pages: 272,
    description:
      "Ilm-fan, tasavvuf va zamonaviy insoniyat taqdirini badiiy-falsafiy va ramziy fantastika uslubida bog‘lovchi zamonaviy o‘zbek romani.",
    keywords: ["isajon sulton", "falsafa", "fantastika", "roman"],
    coverStyle: { bg: "#22303c", accent: "#d7b680", motif: "star" },
    accessType: "preview",
    shelves: ["new-books"],
    popularityScore: 85,
    demoRating: 4.7,
    legitimateOptions: [
      "«O‘zbekiston» va «Akademnashr» rasmiy nashrlari",
      "O‘zbekiston Milliy kutubxonasi",
    ],
  },
  {
    id: "on-sakkizga-kirmagan",
    title: "O‘n sakkizga kirmagan kim bor",
    authorId: "shukur-xolmirzayev",
    genre: "Badiiy adabiyot",
    categories: ["Badiiy adabiyot", "Sarguzasht"],
    year: 1965,
    language: "O‘zbek tili",
    pages: 208,
    description:
      "Shukur Xolmirzayevning yoshlik orzulari, tabiat go‘zalligi va halol insoniy munosabatlar haqida samimiy qissa va hikoyalar to‘plami.",
    keywords: ["shukur xolmirzayev", "boysun", "yoshlik", "qissa"],
    coverStyle: { bg: "#424a34", accent: "#e3ca9b", motif: "botanical" },
    accessType: "preview",
    shelves: [],
    popularityScore: 82,
    demoRating: 4.7,
    legitimateOptions: [
      "Shukur Xolmirzayev tanlangan asarlari nashrlari",
      "Hududiy kutubxonalar fondi",
    ],
  },
  {
    id: "turkiy-guliston",
    title: "Turkiy guliston yoxud axloq",
    authorId: "abdulla-avloniy",
    genre: "Ta'lim va rivojlanish",
    categories: ["Ta'lim va rivojlanish", "Psixologiya", "Falsafa", "O‘zbek klassikasi"],
    year: 1913,
    language: "O‘zbek tili",
    pages: 140,
    description:
      "Abdulla Avloniyning axloqiy tarbiya, ilm olish, sabr, matonat, vatanparvarlik va xulq-atvor madaniyatiga bag‘ishlangan klassik ma'rifiy asari.",
    keywords: ["tarbiya", "axloq", "avloniy", "talim", "jadid"],
    coverStyle: { bg: "#314338", accent: "#e2c38f", motif: "botanical" },
    accessType: "open",
    shelves: ["new-books"],
    popularityScore: 88,
    demoRating: 4.8,
    chapters: [
      {
        title: "Tarbiyaning ahamiyati",
        text: [
          "Tarbiya bizlar uchun yo hayot — yo mamot, yo najot — yo halokat, yo saodat — yo falokat masalasidir. Insonning jismoniy va ma'naviy kamoloti yoshlikdan berilgan to‘g‘ri tarbiyaga bog‘liqdir.",
          "Avloniy axloqni ikki qismga — yaxshi xulqlar (fatonat, diyonat, g‘ayrat, riyozat, qanoat, shijoat, ilm, sabr, hilm, intizom) hamda yomon xulqlarga ajratib, har bir fazilatning jamiyat hayotidagi o‘rnini sodda va ibratli tilda tushuntiradi.",
        ],
      },
      {
        title: "Ilm va sa'y-harakat",
        text: [
          "Ilm — insonlarning madori, hayoti, rahbari va najotidir. Ilmsiz kishi mevasiz daraxt kabidir. Har bir yosh o‘z kasbi va bilimini mukammal egallashga intilishi lozim.",
        ],
      },
    ],
  },
  {
    id: "qutadgu-bilig",
    title: "Qutadg‘u bilig (Tanlangan boblar)",
    authorId: "yusuf-xos-hojib",
    genre: "Falsafa",
    categories: ["Falsafa", "Diniy adabiyot", "Biznes va moliya", "O‘zbek klassikasi"],
    year: 1069,
    language: "Qadimgi turkiy / O‘zbek tili",
    pages: 460,
    description:
      "Saodatga eltuvchi bilim dostoni. Adolat (Kuntug‘di), davlat va moliya boshqaruvi (Oyto‘ldi), aql-zakovat (O‘gdulmish) hamda qanoat (O‘zg‘urmish) timsollari orqali jamiyatni boshqarish hikmatlari bayon etilgan.",
    keywords: ["yusuf xos hojib", "hikmat", "davlat", "adolat", "falsafa"],
    coverStyle: { bg: "#2b3748", accent: "#dfb874", motif: "girih" },
    accessType: "open",
    shelves: ["week-books"],
    popularityScore: 87,
    demoRating: 4.9,
    chapters: [
      {
        title: "Bilim va zakovat fazilati",
        text: [
          "Bilik birla inson ulug‘lik topar, / Uquv birla ko‘ngil yorug‘lik topar. Yusuf Xos Hojib bilimni qorong‘u tundagi mash'alaga qiyoslaydi.",
          "Asarda mamlakat xazinasi, halol savdo, o‘lchov-tarozi to‘g‘riligi hamda boshqaruvdagi adolat davlat barqarorligining asosiy sharti sifatida ko‘rsatiladi.",
        ],
      },
    ],
  },
  {
    id: "fozil-odamlar-shahri",
    title: "Fozil odamlar shahri",
    authorId: "forobiy",
    genre: "Falsafa",
    categories: ["Falsafa", "Ilmiy kitoblar", "Ta'lim va rivojlanish"],
    year: 948,
    language: "O‘zbek tili (tarjima)",
    pages: 224,
    description:
      "Abu Nasr Forobiyning adolatli jamiyat, inson baxti, aql-idrok va axloqiy fazilatlar haqidagi mashhur falsafiy risolasi.",
    keywords: ["forobiy", "jamiyat", "baxt", "aql", "falsafa"],
    coverStyle: { bg: "#2b2936", accent: "#d8b989", motif: "girih" },
    accessType: "open",
    shelves: [],
    popularityScore: 85,
    demoRating: 4.8,
    chapters: [
      {
        title: "Insonlar hamkorligi va fozil jamiyat",
        text: [
          "Har bir inson o‘z tabiati bilan shunday tuzilganki, u yashash va oliy darajadagi yetuklikka erishmoq uchun ko‘p narsalarga muhtoj bo‘ladi. Bu narsalarga u yolg‘iz o‘zi erisha olmaydi, balki insonlar jamoasining o‘zaro yordami orqali yetadi.",
          "Fozil shahar ahli bir-biriga yordam beruvchi, ilm va ezgulikka intiluvchi kishilardan iborat bo‘lib, bunday jamiyatning maqsadi chinakam baxt-saodatga erishishdir.",
        ],
      },
    ],
  },
  {
    id: "tib-qonunlari",
    title: "Tib qonunlari (Tanlangan kitob)",
    authorId: "ibn-sino",
    genre: "Ilmiy kitoblar",
    categories: ["Ilmiy kitoblar", "Ta'lim va rivojlanish"],
    year: 1025,
    language: "O‘zbek tili (tarjima)",
    pages: 512,
    description:
      "Abu Ali ibn Sinoning jahon tibbiyoti tarixidagi eng mashhur qomusiy asari. Sog‘lom turmush tarzi, ovqatlanish, harakat va davolash usullari ilmiy asosda bayon qilingan.",
    keywords: ["ibn sino", "tibbiyot", "soglik", "ilmiy"],
    coverStyle: { bg: "#243b38", accent: "#dec18f", motif: "botanical" },
    accessType: "open",
    shelves: [],
    popularityScore: 86,
    demoRating: 4.9,
    chapters: [
      {
        title: "Sog‘liqni saqlash qoidalari",
        text: [
          "Tib — inson badanining sog‘lig‘ini saqlash va kasallik yuz berganda uni qaytarish ilmidir. Ibn Sino kasallikni davolashdan ko‘ra uning oldini olish muhimroq ekanini ta'kidlaydi.",
          "Mo‘tadil harakat, toza havo, me'yoriy ovqatlanish, uyqu va ruhiy xotirjamlik inson salomatligining eng asosiy tayanchlaridir.",
        ],
      },
    ],
  },
  {
    id: "kichkina-shahzoda",
    title: "Kichkina shahzoda",
    authorId: "jahon-mualliflari",
    genre: "Jahon adabiyoti",
    categories: ["Jahon adabiyoti", "Bolalar adabiyoti", "Falsafa", "Badiiy adabiyot"],
    year: 1943,
    language: "O‘zbek tili (tarjima)",
    pages: 112,
    description:
      "Antuan de Sent-Ekzyuperining do‘stlik, mas'uliyat va qalb ko‘zi bilan ko‘rish haqidagi mashhur falsafiy ertak-qissasining o‘zbek tilidagi nashri.",
    keywords: ["ekzyuperi", "atirgul", "tulki", "sayyora", "jahon adabiyoti"],
    coverStyle: { bg: "#23364f", accent: "#edd08b", motif: "star" },
    accessType: "preview",
    shelves: ["readers-choice", "week-books"],
    popularityScore: 93,
    demoRating: 4.9,
    legitimateOptions: [
      "«Yangi asr avlodi» va «Asaxiy Books» o‘zbekcha nashrlari",
      "O‘zbekiston Milliy kutubxonasi jahon adabiyoti bo‘limi",
    ],
  },
  {
    id: "alkimyogar",
    title: "Alkimyogar",
    authorId: "jahon-mualliflari",
    genre: "Jahon adabiyoti",
    categories: ["Jahon adabiyoti", "Romanlar", "Psixologiya"],
    year: 1988,
    language: "O‘zbek tili (tarjima)",
    pages: 192,
    description:
      "Paulo Koeloning o‘z taqdiri va orzulari izidan yo‘lga chiqqan cho‘pon yigit Santyago haqidagi mashhur romani o‘zbek tilida.",
    keywords: ["paulo koelo", "santyago", "orzu", "jahon adabiyoti"],
    coverStyle: { bg: "#6c4828", accent: "#f0cf8f", motif: "star" },
    accessType: "preview",
    shelves: ["most-read"],
    popularityScore: 90,
    demoRating: 4.7,
    legitimateOptions: [
      "Rasmiy o‘zbekcha tarjima nashrlari (Yangi asr avlodi, Kitobxon)",
      "Mahalliy kutubxona va kitob do‘konlari",
    ],
  },
  {
    id: "sherlok-xolms",
    title: "Sherlok Xolms sarguzashtlari",
    authorId: "jahon-mualliflari",
    genre: "Detektiv",
    categories: ["Detektiv", "Jahon adabiyoti", "Sarguzasht"],
    year: 1892,
    language: "O‘zbek tili (tarjima)",
    pages: 336,
    description:
      "Artur Konan Doylning mashhur izquvar Sherlok Xolms va doktor Uotsonning mantiq va kuzatuvchanlikka asoslangan sarguzasht hikoyalari.",
    keywords: ["sherlok xolms", "detektiv", "uotson", "konan doyl"],
    coverStyle: { bg: "#2b2f33", accent: "#d4b37f", motif: "quill" },
    accessType: "open",
    shelves: ["most-read"],
    popularityScore: 91,
    demoRating: 4.8,
    chapters: [
      {
        title: "Kuzatuvchanlik san'ati (Tanishuv parchasi)",
        text: [
          "Sherlok Xolms uchun oddiy buyumlar — kiyimdagi chang, qo‘l barmoqlaridagi siyoh izi yoki poyabzal charmidagi chiziqlar ham butun bir voqeani so‘zlab beruvchi dalil edi.",
          "«Siz ko‘rasiz, Uotson, ammo kuzatmaysiz. Ko‘rish bilan kuzatish o‘rtasida katta farq bor», — derdi u har gal mantiqiy xulosalarini tushuntirar ekan.",
        ],
      },
    ],
  },
  {
    id: "tom-soyer",
    title: "Tom Soyerning sarguzashtlari",
    authorId: "jahon-mualliflari",
    genre: "Bolalar adabiyoti",
    categories: ["Bolalar adabiyoti", "Sarguzasht", "Jahon adabiyoti"],
    year: 1876,
    language: "O‘zbek tili (tarjima)",
    pages: 272,
    description:
      "Mark Tvenning Missisipi bo‘yidagi kichik shaharchada yashovchi sho‘x va jasur bola Tom Soyerning sarguzashtlari haqida klassik asar.",
    keywords: ["mark tven", "tom soyer", "geklberri", "sarguzasht"],
    coverStyle: { bg: "#375046", accent: "#e9cb91", motif: "botanical" },
    accessType: "preview",
    shelves: [],
    popularityScore: 86,
    demoRating: 4.8,
    legitimateOptions: [
      "«G‘afur G‘ulom» va «Cho‘lpon» nashriyotlarining bolalar adabiyoti seriyasi",
      "Respublika bolalar kutubxonasi",
    ],
  },
  {
    id: "xorlanganlar",
    title: "Xo‘rlanganlar",
    authorId: "jahon-mualliflari",
    genre: "Jahon adabiyoti",
    categories: ["Jahon adabiyoti", "Romanlar", "Tarixiy kitoblar"],
    year: 1862,
    language: "O‘zbek tili (tarjima)",
    pages: 820,
    description:
      "Viktor Gyugoning rahm-shafqat, adolat va insoniy qayta tug‘ilish haqidagi buyuk epik romani — Jan Valjan va Kozetta qismati o‘zbek tilida.",
    keywords: ["viktor gyugo", "jan valjan", "kozetta", "jahon adabiyoti"],
    coverStyle: { bg: "#3f2428", accent: "#dec08a", motif: "arch" },
    accessType: "preview",
    shelves: [],
    popularityScore: 89,
    demoRating: 4.9,
    legitimateOptions: [
      "O‘zbekiston Milliy kutubxonasi jahon adabiyoti fondi",
      "Rasmiy o‘zbekcha nashrlar",
    ],
  },
  {
    id: "andisha-va-gurur",
    title: "Andisha va g‘urur",
    authorId: "jahon-mualliflari",
    genre: "Jahon adabiyoti",
    categories: ["Jahon adabiyoti", "Romanlar"],
    year: 1813,
    language: "O‘zbek tili (tarjima)",
    pages: 384,
    description:
      "Jeyn Ostinning Elizabet Bennet va janob Darsi o‘rtasidagi murakkab munosabatlar, odob-axloq va chinakam his-tuyg‘ular haqidagi mashhur romani.",
    keywords: ["jeyn ostin", "elizabet", "darsi", "jahon adabiyoti"],
    coverStyle: { bg: "#574046", accent: "#edd3ad", motif: "botanical" },
    accessType: "preview",
    shelves: ["new-books"],
    popularityScore: 87,
    demoRating: 4.8,
    legitimateOptions: [
      "«Asaxiy Books» va «Yangi asr avlodi» o‘zbekcha nashrlari",
      "Mahalliy kitob do‘konlari",
    ],
  },
  {
    id: "sakson-kunda-dunyo",
    title: "Sakson kunda dunyo bo‘ylab",
    authorId: "jahon-mualliflari",
    genre: "Sarguzasht",
    categories: ["Sarguzasht", "Jahon adabiyoti", "Fantastika"],
    year: 1872,
    language: "O‘zbek tili (tarjima)",
    pages: 256,
    description:
      "Jyul Vernning Fileas Fogg va Paspartuning aql bovar qilmas garov tufayli butun yer sharini 80 kun ichida aylanib chiqish sayohati haqida.",
    keywords: ["jyul vern", "fileas fogg", "sayohat", "sarguzasht"],
    coverStyle: { bg: "#29424b", accent: "#e4c48b", motif: "star" },
    accessType: "preview",
    shelves: [],
    popularityScore: 85,
    demoRating: 4.8,
    legitimateOptions: [
      "O‘zbek tilidagi sarguzasht adabiyot seriyasi nashrlari",
      "Kutubxona fondlari",
    ],
  },
  {
    id: "garri-potter",
    title: "Garri Potter va hikmatlar toshi",
    authorId: "jahon-mualliflari",
    genre: "Fantastika",
    categories: ["Fantastika", "Jahon adabiyoti", "Bolalar adabiyoti", "Sarguzasht"],
    year: 1997,
    language: "O‘zbek tili (tarjima)",
    pages: 336,
    description:
      "Joan Roulingning Xogvarts sehrgarlik maktabi, do‘stlik va jasorat haqidagi mashhur asarining o‘zbek tiliga tarjima qilingan birinchi kitobi.",
    keywords: ["garri potter", "xogvarts", "fantastika", "sehr"],
    coverStyle: { bg: "#3b232a", accent: "#e2bf79", motif: "star" },
    accessType: "preview",
    shelves: ["readers-choice", "new-books"],
    popularityScore: 92,
    demoRating: 4.9,
    legitimateOptions: [
      "O‘zbekistondagi rasmiy litsenziyalangan kitob do‘konlari va kutubxonalar",
    ],
  },
  {
    id: "boy-ota-kambagal-ota",
    title: "Boy ota, kambag‘al ota",
    authorId: "jahon-mualliflari",
    genre: "Biznes va moliya",
    categories: ["Biznes va moliya", "Ta'lim va rivojlanish", "Psixologiya"],
    year: 1997,
    language: "O‘zbek tili (tarjima)",
    pages: 240,
    description:
      "Robert Kiyosakining moliyaviy savodxonlik, aktiv va passivlar tushunchasi hamda shaxsiy mablag‘larni oqilona boshqarish asoslari haqidagi mashhur kitobining o‘zbekcha nashri.",
    keywords: ["moliya", "biznes", "kiyosaki", "aktiv", "savodxonlik"],
    coverStyle: { bg: "#30283d", accent: "#e0be84", motif: "girih" },
    accessType: "preview",
    shelves: ["new-books"],
    popularityScore: 86,
    demoRating: 4.6,
    legitimateOptions: [
      "O‘zbekistondagi rasmiy biznes adabiyoti do‘konlari",
      "Axborot-kutubxona markazlari",
    ],
  },
];

/* ==========================================================================
   State & Persistence Helpers
   ========================================================================== */
const state = {
  view: "home", // 'home' | 'book' | 'author' | 'library'
  activeCategory: "Barchasi",
  activeSort: "popular",
  activeAccess: "all",
  searchQuery: "",
  activeShelf: "for-you",
  showAllAuthors: false,
  selectedBookId: null,
  selectedAuthorId: null,
  libraryTab: "favorites",
  reader: {
    open: false,
    bookId: null,
    pageIndex: 0,
    fontSize: 19,
    theme: "light",
  },
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage quota exceeded or unavailable
  }
}

function getFavorites() {
  return readStorage(STORAGE_KEYS.favorites, ["otkan-kunlar", "xamsa"]);
}

function getCompleted() {
  return readStorage(STORAGE_KEYS.completed, []);
}

function getLists() {
  return readStorage(STORAGE_KEYS.lists, [
    { id: "tanlanganlar", name: "Tanlangan asarlar", bookIds: ["otkan-kunlar", "yulduzli-tunlar"] },
    { id: "yozgi-mutolaa", name: "Yozgi mutolaa", bookIds: ["shum-bola"] },
  ]);
}

function getBookmarks() {
  return readStorage(STORAGE_KEYS.bookmarks, []);
}

function getProgress() {
  return readStorage(STORAGE_KEYS.progress, {});
}

function getHistory() {
  return readStorage(STORAGE_KEYS.history, []);
}

function getSearchHistory() {
  return readStorage(STORAGE_KEYS.searchHistory, []);
}

function getReviewsMap() {
  return readStorage(STORAGE_KEYS.reviews, {
    "otkan-kunlar": [
      {
        author: "Dilnoza Karimova",
        rating: 5,
        text: "Har safar qayta o‘qiganda yangi ma'no va nafis til go‘zalligini kashf etaman.",
        date: "Katalog sharhi",
      },
    ],
    "yulduzli-tunlar": [
      {
        author: "Sardorbek Alimov",
        rating: 5,
        text: "Tarixiy muhit va Bobur shaxsiyati nihoyatda ta'sirli ochib berilgan.",
        date: "Katalog sharhi",
      },
    ],
  });
}

/* ==========================================================================
   Uzbek Text Normalization & Search
   ========================================================================== */
function normalizeUzbek(str) {
  return (str || "")
    .toLowerCase()
    .replace(/[ʻ‘’'`´]/g, "")
    .replace(/o‘|o'|oʻ|ў/g, "o")
    .replace(/g‘|g'|gʻ|ғ/g, "g")
    .replace(/sh|ш/g, "sh")
    .replace(/ch|ч/g, "ch")
    .replace(/\s+/g, " ")
    .trim();
}

function getAuthorById(authorId) {
  return AUTHORS.find((a) => a.id === authorId) || AUTHORS[0];
}

function getBookById(bookId) {
  return BOOKS.find((b) => b.id === bookId);
}

function getBookMatchesQuery(book, rawQuery) {
  const q = normalizeUzbek(rawQuery);
  if (!q) return true;
  const author = getAuthorById(book.authorId);
  const haystack = normalizeUzbek(
    [
      book.title,
      author.name,
      book.genre,
      ...(book.categories || []),
      ...(book.keywords || []),
      book.description,
    ].join(" ")
  );
  return haystack.includes(q);
}

/* ==========================================================================
   Toast Notifications
   ========================================================================== */
function showToast(message) {
  const region = document.getElementById("toastRegion");
  if (!region) return;
  const toast = document.createElement("div");
  toast.className = "toast-item";
  toast.textContent = message;
  region.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3200);
}

/* ==========================================================================
   Cover Renderer (Illustrated Art + Bespoke Archival Cloth SVG Covers)
   ========================================================================== */
function getMotifSvg(motif) {
  switch (motif) {
    case "girih":
      return `<svg class="archival-cover-motif" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
        <polygon points="32,4 40,24 60,32 40,40 32,60 24,40 4,32 24,24"/>
        <circle cx="32" cy="32" r="14"/>
        <rect x="20" y="20" width="24" height="24" transform="rotate(45 32 32)"/>
      </svg>`;
    case "star":
      return `<svg class="archival-cover-motif" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
        <circle cx="32" cy="32" r="22"/>
        <circle cx="32" cy="32" r="8"/>
        <path d="M32 6v12M32 46v12M6 32h12M46 32h12M14 14l8 8M42 42l8 8M50 14l-8 8M22 42l-8 8"/>
      </svg>`;
    case "arch":
      return `<svg class="archival-cover-motif" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
        <path d="M14 56V28c0-10 8-18 18-22 10 4 18 12 18 22v28H14z"/>
        <path d="M22 56V31c0-6 4.5-11 10-14 5.5 3 10 8 10 14v25"/>
      </svg>`;
    case "botanical":
      return `<svg class="archival-cover-motif" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
        <path d="M32 54V12"/>
        <path d="M32 36c-10 0-16-6-16-14 8 0 14 4 16 14z"/>
        <path d="M32 28c10 0 16-6 16-14-8 0-14 4-16 14z"/>
        <circle cx="32" cy="10" r="3"/>
      </svg>`;
    default:
      return `<svg class="archival-cover-motif" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
        <path d="M48 12C34 14 22 26 16 48l-4 6 6-4c22-6 34-18 36-32l-6-6z"/>
        <path d="M16 48L44 20"/>
      </svg>`;
  }
}

function renderArchivalCoverMarkup(book) {
  const author = getAuthorById(book.authorId);
  const style = book.coverStyle || { bg: "#4a3228", accent: "#d8b482", motif: "quill" };
  return `
    <div class="archival-cover" style="background: linear-gradient(155deg, ${style.bg} 0%, #1c1613 100%); color: ${style.accent};">
      <div class="archival-cover-ornament">
        <span>${escapeHtml(book.genre)}</span>
        <span>${book.year > 0 ? book.year : ""}</span>
      </div>
      <div class="archival-cover-center">
        ${getMotifSvg(style.motif)}
        <h4 class="archival-cover-title">${escapeHtml(book.title)}</h4>
        <p class="archival-cover-author">${escapeHtml(author.name)}</p>
      </div>
      <div class="archival-cover-foot">BookVerse Nashri</div>
    </div>
  `;
}

function renderBookCoverMarkup(book, includePlate = true) {
  const author = getAuthorById(book.authorId);
  if (book.coverImage) {
    return `
      <img
        src="${book.coverImage}"
        alt="${escapeHtml(book.title)} — ${escapeHtml(author.name)} kitob muqovasi"
        class="book-cover-img"
        loading="lazy"
        referrerpolicy="no-referrer"
        onerror="this.style.display='none'; this.nextElementSibling.hidden=false;"
      />
      <div hidden style="width:100%;height:100%;">${renderArchivalCoverMarkup(book)}</div>
      ${
        includePlate
          ? `<div class="illustrated-cover-plate">
              <h4>${escapeHtml(book.title)}</h4>
              <p>${escapeHtml(author.name)}</p>
            </div>`
          : ""
      }
    `;
  }
  return renderArchivalCoverMarkup(book);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ==========================================================================
   Book Card Component
   ========================================================================== */
function createBookCard(book) {
  const author = getAuthorById(book.authorId);
  const isFav = getFavorites().includes(book.id);
  const progressMap = getProgress();
  const prog = progressMap[book.id];

  const card = document.createElement("article");
  card.className = "book-card";

  const accessText =
    book.accessType === "open"
      ? prog && prog.percent > 0
        ? `O‘qilmoqda (${prog.percent}%)`
        : "To‘liq matn"
      : "Ma’lumot va havolalar";

  card.innerHTML = `
    <div class="book-cover-wrap" data-open-book="${book.id}" role="button" tabindex="0" aria-label="${escapeHtml(book.title)} kitobini ochish">
      ${renderBookCoverMarkup(book, true)}
    </div>
    <div class="book-card-body">
      <div class="book-meta-line">
        <span>${escapeHtml(book.genre)}</span>
        <span aria-hidden="true">·</span>
        <span class="tabular-nums">${book.year}</span>
        <span aria-hidden="true">·</span>
        <span class="tabular-nums">★ ${book.demoRating}</span>
      </div>
      <h3 class="book-card-title" data-open-book="${book.id}">${escapeHtml(book.title)}</h3>
      <button type="button" class="book-card-author" data-open-author="${author.id}">${escapeHtml(author.name)}</button>
      <p class="book-card-desc">${escapeHtml(book.description)}</p>
      <div class="book-card-footer">
        <span class="book-availability">${accessText}</span>
        <div class="book-card-actions">
          <button
            type="button"
            class="icon-btn ${isFav ? "is-active" : ""}"
            data-toggle-fav="${book.id}"
            aria-label="${isFav ? "Sevimlilardan olib tashlash" : "Sevimlilarga qo‘shish"}"
            title="${isFav ? "Sevimlilardan olib tashlash" : "Sevimlilarga qo‘shish"}"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="${isFav ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
            </svg>
          </button>
          <button type="button" class="btn btn-secondary btn-sm" data-open-book="${book.id}">
            ${book.accessType === "open" ? "O‘qish" : "Batafsil"}
          </button>
        </div>
      </div>
    </div>
  `;
  return card;
}

/* ==========================================================================
   Recommendations & Curated Shelves
   ========================================================================== */
function getRecommendedBooks() {
  const favIds = getFavorites();
  const historyIds = getHistory().map((h) => h.bookId);
  const seedIds = [...new Set([...favIds, ...historyIds])];

  if (seedIds.length === 0) {
    return BOOKS.slice(0, 4);
  }

  const preferredGenres = new Set();
  const preferredAuthors = new Set();
  seedIds.forEach((id) => {
    const b = getBookById(id);
    if (b) {
      (b.categories || []).forEach((c) => preferredGenres.add(c));
      preferredAuthors.add(b.authorId);
    }
  });

  const scored = BOOKS.map((book) => {
    let score = book.popularityScore * 0.1;
    if (preferredAuthors.has(book.authorId)) score += 12;
    (book.categories || []).forEach((cat) => {
      if (preferredGenres.has(cat)) score += 5;
    });
    if (favIds.includes(book.id)) score -= 3; // Prioritize fresh discoveries slightly
    return { book, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 4).map((s) => s.book);
}

function renderCuratedShelf() {
  const grid = document.getElementById("curatedShelfGrid");
  if (!grid) return;
  grid.innerHTML = "";

  let items = [];
  if (state.activeShelf === "for-you") {
    items = getRecommendedBooks();
  } else if (state.activeShelf === "most-read") {
    items = [...BOOKS].sort((a, b) => b.popularityScore - a.popularityScore).slice(0, 4);
  } else if (state.activeShelf === "new-books") {
    items = [...BOOKS].sort((a, b) => b.year - a.year).slice(0, 4);
  } else {
    items = BOOKS.filter((b) => (b.shelves || []).includes(state.activeShelf)).slice(0, 4);
  }

  items.forEach((b) => grid.appendChild(createBookCard(b)));
}

/* ==========================================================================
   Catalog Filtering, Sorting & Skeleton Transition
   ========================================================================== */
function getFilteredBooks() {
  let list = BOOKS.filter((book) => {
    const matchesCategory =
      state.activeCategory === "Barchasi" ||
      book.genre === state.activeCategory ||
      (book.categories || []).includes(state.activeCategory);
    const matchesAccess =
      state.activeAccess === "all" || book.accessType === state.activeAccess;
    const matchesQuery = getBookMatchesQuery(book, state.searchQuery);
    return matchesCategory && matchesAccess && matchesQuery;
  });

  if (state.activeSort === "popular") {
    list.sort((a, b) => b.popularityScore - a.popularityScore);
  } else if (state.activeSort === "rating") {
    list.sort((a, b) => b.demoRating - a.demoRating || b.popularityScore - a.popularityScore);
  } else if (state.activeSort === "newest") {
    list.sort((a, b) => b.year - a.year);
  } else if (state.activeSort === "title") {
    list.sort((a, b) => a.title.localeCompare(b.title, "uz"));
  }

  return list;
}

function renderCategoryBar() {
  const bar = document.getElementById("categoryFilterBar");
  const headerMenu = document.getElementById("headerGenreMenu");
  if (!bar) return;

  const allCats = ["Barchasi", ...CATEGORIES];
  bar.innerHTML = allCats
    .map(
      (cat) => `
      <button
        type="button"
        class="cat-btn ${state.activeCategory === cat ? "is-active" : ""}"
        data-category="${escapeHtml(cat)}"
      >
        ${escapeHtml(cat)}
      </button>
    `
    )
    .join("");

  if (headerMenu) {
    headerMenu.innerHTML = CATEGORIES.map(
      (cat) => `
      <button type="button" class="dropdown-item" role="menuitem" data-jump-genre="${escapeHtml(cat)}">
        ${escapeHtml(cat)}
      </button>
    `
    ).join("");
  }
}

function renderCatalog(withSkeleton = false) {
  const grid = document.getElementById("catalogGrid");
  const empty = document.getElementById("catalogEmptyState");
  const activeBar = document.getElementById("activeFilterBar");
  const activeText = document.getElementById("activeFilterSummary");
  if (!grid || !empty) return;

  const filtered = getFilteredBooks();

  const hasFilters =
    state.activeCategory !== "Barchasi" ||
    state.activeAccess !== "all" ||
    state.searchQuery.trim() !== "";

  if (activeBar && activeText) {
    activeBar.hidden = !hasFilters;
    if (hasFilters) {
      const parts = [];
      if (state.activeCategory !== "Barchasi") parts.push(`Janr: ${state.activeCategory}`);
      if (state.searchQuery.trim()) parts.push(`Qidiruv: «${state.searchQuery.trim()}»`);
      if (state.activeAccess === "open") parts.push("Faqat to‘liq matnli");
      if (state.activeAccess === "preview") parts.push("Faqat tanishuv nashrlari");
      activeText.textContent = `${parts.join(" · ")} — ${filtered.length} ta kitob topildi`;
    }
  }

  if (withSkeleton) {
    empty.hidden = true;
    grid.hidden = false;
    grid.innerHTML = Array.from({ length: 4 })
      .map(() => `<div class="skeleton-card" aria-hidden="true"></div>`)
      .join("");
    setTimeout(() => renderCatalog(false), 160);
    return;
  }

  grid.innerHTML = "";
  if (filtered.length === 0) {
    grid.hidden = true;
    empty.hidden = false;
    return;
  }

  grid.hidden = false;
  empty.hidden = true;
  filtered.forEach((book) => grid.appendChild(createBookCard(book)));
}

/* ==========================================================================
   Hero Showcase & Authors Section
   ========================================================================== */
function renderHeroShowcase() {
  const stack = document.getElementById("heroFeaturedStack");
  if (!stack) return;
  const featured = ["otkan-kunlar", "yulduzli-tunlar", "xamsa"]
    .map(getBookById)
    .filter(Boolean);

  stack.innerHTML = featured
    .map((book) => {
      const author = getAuthorById(book.authorId);
      return `
        <button type="button" class="hero-mini-book" data-open-book="${book.id}">
          <span class="hero-mini-thumb">
            <img src="${book.coverImage}" alt="${escapeHtml(book.title)}" referrerpolicy="no-referrer" />
          </span>
          <span class="hero-mini-info">
            <span class="hero-mini-title">${escapeHtml(book.title)}</span>
            <span class="hero-mini-author">${escapeHtml(author.name)}</span>
          </span>
        </button>
      `;
    })
    .join("");

  document.getElementById("statTotalBooks").textContent = String(BOOKS.length);
  document.getElementById("statTotalAuthors").textContent = String(AUTHORS.length);
  document.getElementById("statOpenBooks").textContent = String(
    BOOKS.filter((b) => b.accessType === "open").length
  );
}

function renderAuthorsGrid() {
  const grid = document.getElementById("authorsGrid");
  const toggleBtn = document.getElementById("toggleAllAuthorsBtn");
  if (!grid) return;

  const list = state.showAllAuthors ? AUTHORS : AUTHORS.slice(0, 8);
  grid.innerHTML = list
    .map((author) => {
      const count = BOOKS.filter((b) => b.authorId === author.id).length;
      const initials = author.name
        .split(" ")
        .slice(0, 2)
        .map((w) => w[0])
        .join("");
      return `
        <button type="button" class="author-card" data-open-author="${author.id}">
          <div class="author-avatar" aria-hidden="true">${escapeHtml(initials)}</div>
          <h3 class="author-card-name">${escapeHtml(author.name)}</h3>
          <div class="author-card-dates">${escapeHtml(author.dates)} · ${escapeHtml(author.birthPlace)}</div>
          <p class="author-card-bio">${escapeHtml(author.bio)}</p>
          <span class="author-card-count tabular-nums">${count} ta asar katalogda</span>
        </button>
      `;
    })
    .join("");

  if (toggleBtn) {
    toggleBtn.textContent = state.showAllAuthors
      ? "Asosiy mualliflarni ko‘rsatish"
      : `Barcha mualliflarni ko‘rish (${AUTHORS.length})`;
  }
}

/* ==========================================================================
   View Switching & Book Details / Author Profile / Personal Library
   ========================================================================== */
function setView(viewName) {
  state.view = viewName;
  document.getElementById("homeView").hidden = viewName !== "home";
  document.getElementById("bookDetailView").hidden = viewName !== "book";
  document.getElementById("authorDetailView").hidden = viewName !== "author";
  document.getElementById("personalLibraryView").hidden = viewName !== "library";

  document.querySelectorAll(".nav-link[data-nav]").forEach((el) => {
    const target = el.getAttribute("data-nav");
    el.classList.toggle(
      "is-active",
      (viewName === "home" && target === "home") ||
        (viewName === "author" && target === "authors") ||
        (viewName === "library" && target === "library")
    );
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function recordHistory(bookId) {
  const prev = getHistory().filter((h) => h.bookId !== bookId);
  const next = [{ bookId, openedAt: new Date().toISOString() }, ...prev].slice(0, 25);
  writeStorage(STORAGE_KEYS.history, next);
}

function openBookDetail(bookId) {
  const book = getBookById(bookId);
  if (!book) return;
  state.selectedBookId = bookId;
  recordHistory(bookId);

  const author = getAuthorById(book.authorId);
  const isFav = getFavorites().includes(book.id);
  const isCompleted = getCompleted().includes(book.id);
  const lists = getLists();
  const reviews = getReviewsMap()[book.id] || [];
  const prog = getProgress()[book.id];
  const related = BOOKS.filter(
    (b) => b.id !== book.id && (b.authorId === book.authorId || b.genre === book.genre)
  ).slice(0, 4);

  const container = document.getElementById("bookDetailView");
  container.innerHTML = `
    <div class="container">
      <div class="back-bar">
        <button type="button" class="btn btn-secondary btn-sm" id="detailBackBtn">
          ← Katalogga qaytish
        </button>
        <span class="book-meta-line">${escapeHtml(book.genre)} · ${book.year}</span>
      </div>

      <div class="book-detail-layout">
        <div class="detail-cover-stage">
          <div class="detail-cover-box">
            ${renderBookCoverMarkup(book, false)}
          </div>
        </div>

        <div>
          <div class="detail-meta-kicker">
            <span>${escapeHtml((book.categories || [book.genre]).join(" · "))}</span>
          </div>

          <h1 class="detail-title">${escapeHtml(book.title)}</h1>
          <button type="button" class="detail-author-btn" data-open-author="${author.id}">
            ${escapeHtml(author.name)} (${escapeHtml(author.dates)})
          </button>

          <div class="detail-actions">
            ${
              book.accessType === "open"
                ? `<button type="button" class="btn btn-primary" data-start-reading="${book.id}">
                    ${prog && prog.pageIndex > 0 ? `Mutolaani davom ettirish (${prog.percent}%)` : "Kitobni o‘qish"}
                  </button>`
                : `<a href="#qonuniy-manbalar" class="btn btn-primary">Mutolaa va xarid manbalari</a>`
            }
            <button type="button" class="btn ${isFav ? "btn-accent-soft" : "btn-secondary"}" data-toggle-fav="${book.id}">
              ${isFav ? "Sevimlilarda saqlangan" : "Sevimlilarga qo‘shish"}
            </button>
            <button type="button" class="btn ${isCompleted ? "btn-accent-soft" : "btn-secondary"}" data-toggle-completed="${book.id}">
              ${isCompleted ? "O‘qib bo‘lingan ✓" : "O‘qib bo‘ldim"}
            </button>
            <button type="button" class="btn btn-secondary" data-share-book="${book.id}">
              Ulashish
            </button>
          </div>

          <div class="list-assign-row">
            <label for="assignListSelect" class="sort-label">Kutubxonamga saqlash:</label>
            <select id="assignListSelect" class="sort-select">
              ${lists
                .map((l) => `<option value="${escapeHtml(l.id)}">${escapeHtml(l.name)}</option>`)
                .join("")}
            </select>
            <button type="button" class="btn btn-secondary btn-sm" id="assignBookToListBtn">Ro‘yxatga qo‘shish</button>
          </div>

          <div class="detail-specs-grid">
            <div class="spec-item">
              <span class="spec-label">Til</span>
              <span class="spec-val">${escapeHtml(book.language)}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Yaratilgan / Nashr yili</span>
              <span class="spec-val tabular-nums">${book.year}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Hajmi (taxminiy nashr)</span>
              <span class="spec-val tabular-nums">${book.pages ? `${book.pages} sahifa` : "Nashrga ko‘ra"}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Namuna bahosi</span>
              <span class="spec-val tabular-nums">★ ${book.demoRating} / 5 (${reviews.length} ta sharh)</span>
            </div>
          </div>

          <p class="detail-description">${escapeHtml(book.description)}</p>

          ${
            book.accessType === "open"
              ? `<div class="detail-notice-box">
                  <h3>Ochiq mutolaa huquqi</h3>
                  <p>
                    Ushbu klassik asar jamoat mulkiga kiradi. BookVerse onlayn mutolaa interfeysida
                    asar matnidan parcha va boblarni qulay sahifalash, shrift va tungi rejim bilan o‘qishingiz mumkin.
                  </p>
                </div>`
              : `<div class="detail-notice-box" id="qonuniy-manbalar">
                  <h3>Mualliflik huquqi va qonuniy mutolaa manbalari</h3>
                  <p>
                    Mazkur asar mualliflik huquqi bilan himoyalanganligi sababli to‘liq matn saytda joylashtirilmagan.
                    Asarni quyidagi rasmiy manbalar orqali o‘qishingiz yoki xarid qilishingiz mumkin:
                  </p>
                  <ul>
                    ${(book.legitimateOptions || []).map((opt) => `<li>${escapeHtml(opt)}</li>`).join("")}
                  </ul>
                </div>`
          }

          <div class="detail-notice-box">
            <h3>Muallif haqida qisqacha</h3>
            <p>${escapeHtml(author.bio)}</p>
            <button type="button" class="text-link-btn" data-open-author="${author.id}">
              ${escapeHtml(author.name)} profiliga o‘tish →
            </button>
          </div>
        </div>
      </div>

      <div class="detail-section-block">
        <h3>Kitobxonlar sharhlari</h3>
        <div class="reviews-list" id="bookReviewsList">
          ${
            reviews.length > 0
              ? reviews
                  .map(
                    (rev) => `
                  <article class="review-card">
                    <div class="review-head">
                      <span class="review-author">${escapeHtml(rev.author)}</span>
                      <span class="review-meta tabular-nums">★ ${rev.rating} · ${escapeHtml(rev.date)}</span>
                    </div>
                    <p class="review-body">${escapeHtml(rev.text)}</p>
                  </article>
                `
                  )
                  .join("")
              : `<p class="footer-tagline">Hozircha sharhlar yo‘q. Birinchi bo‘lib fikringizni yozib qoldiring.</p>`
          }
        </div>

        <form class="review-form" id="addReviewForm">
          <div class="form-field">
            <label for="reviewerNameInput">Ismingiz</label>
            <input id="reviewerNameInput" type="text" class="input-control" required placeholder="Masalan: Aziza Rahimova" />
          </div>
          <div class="form-field">
            <label for="reviewerRatingSelect">Bahoyingiz</label>
            <select id="reviewerRatingSelect" class="input-control">
              <option value="5">5 — A'lo</option>
              <option value="4">4 — Yaxshi</option>
              <option value="3">3 — O‘rtacha</option>
            </select>
          </div>
          <div class="form-field">
            <label for="reviewerTextInput">Fikr va mulohazangiz</label>
            <textarea id="reviewerTextInput" rows="3" class="input-control" required placeholder="Asar haqidagi taassurotlaringiz..."></textarea>
          </div>
          <button type="submit" class="btn btn-primary btn-sm">Sharhni saqlash</button>
        </form>
      </div>

      ${
        related.length > 0
          ? `<div class="detail-section-block">
              <h3>O‘xshash va tavsiya etiladigan kitoblar</h3>
              <div class="books-row-grid" id="relatedBooksGrid"></div>
            </div>`
          : ""
      }
    </div>
  `;

  if (related.length > 0) {
    const relGrid = document.getElementById("relatedBooksGrid");
    related.forEach((rb) => relGrid.appendChild(createBookCard(rb)));
  }

  document.getElementById("detailBackBtn").addEventListener("click", () => {
    window.location.hash = "#home";
    setView("home");
  });

  document.getElementById("assignBookToListBtn").addEventListener("click", () => {
    const listId = document.getElementById("assignListSelect").value;
    addBookToList(book.id, listId);
  });

  document.getElementById("addReviewForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const authorName = document.getElementById("reviewerNameInput").value.trim();
    const rating = Number(document.getElementById("reviewerRatingSelect").value);
    const text = document.getElementById("reviewerTextInput").value.trim();
    if (!authorName || !text) return;

    const allReviews = getReviewsMap();
    const list = allReviews[book.id] || [];
    list.unshift({
      author: authorName,
      rating,
      text,
      date: "Mahalliy sharh",
    });
    allReviews[book.id] = list;
    writeStorage(STORAGE_KEYS.reviews, allReviews);
    showToast("Sharhingiz saqlandi!");
    openBookDetail(book.id);
  });

  window.location.hash = `#book=${book.id}`;
  setView("book");
}

function openAuthorDetail(authorId) {
  const author = getAuthorById(authorId);
  if (!author) return;
  state.selectedAuthorId = author.id;

  const authorBooks = BOOKS.filter((b) => b.authorId === author.id);
  const relatedAuthors = (author.related || []).map(getAuthorById).filter(Boolean);

  const view = document.getElementById("authorDetailView");
  view.innerHTML = `
    <div class="container">
      <div class="back-bar">
        <button type="button" class="btn btn-secondary btn-sm" id="authorBackBtn">← Bosh sahifaga qaytish</button>
        <span class="book-meta-line">${escapeHtml(author.era)}</span>
      </div>

      <div class="author-hero-panel">
        <img
          src="/src/assets/images/author_study_editorial_1796220085413.jpg"
          alt="Yozuvchining ijodiy xonasi tasviri"
          class="author-study-photo"
          referrerpolicy="no-referrer"
        />
        <div>
          <p class="section-kicker">${escapeHtml(author.dates)} · ${escapeHtml(author.birthPlace)}</p>
          <h1 class="detail-title">${escapeHtml(author.name)}</h1>
          <p class="detail-description">${escapeHtml(author.bio)}</p>
          <p class="book-meta-line">
            <strong>Mashhur asarlari:</strong> ${escapeHtml(author.famousWorks.join(" · "))}
          </p>
        </div>
      </div>

      <div class="detail-section-block">
        <h3>Katalogdagi asarlari (${authorBooks.length})</h3>
        <div class="books-row-grid" id="authorBooksGrid"></div>
      </div>

      ${
        relatedAuthors.length > 0
          ? `<div class="detail-section-block">
              <h3>Zamondosh va bog‘liq adiblar</h3>
              <div class="authors-grid" id="relatedAuthorsGrid"></div>
            </div>`
          : ""
      }
    </div>
  `;

  const abGrid = document.getElementById("authorBooksGrid");
  if (authorBooks.length > 0) {
    authorBooks.forEach((b) => abGrid.appendChild(createBookCard(b)));
  } else {
    abGrid.innerHTML = `<p class="footer-tagline">Ushbu muallifning asarlari navbatdagi katalog yangilanishida qo‘shiladi.</p>`;
  }

  if (relatedAuthors.length > 0) {
    const relAuthorsEl = document.getElementById("relatedAuthorsGrid");
    relAuthorsEl.innerHTML = relatedAuthors
      .map(
        (ra) => `
        <button type="button" class="author-card" data-open-author="${ra.id}">
          <h3 class="author-card-name">${escapeHtml(ra.name)}</h3>
          <div class="author-card-dates">${escapeHtml(ra.dates)}</div>
          <p class="author-card-bio">${escapeHtml(ra.bio)}</p>
        </button>
      `
      )
      .join("");
  }

  document.getElementById("authorBackBtn").addEventListener("click", () => {
    window.location.hash = "#home";
    setView("home");
  });

  window.location.hash = `#author=${author.id}`;
  setView("author");
}

/* ==========================================================================
   Personal Library View
   ========================================================================== */
function openPersonalLibrary(tab = state.libraryTab) {
  state.libraryTab = tab;
  const view = document.getElementById("personalLibraryView");

  const favBooks = getFavorites().map(getBookById).filter(Boolean);
  const completedBooks = getCompleted().map(getBookById).filter(Boolean);
  const progressMap = getProgress();
  const readingBooks = Object.keys(progressMap)
    .map((id) => ({ book: getBookById(id), prog: progressMap[id] }))
    .filter((item) => item.book);
  const lists = getLists();
  const bookmarks = getBookmarks();
  const history = getHistory();

  view.innerHTML = `
    <div class="container">
      <div class="back-bar">
        <button type="button" class="btn btn-secondary btn-sm" id="libBackBtn">← Bosh sahifaga qaytish</button>
        <span class="book-meta-line">Mahalliy brauzer xotirasi (LocalStorage)</span>
      </div>

      <div class="library-header-card">
        <div>
          <p class="section-kicker">Shaxsiy mutolaa kabineti</p>
          <h1 class="section-title">Mening kutubxonam</h1>
          <p class="library-local-note">
            Sevimli kitoblar, o‘qish ro‘yxatlari, xatcho‘plar va mutolaa jarayoni qurilmangizda saqlanadi (bulutli sinxronizatsiyasiz demo rejim).
          </p>
        </div>

        <div class="collection-tabs" role="tablist" aria-label="Kutubxona bo‘limlari">
          <button type="button" class="seg-btn ${tab === "favorites" ? "is-active" : ""}" data-lib-tab="favorites">Sevimlilar (${favBooks.length})</button>
          <button type="button" class="seg-btn ${tab === "reading" ? "is-active" : ""}" data-lib-tab="reading">O‘qilmoqda (${readingBooks.length})</button>
          <button type="button" class="seg-btn ${tab === "completed" ? "is-active" : ""}" data-lib-tab="completed">Tugatilgan (${completedBooks.length})</button>
          <button type="button" class="seg-btn ${tab === "lists" ? "is-active" : ""}" data-lib-tab="lists">Ro‘yxatlar (${lists.length})</button>
          <button type="button" class="seg-btn ${tab === "bookmarks" ? "is-active" : ""}" data-lib-tab="bookmarks">Xatcho‘plar (${bookmarks.length})</button>
          <button type="button" class="seg-btn ${tab === "history" ? "is-active" : ""}" data-lib-tab="history">Tarix (${history.length})</button>
        </div>
      </div>

      <div id="libraryTabContent"></div>
    </div>
  `;

  const content = document.getElementById("libraryTabContent");

  if (tab === "favorites") {
    if (favBooks.length === 0) {
      content.innerHTML = `<div class="empty-state"><h3>Sevimlilar ro‘yxati bo‘sh</h3><p>Kitob kartochkasidagi yurakcha tugmasini bosib asarlarni saqlang.</p></div>`;
    } else {
      const grid = document.createElement("div");
      grid.className = "catalog-grid";
      favBooks.forEach((b) => grid.appendChild(createBookCard(b)));
      content.appendChild(grid);
    }
  } else if (tab === "reading") {
    if (readingBooks.length === 0) {
      content.innerHTML = `<div class="empty-state"><h3>Hozircha o‘qilayotgan kitoblar yo‘q</h3><p>Ochiq mutolaa kitoblaridan birini ochib o‘qishni boshlang.</p></div>`;
    } else {
      content.innerHTML = `<div class="library-shelf-row">
        ${readingBooks
          .map(
            ({ book, prog }) => `
            <div class="history-row">
              <div>
                <strong>${escapeHtml(book.title)}</strong>
                <div class="book-meta-line">${escapeHtml(getAuthorById(book.authorId).name)} · ${prog.pageIndex + 1}/${prog.totalPages}-sahifa · ${prog.percent}%</div>
              </div>
              <button type="button" class="btn btn-primary btn-sm" data-start-reading="${book.id}">Davom ettirish</button>
            </div>
          `
          )
          .join("")}
      </div>`;
    }
  } else if (tab === "completed") {
    if (completedBooks.length === 0) {
      content.innerHTML = `<div class="empty-state"><h3>O‘qib bo‘lingan kitoblar yo‘q</h3><p>Kitob sahifasida «O‘qib bo‘ldim» tugmasini bosing.</p></div>`;
    } else {
      const grid = document.createElement("div");
      grid.className = "catalog-grid";
      completedBooks.forEach((b) => grid.appendChild(createBookCard(b)));
      content.appendChild(grid);
    }
  } else if (tab === "lists") {
    content.innerHTML = `
      <form class="library-list-creator" id="createListForm">
        <input type="text" id="newListNameInput" class="input-control" placeholder="Yangi ro‘yxat nomi (masalan: Kuzgi mutolaa)" required />
        <button type="submit" class="btn btn-primary btn-sm">Ro‘yxat yaratish</button>
      </form>
      <div class="library-shelf-row">
        ${lists
          .map((list) => {
            const listBooks = list.bookIds.map(getBookById).filter(Boolean);
            return `
              <div class="library-list-card">
                <div class="library-list-head">
                  <strong>${escapeHtml(list.name)} (${listBooks.length})</strong>
                  <button type="button" class="text-link-btn" data-delete-list="${escapeHtml(list.id)}">O‘chirish</button>
                </div>
                ${
                  listBooks.length > 0
                    ? `<div class="library-shelf-row">
                        ${listBooks
                          .map(
                            (b) => `
                            <div class="history-row">
                              <span>${escapeHtml(b.title)} — ${escapeHtml(getAuthorById(b.authorId).name)}</span>
                              <div class="book-card-actions">
                                <button type="button" class="btn btn-secondary btn-sm" data-open-book="${b.id}">Ochish</button>
                                <button type="button" class="btn btn-ghost btn-sm" data-remove-from-list="${escapeHtml(list.id)}:${b.id}">Olib tashlash</button>
                              </div>
                            </div>
                          `
                          )
                          .join("")}
                      </div>`
                    : `<p class="footer-tagline">Bu ro‘yxatda hozircha kitob yo‘q.</p>`
                }
              </div>
            `;
          })
          .join("")}
      </div>
    `;

    document.getElementById("createListForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("newListNameInput");
      const name = input.value.trim();
      if (!name) return;
      const current = getLists();
      current.push({ id: `list-${Date.now()}`, name, bookIds: [] });
      writeStorage(STORAGE_KEYS.lists, current);
      showToast(`«${name}» ro‘yxati yaratildi.`);
      openPersonalLibrary("lists");
    });
  } else if (tab === "bookmarks") {
    if (bookmarks.length === 0) {
      content.innerHTML = `<div class="empty-state"><h3>Saqlangan xatcho‘plar yo‘q</h3><p>Onlayn mutolaa vaqtida yuqoridagi xatcho‘p tugmasini bosing.</p></div>`;
    } else {
      content.innerHTML = `<div class="library-shelf-row">
        ${bookmarks
          .map((bm) => {
            const book = getBookById(bm.bookId);
            if (!book) return "";
            return `
              <div class="history-row">
                <div>
                  <strong>${escapeHtml(book.title)}</strong>
                  <div class="book-meta-line">${escapeHtml(bm.chapterTitle)} · ${bm.pageIndex + 1}-sahifa</div>
                </div>
                <div class="book-card-actions">
                  <button type="button" class="btn btn-primary btn-sm" data-jump-bookmark="${bm.bookId}:${bm.pageIndex}">Sahifaga o‘tish</button>
                  <button type="button" class="btn btn-ghost btn-sm" data-remove-bookmark="${escapeHtml(bm.id)}">O‘chirish</button>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>`;
    }
  } else if (tab === "history") {
    if (history.length === 0) {
      content.innerHTML = `<div class="empty-state"><h3>O‘qish tarixi bo‘sh</h3><p>Kitoblarni ochganingizda ular bu yerda aks etadi.</p></div>`;
    } else {
      content.innerHTML = `<div class="library-shelf-row">
        ${history
          .map((h) => {
            const b = getBookById(h.bookId);
            if (!b) return "";
            const dateStr = new Date(h.openedAt).toLocaleDateString("uz-UZ");
            return `
              <div class="history-row">
                <div>
                  <strong>${escapeHtml(b.title)}</strong>
                  <div class="book-meta-line">${escapeHtml(getAuthorById(b.authorId).name)} · Ko‘rilgan sana: ${dateStr}</div>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" data-open-book="${b.id}">Ochish</button>
              </div>
            `;
          })
          .join("")}
      </div>`;
    }
  }

  document.getElementById("libBackBtn").addEventListener("click", () => {
    window.location.hash = "#home";
    setView("home");
  });

  window.location.hash = "#library";
  setView("library");
}

/* ==========================================================================
   Personal Library Mutations
   ========================================================================== */
function toggleFavorite(bookId) {
  const favs = getFavorites();
  const exists = favs.includes(bookId);
  const next = exists ? favs.filter((id) => id !== bookId) : [...favs, bookId];
  writeStorage(STORAGE_KEYS.favorites, next);
  showToast(exists ? "Sevimlilardan olib tashlandi." : "Sevimlilarga qo‘shildi!");

  if (state.view === "book" && state.selectedBookId === bookId) {
    openBookDetail(bookId);
  } else if (state.view === "library") {
    openPersonalLibrary(state.libraryTab);
  }
  renderCuratedShelf();
  renderCatalog(false);
}

function toggleCompleted(bookId) {
  const comp = getCompleted();
  const exists = comp.includes(bookId);
  const next = exists ? comp.filter((id) => id !== bookId) : [...comp, bookId];
  writeStorage(STORAGE_KEYS.completed, next);
  showToast(exists ? "Tugatish belgisi olib tashlandi." : "Kitob o‘qib bo‘lingan deb belgilandi!");
  if (state.view === "book" && state.selectedBookId === bookId) {
    openBookDetail(bookId);
  }
}

function addBookToList(bookId, listId) {
  const lists = getLists();
  const target = lists.find((l) => l.id === listId);
  if (!target) return;
  if (!target.bookIds.includes(bookId)) {
    target.bookIds.push(bookId);
    writeStorage(STORAGE_KEYS.lists, lists);
    showToast(`Kitob «${target.name}» ro‘yxatiga qo‘shildi.`);
  } else {
    showToast(`Bu kitob «${target.name}» ro‘yxatida allaqachon mavjud.`);
  }
}

/* ==========================================================================
   Online Reading System
   ========================================================================== */
function openReader(bookId, forcedPageIndex = null) {
  const book = getBookById(bookId);
  if (!book || book.accessType !== "open" || !book.chapters || book.chapters.length === 0) {
    showToast("Mazkur asar uchun to‘liq matn mutolaasi mavjud emas.");
    return;
  }

  const progMap = getProgress();
  const savedPage = progMap[bookId]?.pageIndex ?? 0;
  const startPage =
    forcedPageIndex !== null
      ? Math.max(0, Math.min(forcedPageIndex, book.chapters.length - 1))
      : Math.max(0, Math.min(savedPage, book.chapters.length - 1));

  state.reader.open = true;
  state.reader.bookId = bookId;
  state.reader.pageIndex = startPage;
  state.reader.fontSize = readStorage(STORAGE_KEYS.readerFontSize, 19);
  state.reader.theme = readStorage(STORAGE_KEYS.readerTheme, "light");

  const overlay = document.getElementById("readerOverlay");
  overlay.hidden = false;
  document.body.style.overflow = "hidden";
  renderReader();
}

function closeReader() {
  state.reader.open = false;
  document.getElementById("readerOverlay").hidden = true;
  document.body.style.overflow = "";
  if (state.view === "book" && state.selectedBookId) {
    openBookDetail(state.selectedBookId);
  } else {
    renderCatalog(false);
  }
}

function saveReaderProgress(book) {
  const total = book.chapters.length;
  const idx = state.reader.pageIndex;
  const percent = Math.round(((idx + 1) / total) * 100);
  const map = getProgress();
  map[book.id] = {
    pageIndex: idx,
    totalPages: total,
    percent,
    updatedAt: new Date().toISOString(),
  };
  writeStorage(STORAGE_KEYS.progress, map);
  return percent;
}

function renderReader() {
  const book = getBookById(state.reader.bookId);
  if (!book) return;
  const overlay = document.getElementById("readerOverlay");
  overlay.setAttribute("data-reader-theme", state.reader.theme);

  const chapter = book.chapters[state.reader.pageIndex];
  const total = book.chapters.length;
  const percent = saveReaderProgress(book);

  document.getElementById("readerBookTitle").textContent = book.title;
  document.getElementById("readerChapterLabel").textContent = chapter.title;
  document.getElementById("readerProgressFill").style.width = `${percent}%`;
  document.getElementById("readerPageCounter").textContent = `${
    state.reader.pageIndex + 1
  } / ${total}-sahifa · ${percent}%`;
  document.getElementById("fontSizeLabel").textContent = `${state.reader.fontSize}px`;

  const content = document.getElementById("readerPageContent");
  content.style.fontSize = `${state.reader.fontSize}px`;
  content.innerHTML = `
    <h3>${escapeHtml(chapter.title)}</h3>
    ${chapter.text.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
  `;

  document.getElementById("readerPrevBtn").disabled = state.reader.pageIndex === 0;
  document.getElementById("readerNextBtn").disabled = state.reader.pageIndex === total - 1;

  document.querySelectorAll(".reader-theme-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.getAttribute("data-reader-theme") === state.reader.theme);
  });

  // Render TOC & Bookmarks inside sidebar
  const tocList = document.getElementById("readerTocList");
  tocList.innerHTML = book.chapters
    .map(
      (ch, idx) => `
      <li>
        <button type="button" class="reader-toc-btn ${idx === state.reader.pageIndex ? "is-active" : ""}" data-toc-page="${idx}">
          ${escapeHtml(ch.title)}
        </button>
      </li>
    `
    )
    .join("");

  const bms = getBookmarks().filter((b) => b.bookId === book.id);
  const bmList = document.getElementById("readerBookmarkList");
  bmList.innerHTML =
    bms.length > 0
      ? bms
          .map(
            (bm) => `
            <li>
              <button type="button" class="reader-toc-btn" data-toc-page="${bm.pageIndex}">
                ${bm.pageIndex + 1}-sahifa · ${escapeHtml(bm.chapterTitle)}
              </button>
            </li>
          `
          )
          .join("")
      : `<li class="footer-tagline">Xatcho‘plar yo‘q</li>`;

  const isBookmarked = bms.some((b) => b.pageIndex === state.reader.pageIndex);
  document.getElementById("readerBookmarkBtn").classList.toggle("is-active", isBookmarked);
  document.getElementById("readerPageContainer").scrollTop = 0;
}

/* ==========================================================================
   Live Search Suggestions & History
   ========================================================================== */
function renderSearchSuggestions() {
  const panel = document.getElementById("searchSuggestions");
  const input = document.getElementById("globalSearchInput");
  if (!panel || !input) return;

  const q = input.value.trim();
  const history = getSearchHistory();
  const popular = ["O‘tkan kunlar", "Alisher Navoiy", "Yulduzli tunlar", "Kichkina shahzoda"];

  if (!q) {
    panel.innerHTML = `
      ${
        history.length > 0
          ? `<div class="suggest-group-title">So‘nggi qidiruvlar</div>
             <div class="suggest-popular-row">
               ${history
                 .slice(0, 5)
                 .map((h) => `<button type="button" class="suggest-chip" data-suggest-query="${escapeHtml(h)}">${escapeHtml(h)}</button>`)
                 .join("")}
             </div>`
          : ""
      }
      <div class="suggest-group-title">Ommabop so‘rovlar</div>
      <div class="suggest-popular-row">
        ${popular
          .map((p) => `<button type="button" class="suggest-chip" data-suggest-query="${escapeHtml(p)}">${escapeHtml(p)}</button>`)
          .join("")}
      </div>
    `;
    return;
  }

  const matchedBooks = BOOKS.filter((b) => getBookMatchesQuery(b, q)).slice(0, 5);
  const matchedAuthors = AUTHORS.filter((a) =>
    normalizeUzbek(a.name).includes(normalizeUzbek(q))
  ).slice(0, 3);

  if (matchedBooks.length === 0 && matchedAuthors.length === 0) {
    panel.innerHTML = `<div class="suggest-group-title">«${escapeHtml(q)}» bo‘yicha natija topilmadi</div>`;
    return;
  }

  panel.innerHTML = `
    ${
      matchedBooks.length > 0
        ? `<div class="suggest-group-title">Kitoblar</div>
           ${matchedBooks
             .map(
               (b) => `
               <button type="button" class="suggest-item" data-open-book="${b.id}">
                 <span class="suggest-item-main">
                   <span class="suggest-item-title">${escapeHtml(b.title)}</span>
                   <span class="suggest-item-meta">${escapeHtml(getAuthorById(b.authorId).name)} · ${escapeHtml(b.genre)}</span>
                 </span>
                 <span class="suggest-item-meta">${b.year}</span>
               </button>
             `
             )
             .join("")}`
        : ""
    }
    ${
      matchedAuthors.length > 0
        ? `<div class="suggest-group-title">Mualliflar</div>
           ${matchedAuthors
             .map(
               (a) => `
               <button type="button" class="suggest-item" data-open-author="${a.id}">
                 <span class="suggest-item-main">
                   <span class="suggest-item-title">${escapeHtml(a.name)}</span>
                   <span class="suggest-item-meta">${escapeHtml(a.dates)}</span>
                 </span>
               </button>
             `
             )
             .join("")}`
        : ""
    }
  `;
}

function commitSearch(query) {
  const clean = query.trim();
  state.searchQuery = clean;
  if (clean) {
    const prev = getSearchHistory().filter((item) => item !== clean);
    writeStorage(STORAGE_KEYS.searchHistory, [clean, ...prev].slice(0, 8));
  }
  document.getElementById("searchSuggestions").hidden = true;
  document.getElementById("searchClearBtn").hidden = !clean;
  if (state.view !== "home") setView("home");
  renderCatalog(true);
  document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
}

/* ==========================================================================
   Theme Management
   ========================================================================== */
function initTheme() {
  const saved = readStorage(STORAGE_KEYS.theme, null);
  const prefersDark =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = saved ? saved === "dark" : prefersDark;
  document.documentElement.classList.toggle("dark", isDark);
}

function toggleTheme() {
  const nextDark = !document.documentElement.classList.contains("dark");
  document.documentElement.classList.toggle("dark", nextDark);
  writeStorage(STORAGE_KEYS.theme, nextDark ? "dark" : "light");
  showToast(nextDark ? "Tungi rejim yoqildi." : "Kunduzgi rejim yoqildi.");
}

/* ==========================================================================
   Sharing
   ========================================================================== */
async function shareBook(bookId) {
  const book = getBookById(bookId);
  if (!book) return;
  const shareUrl = `${window.location.origin}${window.location.pathname}#book=${book.id}`;
  if (navigator.share) {
    try {
      await navigator.share({
        title: `${book.title} — BookVerse`,
        text: `${book.title} (${getAuthorById(book.authorId).name}) — BookVerse o‘zbek elektron kutubxonasida`,
        url: shareUrl,
      });
      return;
    } catch {
      // Fallback to clipboard
    }
  }
  try {
    await navigator.clipboard.writeText(shareUrl);
    showToast("Kitob havolasi nusxalandi!");
  } catch {
    showToast("Havola tayyor: sahifa manzilidan nusxa oling.");
  }
}

/* ==========================================================================
   Event Wiring & Initialization
   ========================================================================== */
function bindEvents() {
  // Global click delegation for dynamic & static elements
  document.addEventListener("click", (e) => {
    const target = e.target;

    // Close dropdowns when clicking outside
    if (!target.closest(".nav-dropdown")) {
      document.querySelectorAll(".nav-dropdown.is-open").forEach((d) => {
        d.classList.remove("is-open");
        d.querySelector(".nav-dropdown-trigger")?.setAttribute("aria-expanded", "false");
      });
    }

    // Close search suggestions when clicking outside
    if (!target.closest("#heroSearchShell")) {
      const sug = document.getElementById("searchSuggestions");
      if (sug) sug.hidden = true;
    }

    const favBtn = target.closest("[data-toggle-fav]");
    if (favBtn) {
      e.stopPropagation();
      toggleFavorite(favBtn.getAttribute("data-toggle-fav"));
      return;
    }

    const compBtn = target.closest("[data-toggle-completed]");
    if (compBtn) {
      toggleCompleted(compBtn.getAttribute("data-toggle-completed"));
      return;
    }

    const shareBtn = target.closest("[data-share-book]");
    if (shareBtn) {
      shareBook(shareBtn.getAttribute("data-share-book"));
      return;
    }

    const startReadBtn = target.closest("[data-start-reading]");
    if (startReadBtn) {
      openReader(startReadBtn.getAttribute("data-start-reading"));
      return;
    }

    const authorBtn = target.closest("[data-open-author]");
    if (authorBtn) {
      e.stopPropagation();
      openAuthorDetail(authorBtn.getAttribute("data-open-author"));
      return;
    }

    const bookBtn = target.closest("[data-open-book]");
    if (bookBtn) {
      document.getElementById("searchSuggestions").hidden = true;
      openBookDetail(bookBtn.getAttribute("data-open-book"));
      return;
    }

    const catBtn = target.closest("[data-category]");
    if (catBtn) {
      state.activeCategory = catBtn.getAttribute("data-category");
      renderCategoryBar();
      renderCatalog(true);
      return;
    }

    const jumpGenre = target.closest("[data-jump-genre]");
    if (jumpGenre) {
      state.activeCategory = jumpGenre.getAttribute("data-jump-genre");
      setView("home");
      renderCategoryBar();
      renderCatalog(true);
      document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
      return;
    }

    const catalogFilter = target.closest("[data-catalog-filter]");
    if (catalogFilter) {
      state.activeCategory = "Barchasi";
      state.activeAccess = "all";
      document.getElementById("accessFilterSelect").value = "all";
      setView("home");
      renderCategoryBar();
      renderCatalog(true);
      document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
      return;
    }

    const catalogSort = target.closest("[data-catalog-sort]");
    if (catalogSort) {
      state.activeSort = catalogSort.getAttribute("data-catalog-sort");
      document.getElementById("catalogSortSelect").value = state.activeSort;
      setView("home");
      renderCatalog(true);
      document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
      return;
    }

    const catalogAccess = target.closest("[data-catalog-access]");
    if (catalogAccess) {
      state.activeAccess = catalogAccess.getAttribute("data-catalog-access");
      document.getElementById("accessFilterSelect").value = state.activeAccess;
      setView("home");
      renderCatalog(true);
      document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
      return;
    }

    const shelfBtn = target.closest("[data-shelf]");
    if (shelfBtn) {
      state.activeShelf = shelfBtn.getAttribute("data-shelf");
      document.querySelectorAll("[data-shelf]").forEach((b) => {
        const active = b === shelfBtn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderCuratedShelf();
      return;
    }

    const suggestChip = target.closest("[data-suggest-query]");
    if (suggestChip) {
      const val = suggestChip.getAttribute("data-suggest-query");
      document.getElementById("globalSearchInput").value = val;
      commitSearch(val);
      return;
    }

    const libTab = target.closest("[data-lib-tab]");
    if (libTab) {
      openPersonalLibrary(libTab.getAttribute("data-lib-tab"));
      return;
    }

    const delList = target.closest("[data-delete-list]");
    if (delList) {
      const id = delList.getAttribute("data-delete-list");
      writeStorage(
        STORAGE_KEYS.lists,
        getLists().filter((l) => l.id !== id)
      );
      showToast("Ro‘yxat o‘chirildi.");
      openPersonalLibrary("lists");
      return;
    }

    const remFromList = target.closest("[data-remove-from-list]");
    if (remFromList) {
      const [listId, bookId] = remFromList.getAttribute("data-remove-from-list").split(":");
      const lists = getLists().map((l) =>
        l.id === listId ? { ...l, bookIds: l.bookIds.filter((id) => id !== bookId) } : l
      );
      writeStorage(STORAGE_KEYS.lists, lists);
      showToast("Kitob ro‘yxatdan olib tashlandi.");
      openPersonalLibrary("lists");
      return;
    }

    const jumpBm = target.closest("[data-jump-bookmark]");
    if (jumpBm) {
      const [bookId, pageIdx] = jumpBm.getAttribute("data-jump-bookmark").split(":");
      openReader(bookId, Number(pageIdx));
      return;
    }

    const remBm = target.closest("[data-remove-bookmark]");
    if (remBm) {
      const id = remBm.getAttribute("data-remove-bookmark");
      writeStorage(
        STORAGE_KEYS.bookmarks,
        getBookmarks().filter((b) => b.id !== id)
      );
      showToast("Xatcho‘p o‘chirildi.");
      openPersonalLibrary("bookmarks");
      return;
    }

    const navTrigger = target.closest("[data-nav]");
    if (navTrigger) {
      e.preventDefault();
      const nav = navTrigger.getAttribute("data-nav");
      document.getElementById("mobileDrawer").hidden = true;
      document.getElementById("mobileMenuBtn").setAttribute("aria-expanded", "false");
      if (nav === "library") {
        openPersonalLibrary("favorites");
      } else if (nav === "authors") {
        setView("home");
        document.getElementById("mualliflar").scrollIntoView({ behavior: "smooth" });
      } else if (nav === "genres") {
        setView("home");
        document.getElementById("janrlar").scrollIntoView({ behavior: "smooth" });
      } else if (nav === "catalog") {
        setView("home");
        document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
      } else {
        window.location.hash = "#home";
        setView("home");
      }
      return;
    }

    const tocBtn = target.closest("[data-toc-page]");
    if (tocBtn) {
      state.reader.pageIndex = Number(tocBtn.getAttribute("data-toc-page"));
      renderReader();
      return;
    }
  });

  // Keyboard accessibility for cover wrappers
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.hasAttribute("data-open-book")) {
      openBookDetail(e.target.getAttribute("data-open-book"));
    }
    if (e.key === "Escape" && state.reader.open) {
      closeReader();
    }
  });

  // Header dropdowns
  document.querySelectorAll(".nav-dropdown-trigger").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const parent = trigger.closest(".nav-dropdown");
      const wasOpen = parent.classList.contains("is-open");
      document.querySelectorAll(".nav-dropdown.is-open").forEach((d) => {
        d.classList.remove("is-open");
        d.querySelector(".nav-dropdown-trigger")?.setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        parent.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Mobile Menu
  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    const drawer = document.getElementById("mobileDrawer");
    const btn = document.getElementById("mobileMenuBtn");
    drawer.hidden = !drawer.hidden;
    btn.setAttribute("aria-expanded", String(!drawer.hidden));
  });

  // Header Search Focus & Theme Toggle
  document.getElementById("headerSearchBtn").addEventListener("click", () => {
    if (state.view !== "home") setView("home");
    const input = document.getElementById("globalSearchInput");
    input.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => {
      input.focus();
      document.getElementById("searchSuggestions").hidden = false;
      renderSearchSuggestions();
    }, 250);
  });

  document.getElementById("themeToggleBtn").addEventListener("click", toggleTheme);

  // Hero buttons
  document.getElementById("heroExploreBtn").addEventListener("click", () => {
    document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
  });
  document.getElementById("heroLibraryBtn").addEventListener("click", () => {
    openPersonalLibrary("favorites");
  });

  // Search input & form
  const searchInput = document.getElementById("globalSearchInput");
  const clearBtn = document.getElementById("searchClearBtn");
  const sugPanel = document.getElementById("searchSuggestions");

  searchInput.addEventListener("focus", () => {
    sugPanel.hidden = false;
    renderSearchSuggestions();
  });

  searchInput.addEventListener("input", () => {
    state.searchQuery = searchInput.value;
    clearBtn.hidden = !searchInput.value.trim();
    sugPanel.hidden = false;
    renderSearchSuggestions();
    renderCatalog(false);
  });

  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    state.searchQuery = "";
    clearBtn.hidden = true;
    renderSearchSuggestions();
    renderCatalog(false);
    searchInput.focus();
  });

  document.getElementById("heroSearchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    commitSearch(searchInput.value);
  });

  // Sort & Access selects
  document.getElementById("catalogSortSelect").addEventListener("change", (e) => {
    state.activeSort = e.target.value;
    renderCatalog(true);
  });
  document.getElementById("accessFilterSelect").addEventListener("change", (e) => {
    state.activeAccess = e.target.value;
    renderCatalog(true);
  });

  // Reset filters
  const resetAll = () => {
    state.activeCategory = "Barchasi";
    state.activeAccess = "all";
    state.searchQuery = "";
    searchInput.value = "";
    clearBtn.hidden = true;
    document.getElementById("accessFilterSelect").value = "all";
    renderCategoryBar();
    renderCatalog(true);
  };
  document.getElementById("resetFiltersBtn").addEventListener("click", resetAll);
  document.getElementById("emptyResetBtn").addEventListener("click", resetAll);

  // Toggle all authors
  document.getElementById("toggleAllAuthorsBtn").addEventListener("click", () => {
    state.showAllAuthors = !state.showAllAuthors;
    renderAuthorsGrid();
  });

  // Reader Controls
  document.getElementById("readerCloseBtn").addEventListener("click", closeReader);
  document.getElementById("readerPrevBtn").addEventListener("click", () => {
    if (state.reader.pageIndex > 0) {
      state.reader.pageIndex -= 1;
      renderReader();
    }
  });
  document.getElementById("readerNextBtn").addEventListener("click", () => {
    const book = getBookById(state.reader.bookId);
    if (book && state.reader.pageIndex < book.chapters.length - 1) {
      state.reader.pageIndex += 1;
      renderReader();
    }
  });

  document.getElementById("fontDecreaseBtn").addEventListener("click", () => {
    state.reader.fontSize = Math.max(15, state.reader.fontSize - 1);
    writeStorage(STORAGE_KEYS.readerFontSize, state.reader.fontSize);
    renderReader();
  });
  document.getElementById("fontIncreaseBtn").addEventListener("click", () => {
    state.reader.fontSize = Math.min(26, state.reader.fontSize + 1);
    writeStorage(STORAGE_KEYS.readerFontSize, state.reader.fontSize);
    renderReader();
  });

  document.querySelectorAll(".reader-theme-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.reader.theme = btn.getAttribute("data-reader-theme");
      writeStorage(STORAGE_KEYS.readerTheme, state.reader.theme);
      renderReader();
    });
  });

  document.getElementById("readerTocBtn").addEventListener("click", () => {
    const toc = document.getElementById("readerTocPanel");
    toc.hidden = !toc.hidden;
  });
  document.getElementById("readerTocCloseBtn").addEventListener("click", () => {
    document.getElementById("readerTocPanel").hidden = true;
  });

  document.getElementById("readerBookmarkBtn").addEventListener("click", () => {
    const book = getBookById(state.reader.bookId);
    if (!book) return;
    const ch = book.chapters[state.reader.pageIndex];
    const bms = getBookmarks();
    const existingIdx = bms.findIndex(
      (b) => b.bookId === book.id && b.pageIndex === state.reader.pageIndex
    );
    if (existingIdx >= 0) {
      bms.splice(existingIdx, 1);
      showToast("Xatcho‘p olib tashlandi.");
    } else {
      bms.unshift({
        id: `bm-${Date.now()}`,
        bookId: book.id,
        pageIndex: state.reader.pageIndex,
        chapterTitle: ch.title,
        savedAt: new Date().toISOString(),
      });
      showToast("Sahifa xatcho‘pga saqlandi!");
    }
    writeStorage(STORAGE_KEYS.bookmarks, bms);
    renderReader();
  });

  // Back to top visibility
  const backTopBtn = document.getElementById("backToTopBtn");
  window.addEventListener("scroll", () => {
    backTopBtn.hidden = window.scrollY < 420;
  });
  backTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Hash routing
  window.addEventListener("hashchange", handleHashRoute);
}

function handleHashRoute() {
  const hash = window.location.hash;
  if (hash.startsWith("#book=")) {
    const id = hash.replace("#book=", "");
    if (getBookById(id)) {
      openBookDetail(id);
      return;
    }
  } else if (hash.startsWith("#author=")) {
    const id = hash.replace("#author=", "");
    if (AUTHORS.some((a) => a.id === id)) {
      openAuthorDetail(id);
      return;
    }
  } else if (hash === "#library") {
    openPersonalLibrary(state.libraryTab);
    return;
  }
}

/* ==========================================================================
   Bootstrap Application
   ========================================================================== */
function init() {
  initTheme();
  renderHeroShowcase();
  renderCategoryBar();
  renderCuratedShelf();
  renderCatalog(false);
  renderAuthorsGrid();
  bindEvents();
  handleHashRoute();
}

document.addEventListener("DOMContentLoaded", init);
