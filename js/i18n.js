/* ==========================================================================
   Hôtel Imane Al Khalil — Multilingual system (FR · EN · AR)
   Markup opt-in:
     data-i18n="key"            -> replaces textContent
     data-i18n-html="key"       -> replaces innerHTML
     data-i18n-attr="attr:key"  -> replaces an attribute (several separated by ;)
   ========================================================================== */

var I18N = (function () {
  "use strict";

  var STORAGE_KEY = "imane-lang";
  var DEFAULT_LANG = "fr";

  var LANGS = {
    fr: { label: "FR", name: "Français", dir: "ltr", locale: "fr" },
    en: { label: "EN", name: "English", dir: "ltr", locale: "en" },
    ar: { label: "ع", name: "العربية", dir: "rtl", locale: "ar" }
  };

  var DICT = {
    fr: {
      /* Nav */
      "nav.home": "Accueil",
      "nav.accommodation": "Hébergement",
      "nav.services": "Services",
      "nav.gallery": "Galerie",
      "nav.about": "À Propos",
      "nav.location": "Localisation",
      "nav.contact": "Contact",
      "nav.menuLabel": "Ouvrir le menu",
      "nav.themeLabel": "Basculer le mode sombre",
      "nav.langLabel": "Changer de langue",

      /* Global actions */
      "cta.book": "Réserver",
      "cta.discover": "Découvrir",
      "cta.viewRooms": "Voir les chambres",
      "cta.quote": "Demander un devis",
      "cta.close": "Fermer",
      "cta.prev": "Image précédente",
      "cta.next": "Image suivante",
      "cta.backTop": "Revenir en haut",

      /* Loader / hero */
      "loader.text": "Imane Al Khalil",
      "acc.onRequest": "Sur demande",
      "srv.note": "D'autres prestations sont en cours de confirmation. Contactez-nous pour connaître les services disponibles pendant votre séjour.",
      "gal.bathrooms": "Salles de bain",
      "ctc.whatsapp": "WhatsApp",
      "srv.g1": "Accueil & réception",
      "srv.g1d": "Accueil et réception des clients",
      "srv.g2": "Hébergement",
      "srv.g2d": "Chambres pour voyageurs et familles",
      "srv.g3": "Restauration",
      "srv.g3d": "Restaurant sur place",
      "srv.g4": "Espaces communs",
      "srv.g4d": "Espace café",
      "gal.c1": "Chambre avec lit double",
      "gal.c2": "Chambre à deux lits",
      "gal.c3": "Chambre à trois lits",
      "gal.c4": "Chambre familiale, lit double et lit simple",
      "gal.c5": "Chambre avec vue",
      "gal.c6": "Chambre à deux lits, côté fenêtre",
      "gal.c7": "Chambre lumineuse, deux lits",
      "gal.c8": "Chambre simple",
      "gal.c9": "Chambre double, vue sur la ville",
      "gal.c10": "Le balcon",
      "gal.c11": "Le coin coiffeuse",
      "gal.c12": "Salle de bain, meuble en bois",
      "gal.c13": "La douche",
      "gal.c14": "Salle de bain avec vasque",
      "gal.c15": "Le miroir rétroéclairé",
      "gal.c16": "Salle de bain, tons beige",
      "gal.c17": "Salle de bain avec fenêtre",
      "gal.c18": "Le lavabo",
      "gal.c19": "Salle de bain carrelée",
      "hero.eyebrow": "Hôtel · Café · Restaurant",
      "hero.title": "L'art de recevoir, au cœur de Béni Mellal",
      "hero.slogan": "Hôtel, café et restaurant : un lieu pensé pour le repos, la table et la découverte du Maroc.",
      "hero.scroll": "Défiler",

      /* Hero booking card */
      "booking.title": "Réservez votre séjour",
      "booking.checkin": "Arrivée",
      "booking.checkout": "Départ",
      "booking.adults": "Adultes",
      "booking.children": "Enfants",
      "booking.agesLabel": "Âge des enfants",
      "booking.childAge": "Âge Enfant",
      "booking.summaryTitle": "Résumé de la réservation",
      "booking.ages": "Âges",
      "booking.errDates": "Merci de sélectionner vos dates d'arrivée et de départ.",
      "booking.errOrder": "La date de départ doit être postérieure à la date d'arrivée.",
      "booking.opening": "Ouverture de WhatsApp…",
      "booking.notConfigured": "Merci de nous contacter par téléphone.",
      "booking.adultOne": "1 Adulte",
      "booking.adultMany": "Adultes",
      "booking.childZero": "0 Enfant",
      "booking.childOne": "1 Enfant",
      "booking.childMany": "Enfants",
      "booking.ageUnder1": "Moins d'1 an",
      "booking.yearOne": "an",
      "booking.yearMany": "ans",

      /* Accommodation */
      "acc.eyebrow": "Hébergement",
      "acc.title": "Nos chambres",
      "acc.sub": "Des chambres pensées pour le repos, avec l'essentiel et rien de plus.",
      "acc.note": "Les catégories, capacités, équipements et tarifs présentés ci-dessous sont indicatifs et seront confirmés par l'établissement. Les réservations se font par téléphone, WhatsApp ou via le formulaire de contact.",
      "acc.from": "Tarif",
      "acc.perNight": "/ nuit",
      "acc.capacity": "Capacité",
      "acc.rates": "Équipements",
      "acc.goodToKnow": "Bon à savoir",
      "acc.gallery": "Galerie",

      /* Services */
      "srv.eyebrow": "Services & équipements",
      "srv.title": "Ce que nous proposons",
      "srv.sub": "Les prestations confirmées de l'établissement, présentées sans surenchère.",

      /* Gallery */
      "gal.eyebrow": "Galerie",
      "gal.title": "L'hôtel en images",
      "gal.sub": "Parcourez les lieux, les chambres, la table et les espaces communs.",
      "gal.all": "Tout",
      "gal.rooms": "Chambres",

      /* About */
      "abt.eyebrow": "Notre hôtel",
      "abt.title": "Un lieu, une manière de recevoir",
      "abt.p1": "À Béni Mellal, l'Hôtel Café & Restaurant Imane Al Khalil réunit sous un même toit l'hébergement, la table et le café. Un lieu simple et soigné, pour les voyageurs qui traversent la région comme pour ceux qui y vivent.",
      "abt.p2": "Les murs de terre claire, les boiseries et la lumière des après-midi composent un cadre paisible. Nous avons voulu un espace qui laisse la place à l'essentiel : le repos, la conversation et la table.",
      "abt.f1": "Un accueil attentif",
      "abt.f2": "La table sur place",
      "abt.f3": "Au départ de la région",
      "abt.stat1": "Catégories de chambres",
      "abt.stat2": "Services confirmés",

      /* Testimonials */

      /* Location */
      "loc.eyebrow": "Nous Trouver",
      "loc.title": "Notre Localisation",
      "loc.sub": "Entre la source, la plaine de Tadla et les premières pentes du Moyen Atlas, la ville est une base idéale pour rayonner.",
      "loc.address": "Adresse",
      "loc.addressVal": "Avenue Mohammed V, 23000 Béni Mellal, Maroc",
      "loc.region": "Région",
      "loc.regionVal": "Béni Mellal-Khénifra",
      "loc.desk": "Horaires",
      "loc.deskVal": "Horaires communiqués sur demande.",
      "loc.nearby": "À Proximité",
      "loc.nearbyVal": "Aïn Asserdoun · Kasbah Ras El Aïn · Les montagnes du Moyen Atlas",
      "loc.mapTitle": "Carte : Hôtel Imane Al Khalil, Béni Mellal",
      /* Contact */
      "ctc.eyebrow": "Contact & réservation",
      "ctc.title": "Écrivez-nous",
      "ctc.sub": "Une question, une disponibilité, une demande particulière : nous vous répondons directement.",
      "ctc.phone": "Téléphone",
      "ctc.email": "E-mail",
      "ctc.address": "Adresse",
      "ctc.desk": "Horaires",
      "ctc.payment": "Modes de paiement",
      "ctc.paymentVal": "Espèces, virement bancaire, chèque",
      "ctc.formTitle": "Demande de réservation",
      "ctc.formSub": "Renseignez vos dates et vos coordonnées. Votre demande part par WhatsApp ou par e-mail.",
      "ctc.name": "Nom et prénom",
      "ctc.message": "Message",
      "ctc.send": "Envoyer par WhatsApp",
      "ctc.errFields": "Merci de renseigner votre nom et votre email.",
      "ctc.errEmail": "Merci de saisir une adresse email valide.",
      "ctc.ok": "Merci ! WhatsApp s'ouvre avec votre message : il suffit de l'envoyer.",
      /* Footer */
      "ftr.tagline": "Hôtel, café et restaurant au cœur de Béni Mellal.",
      "ftr.quick": "Navigation",
      "ftr.services": "Services",
      "ftr.contact": "Contact",
      "ftr.rights": "Imane Al Khalil. Tous droits réservés.",
    },

    en: {
      "nav.home": "Home",
      "nav.accommodation": "Accommodation",
      "nav.services": "Services",
      "nav.gallery": "Gallery",
      "nav.about": "About",
      "nav.location": "Location",
      "nav.contact": "Contact",
      "nav.menuLabel": "Open menu",
      "nav.themeLabel": "Toggle dark mode",
      "nav.langLabel": "Change language",

      "cta.book": "Book Now",
      "cta.discover": "Discover",
      "cta.viewRooms": "View rooms",
      "cta.quote": "Request a quote",
      "cta.close": "Close",
      "cta.prev": "Previous image",
      "cta.next": "Next image",
      "cta.backTop": "Back to top",

      "loader.text": "Imane Al Khalil",
      "acc.onRequest": "On request",
      "srv.note": "More services are being confirmed. Contact us to find out what is available during your stay.",
      "gal.bathrooms": "Bathrooms",
      "ctc.whatsapp": "WhatsApp",
      "srv.g1": "Welcome & reception",
      "srv.g1d": "Guest welcome and reception",
      "srv.g2": "Accommodation",
      "srv.g2d": "Rooms for travellers and families",
      "srv.g3": "Dining",
      "srv.g3d": "Restaurant on site",
      "srv.g4": "Shared spaces",
      "srv.g4d": "Café area",
      "gal.c1": "Room with a double bed",
      "gal.c2": "Twin room",
      "gal.c3": "Triple room",
      "gal.c4": "Family room, double and single bed",
      "gal.c5": "Room with a view",
      "gal.c6": "Twin room by the window",
      "gal.c7": "Bright twin room",
      "gal.c8": "Single room",
      "gal.c9": "Double room, city view",
      "gal.c10": "The balcony",
      "gal.c11": "The dressing corner",
      "gal.c12": "Bathroom with wooden vanity",
      "gal.c13": "The shower",
      "gal.c14": "Bathroom with washbasin",
      "gal.c15": "The backlit mirror",
      "gal.c16": "Bathroom in beige tones",
      "gal.c17": "Bathroom with window",
      "gal.c18": "The washbasin",
      "gal.c19": "Tiled bathroom",
      "hero.eyebrow": "Hotel · Café · Restaurant",
      "hero.title": "The art of welcome, in the heart of Béni Mellal",
      "hero.slogan": "Hotel, café and restaurant: a place made for rest, for the table and for discovering Morocco.",
      "hero.scroll": "Scroll",

      "booking.title": "Book your stay",
      "booking.checkin": "Check-in",
      "booking.checkout": "Check-out",
      "booking.adults": "Adults",
      "booking.children": "Children",
      "booking.agesLabel": "Children's ages",
      "booking.childAge": "Child age",
      "booking.summaryTitle": "Booking summary",
      "booking.ages": "Ages",
      "booking.errDates": "Please select your check-in and check-out dates.",
      "booking.errOrder": "The check-out date must be after the check-in date.",
      "booking.opening": "Opening WhatsApp…",
      "booking.notConfigured": "Please contact us by phone.",
      "booking.adultOne": "1 Adult",
      "booking.adultMany": "Adults",
      "booking.childZero": "0 Children",
      "booking.childOne": "1 Child",
      "booking.childMany": "Children",
      "booking.ageUnder1": "Under 1 year",
      "booking.yearOne": "year",
      "booking.yearMany": "years",

      "acc.eyebrow": "Accommodation",
      "acc.title": "Our rooms",
      "acc.sub": "Rooms made for rest, with the essentials and nothing more.",
      "acc.note": "The categories, capacities, amenities and rates below are indicative and will be confirmed by the hotel. Bookings are made by phone, WhatsApp or through the contact form.",
      "acc.from": "Rate",
      "acc.perNight": "/ night",
      "acc.capacity": "Capacity",
      "acc.rates": "Amenities",
      "acc.goodToKnow": "Good to know",
      "acc.gallery": "Gallery",


      "srv.eyebrow": "Services & facilities",
      "srv.title": "What we offer",
      "srv.sub": "The hotel's confirmed services, presented without exaggeration.",

      "gal.eyebrow": "Gallery",
      "gal.title": "The hotel in pictures",
      "gal.sub": "Browse the spaces, the rooms, the table and the shared areas.",
      "gal.all": "All",
      "gal.rooms": "Rooms",

      "abt.eyebrow": "Our hotel",
      "abt.title": "A place, a way of welcoming",
      "abt.p1": "In Béni Mellal, Hôtel Café & Restaurant Imane Al Khalil brings accommodation, the table and the café under one roof. A simple, carefully kept place, for travellers passing through the region and for those who live here.",
      "abt.p2": "Pale earth walls, woodwork and afternoon light make a calm setting. We wanted a space that leaves room for the essentials: rest, conversation and the table.",
      "abt.f1": "An attentive welcome",
      "abt.f2": "Dining on site",
      "abt.f3": "A base for the region",
      "abt.stat1": "Room categories",
      "abt.stat2": "Confirmed services",

      "loc.eyebrow": "Find Us",
      "loc.title": "Our Location",
      "loc.sub": "Between the spring, the Tadla plain and the first slopes of the Middle Atlas, the town is an ideal base for exploring.",
      "loc.address": "Address",
      "loc.addressVal": "Avenue Mohammed V, 23000 Béni Mellal, Morocco",
      "loc.region": "Region",
      "loc.regionVal": "Béni Mellal-Khénifra",
      "loc.desk": "Opening hours",
      "loc.deskVal": "Opening hours available on request.",
      "loc.nearby": "Nearby",
      "loc.nearbyVal": "Aïn Asserdoun · Kasbah Ras El Aïn · The Middle Atlas mountains",
      "loc.mapTitle": "Map: Hotel Imane Al Khalil, Béni Mellal",
      "ctc.eyebrow": "Contact & booking",
      "ctc.title": "Write to us",
      "ctc.sub": "A question, availability, a special request: we reply to you directly.",
      "ctc.phone": "Phone",
      "ctc.email": "Email",
      "ctc.address": "Address",
      "ctc.desk": "Opening hours",
      "ctc.payment": "Payment methods",
      "ctc.paymentVal": "Cash, bank transfer, cheque",
      "ctc.formTitle": "Booking request",
      "ctc.formSub": "Give us your dates and contact details. Your request is sent by WhatsApp or email.",
      "ctc.name": "Full name",
      "ctc.message": "Message",
      "ctc.send": "Send via WhatsApp",
      "ctc.errFields": "Please enter your name and email.",
      "ctc.errEmail": "Please enter a valid email address.",
      "ctc.ok": "Thank you! WhatsApp is opening with your message: just send it.",
      "ftr.tagline": "Hotel, café and restaurant in the heart of Béni Mellal.",
      "ftr.quick": "Navigation",
      "ftr.services": "Services",
      "ftr.contact": "Contact",
      "ftr.rights": "Imane Al Khalil. All rights reserved.",
    },

    ar: {
      "nav.home": "الرئيسية",
      "nav.accommodation": "الإقامة",
      "nav.services": "الخدمات",
      "nav.gallery": "معرض الصور",
      "nav.about": "من نحن",
      "nav.location": "الموقع",
      "nav.contact": "اتصل بنا",
      "nav.menuLabel": "فتح القائمة",
      "nav.themeLabel": "تبديل الوضع الليلي",
      "nav.langLabel": "تغيير اللغة",

      "cta.book": "احجز الآن",
      "cta.discover": "اكتشف",
      "cta.viewRooms": "شاهد الغرف",
      "cta.quote": "اطلب عرض سعر",
      "cta.close": "إغلاق",
      "cta.prev": "الصورة السابقة",
      "cta.next": "الصورة التالية",
      "cta.backTop": "العودة إلى الأعلى",

      "loader.text": "إيمان الخليل",
      "acc.onRequest": "حسب الطلب",
      "srv.note": "هناك خدمات أخرى قيد التأكيد. اتصل بنا لمعرفة الخدمات المتوفرة خلال إقامتك.",
      "gal.bathrooms": "الحمّامات",
      "ctc.whatsapp": "واتساب",
      "srv.g1": "الاستقبال والترحيب",
      "srv.g1d": "استقبال الضيوف",
      "srv.g2": "الإقامة",
      "srv.g2d": "غرف للمسافرين والعائلات",
      "srv.g3": "المطعم",
      "srv.g3d": "مطعم في المكان",
      "srv.g4": "الفضاءات المشتركة",
      "srv.g4d": "فضاء المقهى",
      "gal.c1": "غرفة بسرير مزدوج",
      "gal.c2": "غرفة بسريرين",
      "gal.c3": "غرفة بثلاثة أسرّة",
      "gal.c4": "غرفة عائلية بسرير مزدوج وسرير مفرد",
      "gal.c5": "غرفة بإطلالة",
      "gal.c6": "غرفة بسريرين قرب النافذة",
      "gal.c7": "غرفة مضيئة بسريرين",
      "gal.c8": "غرفة مفردة",
      "gal.c9": "غرفة مزدوجة بإطلالة على المدينة",
      "gal.c10": "الشرفة",
      "gal.c11": "زاوية التسريح",
      "gal.c12": "حمام بخزانة خشبية",
      "gal.c13": "الدش",
      "gal.c14": "حمام بمغسلة",
      "gal.c15": "المرآة المضاءة",
      "gal.c16": "حمام بدرجات البيج",
      "gal.c17": "حمام بنافذة",
      "gal.c18": "المغسلة",
      "gal.c19": "حمام مبلّط",
      "hero.eyebrow": "فندق · مقهى · مطعم",
      "hero.title": "فنّ الاستقبال في قلب بني ملال",
      "hero.slogan": "فندق ومقهى ومطعم: مكان للراحة، للمائدة، واكتشاف المغرب.",
      "hero.scroll": "اسحب للأسفل",

      "booking.title": "احجز إقامتك",
      "booking.checkin": "تاريخ الوصول",
      "booking.checkout": "تاريخ المغادرة",
      "booking.adults": "البالغون",
      "booking.children": "الأطفال",
      "booking.agesLabel": "أعمار الأطفال",
      "booking.childAge": "عمر الطفل",
      "booking.summaryTitle": "ملخص الحجز",
      "booking.ages": "الأعمار",
      "booking.errDates": "يرجى تحديد تاريخي الوصول والمغادرة.",
      "booking.errOrder": "يجب أن يكون تاريخ المغادرة بعد تاريخ الوصول.",
      "booking.opening": "جارٍ فتح واتساب…",
      "booking.notConfigured": "يرجى الاتصال بنا هاتفيًا.",
      "booking.adultOne": "بالغ واحد",
      "booking.adultMany": "بالغين",
      "booking.childZero": "بدون أطفال",
      "booking.childOne": "طفل واحد",
      "booking.childMany": "أطفال",
      "booking.ageUnder1": "أقل من سنة",
      "booking.yearOne": "سنة",
      "booking.yearMany": "سنوات",

      "acc.eyebrow": "الإقامة",
      "acc.title": "غرفنا",
      "acc.sub": "غرف مصممة للراحة، فيها الأساسي ولا شيء زائد.",
      "acc.note": "الفئات والسعات والتجهيزات والأسعار أدناه إرشادية وسيؤكّدها الفندق. تُنجَز الحجوزات هاتفيًا أو عبر واتساب أو من خلال استمارة الاتصال.",
      "acc.from": "السعر",
      "acc.perNight": "/ الليلة",
      "acc.capacity": "السعة",
      "acc.rates": "التجهيزات",
      "acc.goodToKnow": "معلومات مفيدة",
      "acc.gallery": "الصور",


      "srv.eyebrow": "الخدمات والتجهيزات",
      "srv.title": "ما نقدّمه",
      "srv.sub": "الخدمات المؤكدة في الفندق، معروضة دون مبالغة.",

      "gal.eyebrow": "المعرض",
      "gal.title": "الفندق بالصور",
      "gal.sub": "تجوّل في المكان والغرف والمائدة والفضاءات المشتركة.",
      "gal.all": "الكل",
      "gal.rooms": "الغرف",

      "abt.eyebrow": "فندقنا",
      "abt.title": "مكان، وطريقة في الاستقبال",
      "abt.p1": "في بني ملال، يجمع فندق ومقهى ومطعم إيمان الخليل الإقامة والمائدة والمقهى تحت سقف واحد. مكان بسيط وعناية دقيقة، للمسافرين العابرين بالمنطقة ولمن يسكنونها.",
      "abt.p2": "جدران بلون التراب الفاتح، وأخشاب، وضوء العصر، تصنع إطارًا هادئًا. أردنا مكانًا يترك المساحة للأساسي: الراحة والحديث والمائدة.",
      "abt.f1": "استقبال منتبه",
      "abt.f2": "المائدة في المكان",
      "abt.f3": "نقطة انطلاق للمنطقة",
      "abt.stat1": "فئات الغرف",
      "abt.stat2": "خدمات مؤكدة",

      "loc.eyebrow": "كيف تصل إلينا",
      "loc.title": "موقعنا",
      "loc.sub": "بين النبع وسهل تادلة وأول سفوح الأطلس المتوسط، تشكّل المدينة قاعدة مثالية للتنقل.",
      "loc.address": "العنوان",
      "loc.addressVal": "شارع محمد الخامس، 23000 بني ملال، المغرب",
      "loc.region": "الجهة",
      "loc.regionVal": "بني ملال-خنيفرة",
      "loc.desk": "المواعيد",
      "loc.deskVal": "المواعيد تُقدَّم عند الطلب.",
      "loc.nearby": "بالقرب منا",
      "loc.nearbyVal": "عين أسردون · قصبة رأس العين · جبال الأطلس المتوسط",
      "loc.mapTitle": "خريطة: فندق إيمان الخليل، بني ملال",
      "ctc.eyebrow": "الاتصال والحجز",
      "ctc.title": "اكتب إلينا",
      "ctc.sub": "سؤال، أو توفّر، أو طلب خاص: نردّ عليك مباشرة.",
      "ctc.phone": "الهاتف",
      "ctc.email": "البريد الإلكتروني",
      "ctc.address": "العنوان",
      "ctc.desk": "المواعيد",
      "ctc.payment": "وسائل الأداء",
      "ctc.paymentVal": "نقدًا، تحويل بنكي، شيك",
      "ctc.formTitle": "طلب حجز",
      "ctc.formSub": "اذكر تواريخك ومعلومات التواصل. يُرسَل طلبك عبر واتساب أو البريد الإلكتروني.",
      "ctc.name": "الاسم الكامل",
      "ctc.message": "الرسالة",
      "ctc.send": "إرسال عبر واتساب",
      "ctc.errFields": "يرجى إدخال الاسم والبريد الإلكتروني.",
      "ctc.errEmail": "يرجى إدخال بريد إلكتروني صالح.",
      "ctc.ok": "شكرًا! سيُفتح واتساب برسالتك، يكفي إرسالها.",
      "ftr.tagline": "فندق ومقهى ومطعم في قلب بني ملال.",
      "ftr.quick": "التنقل",
      "ftr.services": "الخدمات",
      "ftr.contact": "اتصل بنا",
      "ftr.rights": "إيمان الخليل. جميع الحقوق محفوظة.",
    }
  };

  var current = DEFAULT_LANG;
  var listeners = [];

  function t(key, lang) {
    var l = lang || current;
    var table = DICT[l] || DICT[DEFAULT_LANG];
    if (Object.prototype.hasOwnProperty.call(table, key)) return table[key];
    if (Object.prototype.hasOwnProperty.call(DICT[DEFAULT_LANG], key)) return DICT[DEFAULT_LANG][key];
    return key;
  }

  /* Pick a translated value out of a data object such as { fr, en, ar } */
  function pick(obj) {
    if (!obj) return "";
    return obj[current] || obj[DEFAULT_LANG] || "";
  }

  /* Set to true to also honour the visitor's browser language on a first
     visit. French stays the site default when this is false. */
  var AUTO_DETECT_BROWSER_LANG = false;

  function detect() {
    /* 1. an explicit choice always wins, and carries across pages */
    var stored = null;
    try {
      stored = localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      stored = null;
    }
    if (stored && LANGS[stored]) return stored;

    /* 2. ?lang=en in the URL, useful for campaign links */
    var fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (fromUrl && LANGS[fromUrl]) return fromUrl;

    /* 3. browser language, when enabled */
    if (AUTO_DETECT_BROWSER_LANG) {
      var nav = (navigator.language || "").slice(0, 2).toLowerCase();
      if (LANGS[nav]) return nav;
    }

    return DEFAULT_LANG;
  }

  function applyToDom(root) {
    var scope = root || document;

    scope.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });

    scope.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = t(el.getAttribute("data-i18n-html"));
    });

    scope.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (rule) {
        var parts = rule.split(":");
        if (parts.length !== 2) return;
        el.setAttribute(parts[0].trim(), t(parts[1].trim()));
      });
    });
  }

  /* Change language without reloading the page. */
  function set(lang) {
    if (!LANGS[lang]) lang = DEFAULT_LANG;
    current = lang;

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* private browsing — the language still applies for this session */
    }

    var html = document.documentElement;
    html.setAttribute("lang", lang);
    html.setAttribute("dir", LANGS[lang].dir);
    html.setAttribute("data-lang", lang);

    applyToDom();
    listeners.forEach(function (fn) {
      fn(lang);
    });
  }

  function onChange(fn) {
    listeners.push(fn);
  }

  function get() {
    return current;
  }

  function dir() {
    return LANGS[current].dir;
  }

  return {
    LANGS: LANGS,
    t: t,
    pick: pick,
    set: set,
    get: get,
    dir: dir,
    detect: detect,
    onChange: onChange,
    applyToDom: applyToDom
  };
})();
