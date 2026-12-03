import { Leaf, Drumstick, Sun, Snowflake } from "lucide-react";

const PACK = {
  peas: "/media/PeasD.png",
  chaap: "/media/ChaapD.png",
  corn: "/media/CornD.png",
};

const products = [
  {
    id: "frozen-peas",
    name: "Frozen Green Peas",
    tag: "Hero Product",
    desc: "100% natural, naturally green and sweet — sourced from our trusted farmer network. Preservatives Free, uniform size.",

    icon: Leaf,

    img: PACK.peas,
    heroImage: PACK.peas,
    alt: "Mr. Frozen Frozen Green Peas Pack",

    kind: "pack",

    badges: [
      "100% Natural",
      "Preservatives Free",
      "Uniform Size",
    ],

    packs: ["200 g", "500 g", "1 kg", "5 kg"],

    size: "lg",

    seo: {
      title: "Frozen Green Peas | Mr. Frozen | Shree Laxmi Frozen Foods",
      description:
        "Premium IQF Frozen Green Peas from Shree Laxmi Frozen Foods under the Mr. Frozen brand. Available in retail and bulk packs for distributors, retailers and exporters.",
      keywords: [
        "Frozen Green Peas",
        "IQF Green Peas",
        "Frozen Peas",
        "Frozen Vegetables",
        "Green Peas Manufacturer",
        "Frozen Food Manufacturer",
        "Mr. Frozen",
        "Shree Laxmi Frozen Foods",
      ],
      canonical: "https://www.shreelaxmifrozenfoods.com/products/frozen-peas",
    },
  },

  {
    id: "american-sweet-corn",
    name: "American Sweet Corn",
    tag: "Sweet & Juicy",
    desc: "Bright, plump sweet corn kernels with natural sweetness locked in. No Added Colour. Preservatives Free. Just farm-fresh corn.",

    icon: Sun,

    img: PACK.corn,
    heroImage: PACK.corn,
    alt: "Mr. Frozen American Sweet Corn Pack",

    kind: "pack",

    badges: [
      "No Added Colour",
      "Preservatives Free",
      "Super Tasty",
    ],

    packs: ["500 g", "1 kg"],

    size: "md",

    seo: {
      title: "American Sweet Corn | Mr. Frozen | Shree Laxmi Frozen Foods",
      description:
        "Premium American Sweet Corn from Shree Laxmi Frozen Foods under the Mr. Frozen brand. Available in retail and bulk packs for distributors, retailers and exporters.",
      keywords: [
        "American Sweet Corn",
        "Frozen Sweet Corn",
        "Sweet Corn",
        "Frozen Corn",
        "IQF Sweet Corn",
        "Mr. Frozen",
        "Shree Laxmi Frozen Foods",
      ],
      canonical: "https://www.shreelaxmifrozenfoods.com/products/american-sweet-corn",
    },
  },

  {
    id: "frozen-soya-chaap",
    name: "Frozen Veg Soya Chaap",
    tag: "Signature",
    desc: "Protein-rich, pure soya. No Added Colour. Super-soft, restaurant-grade — perfected over years of recipe refinement.",

    icon: Drumstick,

    img: PACK.chaap,
    heroImage: PACK.chaap,
    alt: "Mr. Frozen Frozen Veg Soya Chaap Pack",

    kind: "pack",

    badges: [
      "No Added Colour",
      "Protein Rich",
      "100% Vegetarian",
    ],

    packs: ["500 g"],

    size: "md",

    seo: {
      title: "Frozen Veg Soya Chaap | Mr. Frozen | Shree Laxmi Frozen Foods",
      description:
        "Premium Frozen Veg Soya Chaap from Shree Laxmi Frozen Foods under the Mr. Frozen brand. Available in retail and bulk packs for distributors, retailers and exporters.",
      keywords: [
        "Frozen Veg Soya Chaap",
        "Soya Chaap",
        "Frozen Chaap",
        "Protein Rich Chaap",
        "Vegetarian Chaap",
        "Mr. Frozen",
        "Shree Laxmi Frozen Foods",
      ],
      canonical: "https://www.shreelaxmifrozenfoods.com/products/frozen-soya-chaap",
    },
  },

  {
    id: "carrots",
    name: "Carrots",
    titleOffset: "mt-12",
    tag: "Farm-Fresh IQF",
    desc: "Diced carrots — graded for size and sweetness, blanched and IQF-frozen straight from the field.",

    icon: Snowflake,

    img: "/media/carrots.jpg",
    heroImage: "/media/carrots.jpg",
    alt: "Premium IQF Frozen Carrots by Mr. Frozen",

    kind: "image",

    badges: [
      "A-Grade",
      "Uniform Dice",
    ],

    size: "sm",

    seo: {
      title: "Frozen Carrots | Mr. Frozen | Shree Laxmi Frozen Foods",
      description:
        "Premium IQF Frozen Carrots processed for freshness, colour and consistent quality for retail, horeca and export.",
      keywords: [
        "Frozen Carrots",
        "IQF Carrots",
        "Frozen Vegetables",
        "Diced Carrots",
        "Carrot Manufacturer",
        "Mr. Frozen",
        "Shree Laxmi Frozen Foods",
      ],
      canonical: "https://www.shreelaxmifrozenfoods.com/products/carrots",
    },
  },

  {
    id: "cauliflower",
    name: "Cauliflower",
    tag: "Snow-White Florets",
    desc: "Hand-cut, snow-white florets — sized, blanched and quick-frozen at peak. No chemicals, no whitening agents.",

    icon: Snowflake,

    img: "/media/cauliflower.jpg",
    heroImage: "/media/cauliflower.jpg",
    alt: "Premium IQF Frozen Cauliflower by Mr. Frozen",

    kind: "image",

    badges: [
      "A-Grade",
      "No Chemicals",
    ],

    size: "sm",

    seo: {
      title: "Frozen Cauliflower | Mr. Frozen | Shree Laxmi Frozen Foods",
      description:
        "Premium IQF Frozen Cauliflower processed for freshness, natural taste and consistent quality for retail, horeca and export.",
      keywords: [
        "Frozen Cauliflower",
        "IQF Cauliflower",
        "Cauliflower Florets",
        "Frozen Vegetables",
        "Cauliflower Manufacturer",
        "Mr. Frozen",
        "Shree Laxmi Frozen Foods",
      ],
      canonical: "https://www.shreelaxmifrozenfoods.com/products/cauliflower",
    },
  },

  {
    id: "french-beans",
    name: "French Beans",
    tag: "Crisp & Tender",
    desc: "Young, stringless green beans — trimmed, uniformly cut, blanched and IQF-frozen to lock in natural crunch and colour.",

    icon: Snowflake,

    img: "/media/FrenchBeansD.png",
    heroImage: "/media/FrenchBeansD.png",
    alt: "Premium IQF Frozen French Beans by Mr. Frozen",

    kind: "image",

    badges: [
      "A-Grade",
      "Uniform Cut",
    ],

    size: "sm",

    seo: {
      title: "Frozen French Beans | Mr. Frozen | Shree Laxmi Frozen Foods",
      description:
        "Premium IQF Frozen French Beans processed for natural crunch, vibrant colour and consistent quality for retail, horeca and export.",
      keywords: [
        "Frozen French Beans",
        "IQF French Beans",
        "Frozen Green Beans",
        "Frozen Vegetables",
        "French Beans Manufacturer",
        "Mr. Frozen",
        "Shree Laxmi Frozen Foods",
      ],
      canonical: "https://www.shreelaxmifrozenfoods.com/products/french-beans",
    },
  },

  {
    id: "mix-veg",
    name: "Mix Veg",
    tag: "Balanced Blend",
    desc: "A clean, ready-to-cook IQF medley of farm-fresh vegetables — graded for uniform size, vibrant colour and natural taste.",

    icon: Snowflake,

    img: "/media/MixVegD.JPG",
    heroImage: "/media/MixVegD.JPG",
    alt: "Premium IQF Frozen Mix Veg by Mr. Frozen",

    kind: "image",

    badges: [
      "100% Natural",
      "Ready to Cook",
    ],

    size: "sm",

    seo: {
      title: "Frozen Mix Veg | Mr. Frozen | Shree Laxmi Frozen Foods",
      description:
        "Premium IQF Frozen Mixed Vegetables from Shree Laxmi Frozen Foods under the Mr. Frozen brand for retail, horeca and export.",
      keywords: [
        "Frozen Mix Veg",
        "IQF Mixed Vegetables",
        "Frozen Vegetables",
        "Mix Veg Manufacturer",
        "Mr. Frozen",
        "Shree Laxmi Frozen Foods",
      ],
      canonical: "https://www.shreelaxmifrozenfoods.com/products/mix-veg",
    },
  },

  {
    id: "french-fries",
    name: "French Fries",
    tag: "Golden & Crispy",
    desc: "Classic straight-cut fries crafted from high-solid potatoes — crisp golden exterior, fluffy inside, built for consistent frying.",

    icon: Snowflake,

    img: "/media/FrenchFriesD.png",
    heroImage: "/media/FrenchFriesD.png",
    alt: "Premium Frozen French Fries by Mr. Frozen",

    kind: "image",

    badges: [
      "Crispy Finish",
      "HoReCa Grade",
    ],

    size: "sm",

    seo: {
      title: "Frozen French Fries | Mr. Frozen | Shree Laxmi Frozen Foods",
      description:
        "Premium Frozen French Fries from Shree Laxmi Frozen Foods under the Mr. Frozen brand. Consistent crispness for retail, horeca and export.",
      keywords: [
        "Frozen French Fries",
        "French Fries",
        "Potato Fries",
        "HoReCa French Fries",
        "Frozen Snacks",
        "Mr. Frozen",
        "Shree Laxmi Frozen Foods",
      ],
      canonical: "https://www.shreelaxmifrozenfoods.com/products/french-fries",
    },
  },

  {
    id: "potato-wedges",
    name: "Potato Wedges",
    tag: "Hearty Cut",
    desc: "Thick-cut potato wedges with a crisp bite and soft, flavourful centre — quick to cook and ideal for foodservice and retail.",

    icon: Snowflake,

    img: "/media/PotatoWedgesD.png",
    heroImage: "/media/PotatoWedgesD.png",
    alt: "Premium Frozen Potato Wedges by Mr. Frozen",

    kind: "image",

    badges: [
      "Thick Cut",
      "Quick Fry",
    ],

    size: "sm",

    seo: {
      title: "Frozen Potato Wedges | Mr. Frozen | Shree Laxmi Frozen Foods",
      description:
        "Premium Frozen Potato Wedges from Shree Laxmi Frozen Foods under the Mr. Frozen brand for retail, horeca and export.",
      keywords: [
        "Frozen Potato Wedges",
        "Potato Wedges",
        "Frozen Potato Snacks",
        "HoReCa Potato Wedges",
        "Mr. Frozen",
        "Shree Laxmi Frozen Foods",
      ],
      canonical: "https://www.shreelaxmifrozenfoods.com/products/potato-wedges",
    },
  },

  {
    id: "hash-browns",
    name: "Hash Browns",
    tag: "Crispy & Golden",
    desc: "Shredded, lightly seasoned potato patties that fry or bake to a crisp, golden-brown finish with consistent shape and portion.",

    icon: Snowflake,

    img: "/media/HashBrownsD.png",
    heroImage: "/media/HashBrownsD.png",
    alt: "Premium Frozen Hash Browns by Mr. Frozen",

    kind: "image",

    badges: [
      "Golden Crisp",
      "Uniform Portion",
    ],

    size: "sm",

    seo: {
      title: "Frozen Hash Browns | Mr. Frozen | Shree Laxmi Frozen Foods",
      description:
        "Premium Frozen Hash Browns from Shree Laxmi Frozen Foods under the Mr. Frozen brand for retail, horeca and export.",
      keywords: [
        "Frozen Hash Browns",
        "Hash Browns",
        "Potato Hash Browns",
        "Frozen Breakfast Snacks",
        "Mr. Frozen",
        "Shree Laxmi Frozen Foods",
      ],
      canonical: "https://www.shreelaxmifrozenfoods.com/products/hash-browns",
    },
  },
];

export default products;