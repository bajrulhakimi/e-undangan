import { Template } from "@/lib/api";

export type PremiumTheme = {
  name: string;
  variant: "elegant" | "floral" | "minimal" | "dark" | "adat" | "playful" | "academic" | "islamic";
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    muted: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
  radius: string;
  shadow: string;
  ornament: "floral-gold" | "soft-petal" | "clean-line" | "songket" | "ulos" | "gonjong" | "sparkle" | "arch";
  animation: "soft-romantic" | "float-petal" | "minimal-reveal" | "royal-glow" | "playful-pop";
  coverLayout: "centered" | "split-card" | "editorial" | "ornamental";
};

const themes: Record<string, PremiumTheme> = {
  elegantGold: {
    name: "Elegant Gold Wedding",
    variant: "elegant",
    colors: {
      primary: "#8A6A2F",
      secondary: "#F7EEDC",
      accent: "#D4AF37",
      background: "#FFF9F0",
      surface: "rgba(255,255,255,0.78)",
      text: "#2C2116",
      muted: "#766B5D",
    },
    fonts: { heading: "var(--font-display)", body: "var(--font-inter)" },
    radius: "26px",
    shadow: "0 24px 70px rgba(83, 61, 30, 0.14)",
    ornament: "floral-gold",
    animation: "soft-romantic",
    coverLayout: "ornamental",
  },
  softFloral: {
    name: "Soft Floral Wedding",
    variant: "floral",
    colors: {
      primary: "#8C5964",
      secondary: "#F9E8E8",
      accent: "#C98994",
      background: "#FFF7F5",
      surface: "rgba(255,255,255,0.82)",
      text: "#38242A",
      muted: "#82656A",
    },
    fonts: { heading: "var(--font-display)", body: "var(--font-inter)" },
    radius: "30px",
    shadow: "0 22px 64px rgba(140, 89, 100, 0.16)",
    ornament: "soft-petal",
    animation: "float-petal",
    coverLayout: "editorial",
  },
  modernMinimal: {
    name: "Modern Minimalist Wedding",
    variant: "minimal",
    colors: {
      primary: "#1F2933",
      secondary: "#EAF0EC",
      accent: "#7F9D8A",
      background: "#F8FAF8",
      surface: "rgba(255,255,255,0.88)",
      text: "#151A17",
      muted: "#5B655F",
    },
    fonts: { heading: "var(--font-display)", body: "var(--font-inter)" },
    radius: "18px",
    shadow: "0 18px 54px rgba(31, 41, 51, 0.12)",
    ornament: "clean-line",
    animation: "minimal-reveal",
    coverLayout: "split-card",
  },
  darkLuxury: {
    name: "Dark Luxury",
    variant: "dark",
    colors: {
      primary: "#0F0F0F",
      secondary: "#26211A",
      accent: "#C8A45D",
      background: "#11100E",
      surface: "rgba(31,28,23,0.86)",
      text: "#FFF8EA",
      muted: "#C9BCA6",
    },
    fonts: { heading: "var(--font-display)", body: "var(--font-inter)" },
    radius: "24px",
    shadow: "0 24px 70px rgba(0, 0, 0, 0.32)",
    ornament: "sparkle",
    animation: "royal-glow",
    coverLayout: "centered",
  },
  adatMinang: {
    name: "Adat Minang Rumah Gadang",
    variant: "adat",
    colors: {
      primary: "#7C111C",
      secondary: "#3A0B12",
      accent: "#E0B35A",
      background: "#2B060B",
      surface: "rgba(255,247,232,0.88)",
      text: "#2C110D",
      muted: "#7A5546",
    },
    fonts: { heading: "var(--font-display)", body: "var(--font-inter)" },
    radius: "24px",
    shadow: "0 24px 70px rgba(80, 11, 18, 0.28)",
    ornament: "gonjong",
    animation: "royal-glow",
    coverLayout: "ornamental",
  },
  adatJawa: {
    name: "Adat Jawa Keraton",
    variant: "adat",
    colors: {
      primary: "#6C4325",
      secondary: "#2C1C14",
      accent: "#CBA76A",
      background: "#F7EFE3",
      surface: "rgba(255,250,242,0.86)",
      text: "#2B1C13",
      muted: "#7C6654",
    },
    fonts: { heading: "var(--font-display)", body: "var(--font-inter)" },
    radius: "22px",
    shadow: "0 22px 62px rgba(84, 54, 31, 0.18)",
    ornament: "arch",
    animation: "soft-romantic",
    coverLayout: "editorial",
  },
  adatBatak: {
    name: "Adat Batak Ulos",
    variant: "adat",
    colors: {
      primary: "#8B1118",
      secondary: "#111111",
      accent: "#E0BF61",
      background: "#160D0D",
      surface: "rgba(255,255,255,0.88)",
      text: "#1B1111",
      muted: "#6D5656",
    },
    fonts: { heading: "var(--font-display)", body: "var(--font-inter)" },
    radius: "20px",
    shadow: "0 22px 66px rgba(0, 0, 0, 0.24)",
    ornament: "ulos",
    animation: "royal-glow",
    coverLayout: "split-card",
  },
  playful: {
    name: "Playful Event",
    variant: "playful",
    colors: {
      primary: "#E0528F",
      secondary: "#FFF2F8",
      accent: "#62CDBD",
      background: "#FFF7FB",
      surface: "rgba(255,255,255,0.9)",
      text: "#3A1730",
      muted: "#7A6170",
    },
    fonts: { heading: "var(--font-display)", body: "var(--font-inter)" },
    radius: "28px",
    shadow: "0 22px 56px rgba(224, 82, 143, 0.16)",
    ornament: "sparkle",
    animation: "playful-pop",
    coverLayout: "centered",
  },
  academic: {
    name: "Academic Gold",
    variant: "academic",
    colors: {
      primary: "#1B2636",
      secondary: "#EAEFF5",
      accent: "#CFA64D",
      background: "#F6F8FA",
      surface: "rgba(255,255,255,0.9)",
      text: "#101820",
      muted: "#5E6872",
    },
    fonts: { heading: "var(--font-display)", body: "var(--font-inter)" },
    radius: "18px",
    shadow: "0 20px 58px rgba(27, 38, 54, 0.13)",
    ornament: "clean-line",
    animation: "minimal-reveal",
    coverLayout: "editorial",
  },
  islamic: {
    name: "Soft Islamic",
    variant: "islamic",
    colors: {
      primary: "#4F8B78",
      secondary: "#EEF6EF",
      accent: "#C6A85B",
      background: "#F8F4EA",
      surface: "rgba(255,255,255,0.88)",
      text: "#1E332D",
      muted: "#68786F",
    },
    fonts: { heading: "var(--font-display)", body: "var(--font-inter)" },
    radius: "24px",
    shadow: "0 20px 58px rgba(79, 139, 120, 0.14)",
    ornament: "arch",
    animation: "soft-romantic",
    coverLayout: "ornamental",
  },
};

export function getPremiumTheme(template: Template): PremiumTheme {
  const haystack = `${template.slug} ${template.name} ${(template.styles ?? []).join(" ")}`.toLowerCase();

  if (haystack.includes("minang")) return themes.adatMinang;
  if (haystack.includes("jawa")) return themes.adatJawa;
  if (haystack.includes("batak") || haystack.includes("dayak")) return themes.adatBatak;
  if (haystack.includes("sunda") || haystack.includes("bali") || haystack.includes("bugis") || haystack.includes("floral")) return themes.softFloral;
  if (haystack.includes("melayu") || haystack.includes("aceh") || haystack.includes("aqiqah") || haystack.includes("islami")) return themes.islamic;
  if (haystack.includes("black") || haystack.includes("luxury") || haystack.includes("palembang") || haystack.includes("lampung")) return themes.darkLuxury;
  if (haystack.includes("birthday") || haystack.includes("khitanan") || haystack.includes("ceria")) return themes.playful;
  if (haystack.includes("wisuda")) return themes.academic;
  if (haystack.includes("minimal") || haystack.includes("sage")) return themes.modernMinimal;

  return themes.elegantGold;
}

export const premiumThemeExamples = [themes.elegantGold, themes.softFloral, themes.modernMinimal];
