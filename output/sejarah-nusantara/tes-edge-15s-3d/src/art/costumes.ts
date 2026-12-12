// Period and regional costumes for the art/Kit.tsx rig. One drawing serves both doors: Person (3D POV) and
// Figure (2D stage) take `costume`, so a character looks the same in stage-2d and pov-3d.
// Copy this file next to src/art/Kit.tsx. Every costume names its sources and how sure we are (channel fact gate).

export interface Costume {
  id: string;
  label: string;
  region: string;
  era: string;
  /** "terverifikasi": every part is in the sources. "rekonstruksi": parts are inferred; say so in Fakta & Sumber. */
  status: "terverifikasi" | "rekonstruksi";
  sources: string[];
  note?: string;
  shirt: string;
  trousers: string;
  /** Small band collar colour (null = none). */
  collar?: string | null;
  head?: { kind: "kampurui" | "peci" | "destar"; color: string; accent: string };
  /** Wrapped sarung over the trousers, from the hips down to `length`. */
  sarung?: { color: string; stripe: string; length: "lutut" | "betis" };
  /** Cloth belt at the waist. */
  sash?: string;
  keris?: boolean;
  /** Spear in the right hand when the figure holds nothing else. */
  tombak?: boolean;
  /** Round shield on the left arm. */
  shield?: { color: string; rim: string };
}

const BUTON_SOURCES = [
  "Makna simbolik pakaian adat tradisional suku Buton di Kota Baubau (ResearchGate, 347898440): kampurui = destar, bia ogena = sarung besar",
  "Bandara Betoambari (Kemenhub), Kampurui: kain tenun/polos/batik dililit menjadi penutup kepala adat",
  "Traveloka, Pakaian Adat Buton: kampurui (pria), bia (sarung tenun Buton)",
];

export const COSTUMES: Record<string, Costume> = {
  "buton-adat": {
    id: "buton-adat",
    label: "Pria Buton, pakaian adat",
    region: "Buton (Sulawesi Tenggara)",
    era: "Kesultanan Buton, abad 16-19",
    status: "terverifikasi",
    sources: BUTON_SOURCES,
    shirt: "#2B2F45",
    trousers: "#2B2F45",
    collar: "#C9A44C",
    head: { kind: "kampurui", color: "#7A2630", accent: "#E2B04A" },
    sarung: { color: "#2A2230", stripe: "#B8333C", length: "betis" },
    sash: "#C9A44C",
    keris: true,
  },
  "buton-prajurit": {
    id: "buton-prajurit",
    label: "Prajurit Buton",
    region: "Buton (Sulawesi Tenggara)",
    era: "Kesultanan Buton, abad 16-19",
    status: "rekonstruksi",
    sources: BUTON_SOURCES,
    note: "Kampurui, sarung tenun dan keris bersumber. Sumber khusus pakaian perang Buton belum ditemukan: tombak dan perisai bundar adalah rekonstruksi umum senjata Nusantara. Tulis 'rekonstruksi' di Fakta & Sumber.",
    shirt: "#1F2230",
    trousers: "#1F2230",
    collar: null,
    head: { kind: "kampurui", color: "#9B2A2F", accent: "#E2B04A" },
    sarung: { color: "#3A1E22", stripe: "#E2B04A", length: "lutut" },
    sash: "#9B2A2F",
    keris: true,
    tombak: true,
    shield: { color: "#8A5A2E", rim: "#E2B04A" },
  },
};

export const costumeOf = (c?: string | Costume): Costume | undefined => (typeof c === "string" ? COSTUMES[c] : c);
