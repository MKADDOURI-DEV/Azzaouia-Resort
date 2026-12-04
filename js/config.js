/* ==========================================================================
   Hôtel Café & Restaurant Imane Al Khalil — Central configuration
   --------------------------------------------------------------------------
   Contact values marked "À CONFIRMER" come from the client's content pack and
   MUST be replaced by the official data before going live.
   ========================================================================== */

var SITE_CONFIG = {
  HOTEL_NAME: "Hôtel Café & Restaurant Imane Al Khalil",
  WHATSAPP: "212523000000", /* À CONFIRMER — international format, no + or spaces */
  PHONE: "+212523000000", /* À CONFIRMER */
  PHONE_DISPLAY: "+212 5 23 00 00 00", /* À CONFIRMER */
  EMAIL: "contact@imanealkhalil.ma" /* À CONFIRMER */
};

/* ==========================================================================
   Accommodation data (rooms) — tarifs "sur demande" tant que price = null
   ========================================================================== */

var ACCOMMODATIONS = [
  {
    "id": "classique",
    "type": "room",
    "price": null,
    "tag": {
      "fr": "2 personnes",
      "en": "2 guests",
      "ar": "شخصان"
    },
    "name": {
      "fr": "Chambre Classique",
      "en": "Classic Room",
      "ar": "غرفة كلاسيكية"
    },
    "capacity": {
      "fr": "2 personnes",
      "en": "2 guests",
      "ar": "شخصان"
    },
    "short": {
      "fr": "Une chambre simple et lumineuse, avec un lit double et l'essentiel pour un séjour reposant au cœur de la ville.",
      "en": "A simple, bright room with a double bed and everything you need for a restful stay in the heart of town.",
      "ar": "غرفة بسيطة ومشرقة، بسرير مزدوج وفيها ما يلزم لإقامة هادئة في قلب المدينة."
    },
    "long": {
      "fr": "Une chambre simple et lumineuse, avec un lit double et l'essentiel pour un séjour reposant au cœur de la ville.",
      "en": "A simple, bright room with a double bed and everything you need for a restful stay in the heart of town.",
      "ar": "غرفة بسيطة ومشرقة، بسرير مزدوج وفيها ما يلزم لإقامة هادئة في قلب المدينة."
    },
    "rates": {
      "fr": [
        "Lit double",
        "Salle de bain privée",
        "Wi-Fi",
        "Climatisation",
        "Télévision"
      ],
      "en": [
        "Double bed",
        "Private bathroom",
        "Wi-Fi",
        "Air conditioning",
        "Television"
      ],
      "ar": [
        "سرير مزدوج",
        "حمام خاص",
        "واي فاي",
        "تكييف",
        "تلفاز"
      ]
    },
    "notes": {
      "fr": [],
      "en": [],
      "ar": []
    },
    "images": [
      "https://media.base44.com/images/public/6b0052f68edbb049727b9951/92257b824__DSC1945.jpg"
    ],
    "thumbs": [
      "https://media.base44.com/images/public/6b0052f68edbb049727b9951/92257b824__DSC1945.jpg"
    ]
  },
  {
    "id": "twin",
    "type": "room",
    "price": null,
    "tag": {
      "fr": "2 personnes",
      "en": "2 guests",
      "ar": "شخصان"
    },
    "name": {
      "fr": "Chambre Twin",
      "en": "Twin Room",
      "ar": "غرفة بسريرين"
    },
    "capacity": {
      "fr": "2 personnes",
      "en": "2 guests",
      "ar": "شخصان"
    },
    "short": {
      "fr": "Deux lits séparés, une grande baie vitrée et un espace pour poser ses affaires.",
      "en": "Two separate beds, a large window and space to settle in.",
      "ar": "سريران منفصلان ونافذة كبيرة ومساحة لترتيب الأمتعة."
    },
    "long": {
      "fr": "Deux lits séparés, une grande baie vitrée et un espace pour poser ses affaires.",
      "en": "Two separate beds, a large window and space to settle in.",
      "ar": "سريران منفصلان ونافذة كبيرة ومساحة لترتيب الأمتعة."
    },
    "rates": {
      "fr": [
        "Deux lits",
        "Salle de bain privée",
        "Wi-Fi",
        "Climatisation",
        "Télévision"
      ],
      "en": [
        "Two beds",
        "Private bathroom",
        "Wi-Fi",
        "Air conditioning",
        "Television"
      ],
      "ar": [
        "سريران",
        "حمام خاص",
        "واي فاي",
        "تكييف",
        "تلفاز"
      ]
    },
    "notes": {
      "fr": [],
      "en": [],
      "ar": []
    },
    "images": [
      "https://media.base44.com/images/public/6b0052f68edbb049727b9951/3fb7687c4__DSC1995.jpg"
    ],
    "thumbs": [
      "https://media.base44.com/images/public/6b0052f68edbb049727b9951/3fb7687c4__DSC1995.jpg"
    ]
  },
  {
    "id": "triple",
    "type": "room",
    "price": null,
    "tag": {
      "fr": "3 personnes",
      "en": "3 guests",
      "ar": "ثلاثة أشخاص"
    },
    "name": {
      "fr": "Chambre Triple",
      "en": "Triple Room",
      "ar": "غرفة بثلاثة أسرّة"
    },
    "capacity": {
      "fr": "3 personnes",
      "en": "3 guests",
      "ar": "ثلاثة أشخاص"
    },
    "short": {
      "fr": "Trois lits dans une même chambre, pour les amis ou la famille qui voyagent ensemble.",
      "en": "Three beds in one room, for friends or family travelling together.",
      "ar": "ثلاثة أسرّة في غرفة واحدة، للأصدقاء أو العائلة المسافرة معًا."
    },
    "long": {
      "fr": "Trois lits dans une même chambre, pour les amis ou la famille qui voyagent ensemble.",
      "en": "Three beds in one room, for friends or family travelling together.",
      "ar": "ثلاثة أسرّة في غرفة واحدة، للأصدقاء أو العائلة المسافرة معًا."
    },
    "rates": {
      "fr": [
        "Trois lits",
        "Salle de bain privée",
        "Wi-Fi",
        "Climatisation",
        "Télévision"
      ],
      "en": [
        "Three beds",
        "Private bathroom",
        "Wi-Fi",
        "Air conditioning",
        "Television"
      ],
      "ar": [
        "ثلاثة أسرّة",
        "حمام خاص",
        "واي فاي",
        "تكييف",
        "تلفاز"
      ]
    },
    "notes": {
      "fr": [],
      "en": [],
      "ar": []
    },
    "images": [
      "https://media.base44.com/images/public/6b0052f68edbb049727b9951/a36ecb097__DSC1914.jpg"
    ],
    "thumbs": [
      "https://media.base44.com/images/public/6b0052f68edbb049727b9951/a36ecb097__DSC1914.jpg"
    ]
  },
  {
    "id": "familiale",
    "type": "room",
    "price": null,
    "tag": {
      "fr": "4 personnes",
      "en": "4 guests",
      "ar": "أربعة أشخاص"
    },
    "name": {
      "fr": "Chambre Familiale",
      "en": "Family Room",
      "ar": "غرفة عائلية"
    },
    "capacity": {
      "fr": "4 personnes",
      "en": "4 guests",
      "ar": "أربعة أشخاص"
    },
    "short": {
      "fr": "Un lit double et un lit simple, avec armoire et espace de rangement pour toute la famille.",
      "en": "A double bed and a single bed, with a wardrobe and storage space for the whole family.",
      "ar": "سرير مزدوج وسرير مفرد، مع خزانة ومساحة تخزين للعائلة بأكملها."
    },
    "long": {
      "fr": "Un lit double et un lit simple, avec armoire et espace de rangement pour toute la famille.",
      "en": "A double bed and a single bed, with a wardrobe and storage space for the whole family.",
      "ar": "سرير مزدوج وسرير مفرد، مع خزانة ومساحة تخزين للعائلة بأكملها."
    },
    "rates": {
      "fr": [
        "Lit double et lit simple",
        "Salle de bain privée",
        "Wi-Fi",
        "Climatisation",
        "Télévision"
      ],
      "en": [
        "Double and single bed",
        "Private bathroom",
        "Wi-Fi",
        "Air conditioning",
        "Television"
      ],
      "ar": [
        "سرير مزدوج وسرير مفرد",
        "حمام خاص",
        "واي فاي",
        "تكييف",
        "تلفاز"
      ]
    },
    "notes": {
      "fr": [],
      "en": [],
      "ar": []
    },
    "images": [
      "https://media.base44.com/images/public/6b0052f68edbb049727b9951/1aea81af0__DSC1908.jpg"
    ],
    "thumbs": [
      "https://media.base44.com/images/public/6b0052f68edbb049727b9951/1aea81af0__DSC1908.jpg"
    ]
  }
];

/* ==========================================================================
   Reservation helper — every "Réserver" button goes through here.
   Requests are sent to the hotel via WhatsApp (pre-filled message).
   ========================================================================== */

var Reservation = (function () {
  "use strict";

  var MSG = {
    fr: { hello: "Bonjour, je souhaite réserver à l'Hôtel Imane Al Khalil (Béni Mellal).", checkin: "Arrivée", checkout: "Départ", adults: "Adultes", children: "Enfants", room: "Chambre" },
    en: { hello: "Hello, I would like to book at Hotel Imane Al Khalil (Béni Mellal).", checkin: "Check-in", checkout: "Check-out", adults: "Adults", children: "Children", room: "Room" },
    ar: { hello: "مرحبًا، أودّ الحجز في فندق إيمان الخليل (بني ملال).", checkin: "الوصول", checkout: "المغادرة", adults: "البالغون", children: "الأطفال", room: "الغرفة" }
  };

  function isConfigured() {
    return typeof SITE_CONFIG.WHATSAPP === "string" && SITE_CONFIG.WHATSAPP.length > 0;
  }

  function whatsappUrl(text) {
    return "https://wa.me/" + SITE_CONFIG.WHATSAPP + "?text=" + encodeURIComponent(text);
  }

  function roomName(id, lang) {
    for (var i = 0; i < ACCOMMODATIONS.length; i++) {
      if (ACCOMMODATIONS[i].id === id) return ACCOMMODATIONS[i].name[lang] || ACCOMMODATIONS[i].name.fr;
    }
    return "";
  }

  function buildMessage(params) {
    params = params || {};
    var lang = MSG[params.lang] ? params.lang : "fr";
    var m = MSG[lang];
    var lines = [m.hello];
    if (params.checkin) lines.push(m.checkin + " : " + params.checkin);
    if (params.checkout) lines.push(m.checkout + " : " + params.checkout);
    if (params.adults) lines.push(m.adults + " : " + params.adults);
    if (params.children) lines.push(m.children + " : " + params.children);
    if (params.roomType) {
      var n = roomName(params.roomType, lang);
      if (n) lines.push(m.room + " : " + n);
    }
    return lines.join("\n");
  }

  function buildUrl(params) {
    return whatsappUrl(buildMessage(params));
  }

  function open(params) {
    if (!isConfigured()) {
      if (window.showReservationNotice) window.showReservationNotice();
      return false;
    }
    window.open(buildUrl(params), "_blank", "noopener");
    return true;
  }

  function openWhatsApp(text) {
    if (!isConfigured()) return false;
    window.open(whatsappUrl(text), "_blank", "noopener");
    return true;
  }

  return { open: open, openWhatsApp: openWhatsApp, buildUrl: buildUrl, isConfigured: isConfigured };
})();
