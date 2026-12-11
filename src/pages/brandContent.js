// Per-brand content, keyed by the same `slug` used in your `brands` array.
// Every field is optional. A brand with no entry here still renders
// (it falls back to brand.description and a single photo).
//
// Photos: use `photo: "rooftop"` to pick a key from your existing `photos`
// object, or `src: "/images/brands/tata/panel.jpg"` for a brand-specific file.

export const brandContent = {
  "tata": {
    tagline:
      "One of India's pioneering solar businesses, backed by the Tata Group since 1989.",
    gallery: [
      { photo: "rooftop", alt: "Rooftop solar installation", caption: "Residential rooftop system" },
      // { src: "/images/brands/tata/factory.jpg", alt: "Tata Power Solar manufacturing line", caption: "Manufacturing" },
      // { src: "/images/brands/tata/utility.jpg", alt: "Utility-scale solar plant", caption: "Utility-scale project" },
    ],
    facts: [
      { label: "Established", value: "1989" },
      { label: "Parent", value: "Tata Group" },
      { label: "Manufacturing capacity", value: "~4.9 GW cells and modules" },
      { label: "Cell technology", value: "Mono PERC, TOPCon" },
      { label: "Serves", value: "Residential, commercial, industrial, utility-scale" },
    ],
    sections: [
      {
        title: "History and ownership",
        body: [
          "The company began as Tata BP Solar, a joint venture between Tata Power and BP Solar, and later became a wholly owned Tata Power subsidiary.",
          "Tata Power's wider renewable business today includes Tata Power Solar Systems, TP Solar manufacturing, and Tata Power Solaroof, which operates under Tata Power Renewable Energy Limited.",
        ],
      },
      {
        title: "Products and services",
        body: [
          "Tata Power Solar supplies solar photovoltaic modules, residential rooftop systems, commercial installations, and large-scale engineering, procurement and construction (EPC) services.",
        ],
        items: [
          "Grid-connected installations",
          "Battery-supported systems",
          "Customized solar projects",
          "Installation, maintenance and financing support through its rooftop solar operations",
        ],
      },
      {
        title: "Manufacturing and technology",
        body: [
          "Tata Power operates solar manufacturing facilities in Bengaluru, Karnataka, and Tamil Nadu, with about 4.9 GW of combined annual cell and module capacity.",
          "Its Mono PERC and TOPCon cells are made on automated lines designed to improve efficiency and quality, which supports India's push to build domestic solar manufacturing and rely less on imported components.",
        ],
      },
    ],
    sources: [
      { label: "Tata Power Solar press release (25 years)", url: "https://www.tatapowersolar.com/wp-content/uploads/2018/01/25070822/Press-release_Tata-Power-Solar-Completes-25-Years-Of-Harnessing-Solar-Power-To-Transform-Lives_1st-Dec-2014.pdf" },
      { label: "Tata Power Solaroof", url: "https://www.tatapower.com/solaroof" },
      { label: "Tata Power solar manufacturing", url: "https://www.tatapower.com/renewables/solar-manufacturing" },
    ],
  },

  "loom-solar": {
    tagline:
      "Panels, inverters and batteries from a single Indian brand, based in Faridabad.",
    gallery: [
      { photo: "rooftop", alt: "Rooftop solar installation", caption: "Residential rooftop system" },
      { src: "../../public/images/shop.webp", alt: "Loom Solar lithium battery", caption: "Energy storage" },
      { src: "/images/brands/loom/inverter.jpg", alt: "Loom Solar inverter", caption: "Inverters" },
    ],
    facts: [
      { label: "Founded", value: "2018" },
      { label: "Headquarters", value: "Faridabad, Haryana" },
      { label: "Founders", value: "Amol Anand and Amod Anand" },
      { label: "Module options", value: "TOPCon, Mono PERC, HJT, back-contact" },
      { label: "Serves", value: "Residential, commercial, industrial, agriculture, institutions" },
    ],
    sections: [
      {
        title: "Main product families",
        body: [],
        items: [
          "Solar panels: TOPCon, Mono PERC, HJT and back-contact modules",
          "Inverters for residential and commercial setups",
          "Lithium batteries and energy-storage systems",
        ],
      },
      {
        title: "What sets the brand apart",
        body: [
          "Loom Solar covers generation (PV modules), conversion and control (inverters), and storage (batteries) under one brand. That suits customers who want a single-brand system instead of buying each part separately.",
        ],
      },
      {
        title: "From online seller to manufacturer",
        body: [
          "The company started as an e-commerce platform in 2018, introduced monocrystalline panels in 2019 and bifacial panels in 2021, then moved into batteries and inverters.",
          "It now describes dedicated manufacturing for PV modules, batteries and inverters, along with distribution and project execution across India.",
        ],
      },
      {
        title: "Where it fits",
        body: [
          "Beyond residential rooftops, Loom markets solutions for factories, commercial properties, agriculture and institutions, with installation, technical and channel-partner support.",
          "Its direct online distribution grew from a goal of making solar equipment available across India, including areas conventional retail does not reach.",
        ],
      },
    ],
    sources: [
      { label: "Loom Solar: About", url: "https://corporate.loomsolar.com/about.html" },
      { label: "Loom Solar: Products", url: "https://corporate.loomsolar.com/products.html" },
      { label: "Loom Solar", url: "https://www.loomsolar.com/" },
    ],
  },

  "jakson": {
    tagline:
      "The solar-module and rooftop brand of the Jakson Group, with automated manufacturing in Greater Noida.",
    gallery: [
      { photo: "rooftop", alt: "Rooftop solar installation", caption: "Residential rooftop system" },
      // { src: "/images/brands/jakson/factory.jpg", alt: "Jakson Solar module plant in Greater Noida", caption: "Greater Noida plant" },
      // { src: "/images/brands/jakson/module.jpg", alt: "Jakson Solar TOPCon module", caption: "TOPCon module" },
    ],
    facts: [
      { label: "Parent group", value: "Jakson Group (history from 1947)" },
      { label: "Module capacity", value: "1.2 GW a year, Greater Noida" },
      { label: "Module technology", value: "MonoPERC (P-type), TOPCon (N-type)" },
      { label: "Formats", value: "Monofacial and bifacial" },
      { label: "Planned expansion", value: "3 GW modules and 3 GW cells, Maksi, Madhya Pradesh" },
      { label: "Serves", value: "Residential, commercial, industrial, utility-scale" },
    ],
    sections: [
      {
        title: "Solar module lineup",
        body: [
          "The range covers established MonoPERC modules and newer N-type TOPCon modules, in monofacial and bifacial versions so they can suit different installation types.",
        ],
        items: [
          "P-type MonoPERC modules",
          "N-type TOPCon modules",
          "Monofacial and bifacial configurations",
        ],
      },
      {
        title: "Manufacturing",
        body: [
          "Jakson's plant in Greater Noida, Uttar Pradesh, is a fully automated PV-module facility. It can produce P-type and N-type modules, in both monofacial and bifacial formats.",
          "The wider group is also developing a 3 GW module and 3 GW solar-cell facility at Maksi, Madhya Pradesh, which would add substantially to its solar manufacturing footprint.",
        ],
      },
      {
        title: "What distinguishes the brand",
        body: [
          "Jakson Solar pairs module manufacturing with experience across the solar value chain, and the wider Jakson organization runs renewable EPC, O&M and generation businesses.",
          "Its newer TOPCon products focus on higher efficiency, bifacial generation, lower degradation and better performance at high temperatures. That positions the range for both large projects and distributed installations.",
        ],
      },
      {
        title: "Background and scale",
        body: [
          "The Jakson Group traces its history to 1947. Its solar work came much later and includes project development, EPC and module manufacturing.",
          "Solar modules and cells are now one of six principal businesses in the group, so Jakson Solar has the backing of a broader energy and infrastructure organization rather than being a standalone panel maker.",
        ],
      },
    ],
    sources: [
      { label: "Jakson Solar", url: "https://jakson-solar.com" },
    ],
  },

  "adani": {
    tagline:
      "India's vertically integrated solar manufacturer, from silicon ingots to finished modules, based in Mundra.",
    gallery: [
      { photo: "rooftop", alt: "Rooftop solar installation", caption: "Residential rooftop system" },
      // { src: "/images/brands/adani/mundra.jpg", alt: "Adani Solar manufacturing in Mundra", caption: "Mundra manufacturing" },
      // { src: "/images/brands/adani/topcon.jpg", alt: "Adani Solar Shine TOPCon module", caption: "Shine TOPCon" },
    ],
    facts: [
      { label: "Established", value: "2017" },
      { label: "Parent", value: "Adani Group" },
      { label: "Manufacturing hub", value: "Mundra, Gujarat" },
      { label: "Capacity (2026 report)", value: "4 GW cells, 4 GW modules, 2 GW ingot-wafer" },
      { label: "Module ratings", value: "About 520–660 W" },
      { label: "Technology", value: "N-type TOPCon, P-type MonoPERC" },
    ],
    sections: [
      {
        title: "Solar panel products",
        body: [
          "Adani Solar makes monofacial and bifacial modules using N-type TOPCon and P-type MonoPERC technology. The range includes the Shine TOPCon, Shine MonoPERC and Pride series, with power ratings from roughly 520 to 660 watts depending on the model.",
          "The panels are built for efficient generation, including where installation space is limited.",
        ],
        items: [
          "Shine TOPCon",
          "Shine MonoPERC",
          "Pride series",
        ],
      },
      {
        title: "Manufacturing and technology",
        body: [
          "The main manufacturing ecosystem is in Mundra, Gujarat. It covers silicon ingots, wafers, solar cells and finished modules, which reduces reliance on outside suppliers.",
          "Adani Enterprises' 2026 reporting lists 4 GW of operational cell capacity, 4 GW of module capacity and 2 GW of ingot-wafer capacity, with more expansion planned.",
        ],
      },
      {
        title: "Quality and industry recognition",
        body: [
          "According to the company, Adani Solar has BloombergNEF Tier 1 supplier recognition and has been a Kiwa PVEL Top Performer for nine consecutive years.",
          "Its TOPCon modules use technologies meant to improve energy conversion, reduce degradation and support long-term performance, and selected models carry 30-year power warranties.",
        ],
      },
      {
        title: "Why choose Adani Solar?",
        body: [
          "The brand suits projects that prioritize Indian manufacturing, high-output panels and established industrial production capacity. Its TOPCon bifacial modules can add generation where site conditions allow reflected sunlight to reach the rear side.",
          "Compare model-specific efficiency, warranty terms, installation requirements and total system cost rather than relying on the manufacturer's reputation alone.",
        ],
      },
    ],
    sources: [
      { label: "Adani Solar", url: "https://www.adanisolar.com/" },
      { label: "Adani Solar: About us", url: "https://www.adanisolar.com/About-us" },
      { label: "Adani Solar: Products", url: "https://www.adanisolar.com/product" },
      { label: "Adani Enterprises: Solar manufacturing 2026", url: "https://www.adanienterprises.com/digital-reports/enterprises/2026/solar-manufacturing.html" },
      { label: "Adani: Solar manufacturing", url: "https://www.adani.com/businesses/energy-utilities/solar-manufacturing" },
    ],
  },

  "pahal": {
    tagline:
      "A Surat-based module maker moving fast into automated N-type TOPCon production.",
    gallery: [
      { photo: "rooftop", alt: "Rooftop solar installation", caption: "Residential rooftop system" },
      // { src: "/images/brands/pahal/factory.jpg", alt: "Pahal Solar automated module line in Olpad", caption: "Olpad, Surat plant" },
      // { src: "/images/brands/pahal/module.jpg", alt: "Pahal Solar TOPCon bifacial module", caption: "TOPCon bifacial module" },
    ],
    facts: [
      { label: "Founded", value: "2016" },
      { label: "Headquarters", value: "Surat, Gujarat" },
      { label: "Module plant", value: "Two units in Olpad, Surat (~3 GW, automated)" },
      { label: "Main technology", value: "N-type TOPCon, bifacial, dual-glass, half-cut" },
      { label: "Module ratings", value: "M10R ~560–605 Wp, G12R ~610–700 Wp" },
      { label: "BIS registration", value: "R-72001848" },
    ],
    sections: [
      {
        title: "Solar-panel lineup",
        body: [
          "The current range centers on N-type TOPCon bifacial, dual-glass, half-cut modules. Company documents also list earlier Mono PERC products.",
        ],
        items: [
          "M10R series: roughly 560–605 Wp",
          "G12R series (larger format): roughly 610–700 Wp",
          "Earlier Mono PERC models",
        ],
      },
      {
        title: "Manufacturing",
        body: [
          "Pahal runs two manufacturing units in Olpad, Surat. It describes its current module production as a 3 GW automated facility with AI-based defect detection, EL testing, automated stringing and high-speed lamination.",
          "The company has announced further expansion in module and solar-cell capacity. Its own pages show different capacity figures as that expansion progresses, so confirm the current number with Pahal.",
        ],
      },
      {
        title: "Technology and quality",
        body: [
          "A notable part of Pahal's positioning is AI-assisted manufacturing and quality control. Its documentation describes high-voltage, electroluminescence, mechanical-load and wet-leakage testing.",
          "Indian government records confirm Pahal Solar Private Limited's BIS registration and list its approved module models under registration R-72001848.",
        ],
      },
      {
        title: "Where it fits",
        body: [
          "Pahal is mainly an Indian module manufacturer rather than only a rooftop-installation brand. Its products suit residential rooftops, commercial and industrial installations, solar parks and other larger projects, and the wider business also offers EPC-related solar solutions.",
          "Domestic manufacturing, newer TOPCon modules and fast-growing production capacity place it within India's homegrown PV-manufacturing sector.",
        ],
      },
    ],
    sources: [
      { label: "Pahal Solar", url: "https://pahalsolar.com/" },
      { label: "Pahal Solar: Manufacturing facility", url: "https://pahalsolar.com/manufacturing-facility/" },
      { label: "Pahal Solar: Company profile (PDF)", url: "https://pahalsolar.com/wp-content/uploads/2026/02/company-profile-1.pdf" },
    ],
  },
};