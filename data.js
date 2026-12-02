// ─────────────────────────────────────────────────────────────
//  Edit this file to change the site's content.
//  Images: drop files in /images and set `src` (e.g. "images/acme_1.jpg").
//  Leave `src` empty to show a coloured placeholder.
//  Optional per project: role, client, link, details (array of paragraphs
//  shown when the + is clicked in the image viewer; no details = no +).
// ─────────────────────────────────────────────────────────────

window.SITE = {
  name: "Jose Guerra",
  role: "Designer",
  bio: "Designer working across identity, product and the web. Currently focused on public-sector and open-source work. Previously at studios and teams in Europe and the Americas.",
  contact: [
    { label: "Email", href: "mailto:hello@example.com", text: "hello@example.com" },
    { label: "Instagram", href: "https://instagram.com/", text: "@handle" },
    { label: "LinkedIn", href: "https://linkedin.com/", text: "/in/handle" },
  ],
  clients: ["Client One", "Client Two", "Client Three", "Client Four", "Client Five", "Client Six"],

  projects: [
    {
      code: "PS", title: "Public Sector Platform", year: 2026, type: "Web, Identity",
      text: "A home for governments exploring open infrastructure.",
      role: "Design, Art Direction",
      details: [
        "Placeholder: a longer description of Public Sector Platform — the brief, the context and who it was for.",
        "Placeholder: the process, key decisions and the outcome. Replace these lines in data.js.",
      ],
      images: [
        { src: "", ratio: "4/5", tone: "#d9d4cc" },
        { src: "", ratio: "16/10", tone: "#1e1e1e" },
        { src: "", ratio: "1/1", tone: "#b9c3c9" },
        { src: "", ratio: "4/5", tone: "#ece8e1" },
      ],
    },
    {
      code: "TID", title: "Tidal Studies", year: 2026, type: "Painting",
      text: "Series of oil paintings on linen exploring coastal light.",
      role: "Design, Art Direction",
      details: [
        "Placeholder: a longer description of Tidal Studies — the brief, the context and who it was for.",
        "Placeholder: the process, key decisions and the outcome. Replace these lines in data.js.",
      ],
      images: [
        { src: "", ratio: "4/5", tone: "#4f6b78" },
        { src: "", ratio: "4/5", tone: "#9db3b8" },
        { src: "", ratio: "1/1", tone: "#d7dcd6" },
        { src: "", ratio: "4/5", tone: "#2f4550" },
      ],
    },
    {
      code: "PAL", title: "Palette Lab", year: 2026, type: "AI Tool, Design",
      text: "A design tool built with AI that generates accessible colour systems from a single image.",
      role: "Design, Art Direction",
      details: [
        "Placeholder: a longer description of Palette Lab — the brief, the context and who it was for.",
        "Placeholder: the process, key decisions and the outcome. Replace these lines in data.js.",
      ],
      images: [
        { src: "", ratio: "16/10", tone: "#f3f0ea" },
        { src: "", ratio: "16/10", tone: "#ff6b4a" },
        { src: "", ratio: "4/5", tone: "#2b2b2b" },
        { src: "", ratio: "16/10", tone: "#ffd6c9" },
      ],
    },
    {
      code: "MOD", title: "Moodboard Agent", year: 2026, type: "AI App",
      text: "An app built with AI that turns a written brief into a curated moodboard.",
      role: "Design, Art Direction",
      details: [
        "Placeholder: a longer description of Moodboard Agent — the brief, the context and who it was for.",
        "Placeholder: the process, key decisions and the outcome. Replace these lines in data.js.",
      ],
      images: [
        { src: "", ratio: "16/10", tone: "#e6e3dc" },
        { src: "", ratio: "9/16", tone: "#3d3a35" },
        { src: "", ratio: "16/10", tone: "#c9c1b2" },
      ],
    },
    {
      code: "AMB", title: "Ambrosia", year: 2025, type: "Product, Brand",
      text: "Identity and product design for a food-tech startup.",
      role: "Design, Art Direction",
      details: [
        "Placeholder: a longer description of Ambrosia — the brief, the context and who it was for.",
        "Placeholder: the process, key decisions and the outcome. Replace these lines in data.js.",
      ],
      images: [
        { src: "", ratio: "3/4", tone: "#e7c9a9" },
        { src: "", ratio: "1/1", tone: "#2c2a26" },
        { src: "", ratio: "16/10", tone: "#cfd6c4" },
      ],
    },
    {
      code: "MER", title: "Mercado Central", year: 2025, type: "Photography",
      text: "Documentary series shot over a year in a city market.",
      role: "Design, Art Direction",
      details: [
        "Placeholder: a longer description of Mercado Central — the brief, the context and who it was for.",
        "Placeholder: the process, key decisions and the outcome. Replace these lines in data.js.",
      ],
      images: [
        { src: "", ratio: "3/2", tone: "#b5673f" },
        { src: "", ratio: "2/3", tone: "#e0b48a" },
        { src: "", ratio: "3/2", tone: "#5e3a26" },
        { src: "", ratio: "2/3", tone: "#c9a27a" },
        { src: "", ratio: "3/2", tone: "#8a5a3c" },
      ],
    },
    {
      code: "LUM", title: "Lumen Wayfinding", year: 2025, type: "Design, Signage",
      text: "Wayfinding system for a university library.",
      role: "Design, Art Direction",
      details: [
        "Placeholder: a longer description of Lumen Wayfinding — the brief, the context and who it was for.",
        "Placeholder: the process, key decisions and the outcome. Replace these lines in data.js.",
      ],
      images: [
        { src: "", ratio: "4/5", tone: "#f2d64b" },
        { src: "", ratio: "16/10", tone: "#1a1a1a" },
        { src: "", ratio: "4/5", tone: "#e9e6df" },
      ],
    },
    {
      code: "TYP", title: "Type Pairer", year: 2025, type: "AI Tool, Typography",
      text: "A tool built with AI that suggests and previews font pairings.",
      role: "Design, Art Direction",
      details: [
        "Placeholder: a longer description of Type Pairer — the brief, the context and who it was for.",
        "Placeholder: the process, key decisions and the outcome. Replace these lines in data.js.",
      ],
      images: [
        { src: "", ratio: "16/10", tone: "#111111" },
        { src: "", ratio: "4/5", tone: "#f5f5f0" },
        { src: "", ratio: "16/10", tone: "#d8d8d0" },
      ],
    },
    {
      code: "SKT", title: "Sketch to Screen", year: 2025, type: "AI App, Prototyping",
      text: "An app built with AI that turns hand-drawn sketches into working prototypes.",
      role: "Design, Art Direction",
      details: [
        "Placeholder: a longer description of Sketch to Screen — the brief, the context and who it was for.",
        "Placeholder: the process, key decisions and the outcome. Replace these lines in data.js.",
      ],
      images: [
        { src: "", ratio: "9/16", tone: "#5a7dff" },
        { src: "", ratio: "16/10", tone: "#eef1ff" },
        { src: "", ratio: "9/16", tone: "#1c2340" },
        { src: "", ratio: "16/10", tone: "#b7c4ff" },
      ],
    },
    {
      code: "ATL", title: "Atlas Type Specimen", year: 2024, type: "Editorial",
      text: "A printed specimen for an independent type foundry.",
      role: "Design, Art Direction",
      details: [
        "Placeholder: a longer description of Atlas Type Specimen — the brief, the context and who it was for.",
        "Placeholder: the process, key decisions and the outcome. Replace these lines in data.js.",
      ],
      images: [
        { src: "", ratio: "4/5", tone: "#f1efe9" },
        { src: "", ratio: "4/5", tone: "#c4c0b6" },
        { src: "", ratio: "3/2", tone: "#8f8a80" },
        { src: "", ratio: "4/5", tone: "#e2ddd3" },
        { src: "", ratio: "1/1", tone: "#111111" },
      ],
    },
    {
      code: "GRD", title: "Garden Interiors", year: 2024, type: "Painting",
      text: "Gouache on paper, painted over one summer.",
      role: "Design, Art Direction",
      details: [
        "Placeholder: a longer description of Garden Interiors — the brief, the context and who it was for.",
        "Placeholder: the process, key decisions and the outcome. Replace these lines in data.js.",
      ],
      images: [
        { src: "", ratio: "3/4", tone: "#6f8a5b" },
        { src: "", ratio: "3/4", tone: "#c3cfa3" },
        { src: "", ratio: "1/1", tone: "#e8b8a6" },
        { src: "", ratio: "3/4", tone: "#3e5236" },
      ],
    },
    {
      code: "RIM", title: "Rima Records", year: 2024, type: "Design, Packaging",
      text: "Sleeve design for an independent record label.",
      role: "Design, Art Direction",
      details: [
        "Placeholder: a longer description of Rima Records — the brief, the context and who it was for.",
        "Placeholder: the process, key decisions and the outcome. Replace these lines in data.js.",
      ],
      images: [
        { src: "", ratio: "1/1", tone: "#d2452f" },
        { src: "", ratio: "1/1", tone: "#f1ebe0" },
        { src: "", ratio: "1/1", tone: "#262626" },
        { src: "", ratio: "1/1", tone: "#e7a23b" },
      ],
    },
    {
      code: "NRD", title: "Nordlicht Festival", year: 2023, type: "Identity, Motion",
      text: "Visual identity for a winter music festival.",
      role: "Design, Art Direction",
      details: [
        "Placeholder: a longer description of Nordlicht Festival — the brief, the context and who it was for.",
        "Placeholder: the process, key decisions and the outcome. Replace these lines in data.js.",
      ],
      images: [
        { src: "", ratio: "9/16", tone: "#24304a" },
        { src: "", ratio: "4/5", tone: "#a8b4c8" },
        { src: "", ratio: "16/10", tone: "#dfe3ea" },
      ],
    },
    {
      code: "ALT", title: "Altiplano", year: 2023, type: "Photography",
      text: "Landscapes from a trip across the high plateau.",
      role: "Design, Art Direction",
      details: [
        "Placeholder: a longer description of Altiplano — the brief, the context and who it was for.",
        "Placeholder: the process, key decisions and the outcome. Replace these lines in data.js.",
      ],
      images: [
        { src: "", ratio: "3/2", tone: "#c8b08c" },
        { src: "", ratio: "3/2", tone: "#8fa4b8" },
        { src: "", ratio: "2/3", tone: "#6d5b48" },
        { src: "", ratio: "3/2", tone: "#e4d8c2" },
      ],
    },
    {
      code: "OBJ", title: "Objects Studio", year: 2022, type: "Web",
      text: "E-commerce site for a ceramics studio.",
      role: "Design, Art Direction",
      details: [
        "Placeholder: a longer description of Objects Studio — the brief, the context and who it was for.",
        "Placeholder: the process, key decisions and the outcome. Replace these lines in data.js.",
      ],
      images: [
        { src: "", ratio: "1/1", tone: "#d8cbbb" },
        { src: "", ratio: "3/4", tone: "#ede4d8" },
        { src: "", ratio: "4/5", tone: "#9c8a76" },
        { src: "", ratio: "16/10", tone: "#f4f1ec" },
      ],
    },
    {
      code: "FIG", title: "Figures in Blue", year: 2022, type: "Painting",
      text: "Large-format acrylic portraits.",
      role: "Design, Art Direction",
      details: [
        "Placeholder: a longer description of Figures in Blue — the brief, the context and who it was for.",
        "Placeholder: the process, key decisions and the outcome. Replace these lines in data.js.",
      ],
      images: [
        { src: "", ratio: "2/3", tone: "#2c4a8a" },
        { src: "", ratio: "4/5", tone: "#7f9ccf" },
        { src: "", ratio: "2/3", tone: "#1a2846" },
      ],
    },
    {
      code: "VER", title: "Verso Magazine", year: 2021, type: "Design, Editorial",
      text: "Art direction and layout for a quarterly arts magazine.",
      role: "Design, Art Direction",
      details: [
        "Placeholder: a longer description of Verso Magazine — the brief, the context and who it was for.",
        "Placeholder: the process, key decisions and the outcome. Replace these lines in data.js.",
      ],
      images: [
        { src: "", ratio: "3/4", tone: "#ece4d4" },
        { src: "", ratio: "16/10", tone: "#b23a3a" },
        { src: "", ratio: "3/4", tone: "#151515" },
        { src: "", ratio: "3/4", tone: "#d9cfbd" },
        { src: "", ratio: "16/10", tone: "#9a948a" },
      ],
    },
    {
      code: "NOC", title: "Nocturnes", year: 2019, type: "Photography",
      text: "Night photographs of empty streets.",
      role: "Design, Art Direction",
      details: [
        "Placeholder: a longer description of Nocturnes — the brief, the context and who it was for.",
        "Placeholder: the process, key decisions and the outcome. Replace these lines in data.js.",
      ],
      images: [
        { src: "", ratio: "2/3", tone: "#1b1e2b" },
        { src: "", ratio: "3/2", tone: "#3a3550" },
        { src: "", ratio: "2/3", tone: "#c79a4a" },
      ],
    },
    {
      code: "STL", title: "Still Lifes", year: 2018, type: "Painting",
      text: "Small oil studies of everyday objects.",
      role: "Design, Art Direction",
      details: [
        "Placeholder: a longer description of Still Lifes — the brief, the context and who it was for.",
        "Placeholder: the process, key decisions and the outcome. Replace these lines in data.js.",
      ],
      images: [
        { src: "", ratio: "1/1", tone: "#a88b5f" },
        { src: "", ratio: "4/5", tone: "#ddd0b8" },
        { src: "", ratio: "1/1", tone: "#5b4a36" },
        { src: "", ratio: "4/5", tone: "#c2a679" },
      ],
    },
    {
      code: "PH", title: "Photography", year: 2016, type: "Personal",
      text: "Ongoing archive of photographs.",
      role: "Design, Art Direction",
      details: [
        "Placeholder: a longer description of Photography — the brief, the context and who it was for.",
        "Placeholder: the process, key decisions and the outcome. Replace these lines in data.js.",
      ],
      images: [
        { src: "", ratio: "3/2", tone: "#7d8378" },
        { src: "", ratio: "2/3", tone: "#c9c4b9" },
        { src: "", ratio: "3/2", tone: "#3b3d38" },
      ],
    },
  ],
};
