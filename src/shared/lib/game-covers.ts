export interface GameCoverPalette {
  bg: string;
  main: string;
  hi: string;
}

const GAME_COVER_PALETTES: Record<string, GameCoverPalette> = {
  "elden ring": { bg: "#FFB800", main: "#E04A00", hi: "#241300" },
  "cyberpunk 2077": { bg: "#FCE300", main: "#FF2D6F", hi: "#111111" },
  "hades ii": { bg: "#6B2BFF", main: "#FF4FD8", hi: "#FFE35C" },
  "baldur's gate 3": { bg: "#8B2CFF", main: "#FF6A2B", hi: "#FFFFFF" },
  "stardew valley": { bg: "#2BC24A", main: "#0E6B2A", hi: "#FFF7B0" },
  "clair obscur: exp. 33": { bg: "#3B3BE8", main: "#FFB547", hi: "#FFFFFF" },
  "clair obscur: expedition 33": {
    bg: "#3B3BE8",
    main: "#FFB547",
    hi: "#FFFFFF",
  },
  "hollow knight: silksong": { bg: "#FF2D55", main: "#7A0026", hi: "#FFFFFF" },
  "dota 2": { bg: "#E8322B", main: "#6E0F0C", hi: "#FFE9D6" },
  "the witcher 3": { bg: "#D7262E", main: "#7A0F14", hi: "#FFF1E0" },
  "red dead redemption 2": { bg: "#E2541B", main: "#6A1A00", hi: "#FFE6C2" },
  "helldivers 2": { bg: "#FFC400", main: "#FF4F12", hi: "#151515" },
  factorio: { bg: "#FF8A00", main: "#3A3A3A", hi: "#1A1A1A" },
  balatro: { bg: "#E63B2E", main: "#2D6BFF", hi: "#FFFFFF" },
  "disco elysium": { bg: "#0FA58C", main: "#FF7A2F", hi: "#FFFFFF" },
  celeste: { bg: "#FF5FA2", main: "#3B2BFF", hi: "#FFFFFF" },
  "slay the spire": { bg: "#FF5A3C", main: "#1F2BFF", hi: "#FFFFFF" },
  "hollow knight": { bg: "#2A5BFF", main: "#A9C8FF", hi: "#FFFFFF" },
};

const FALLBACK_PALETTES: GameCoverPalette[] = [
  { bg: "#2F5BFF", main: "#FF5FA2", hi: "#FFFFFF" },
  { bg: "#7C3AED", main: "#2ECC71", hi: "#FFFFFF" },
  { bg: "#0EA5E9", main: "#FF7A2F", hi: "#FFFFFF" },
  { bg: "#F59E0B", main: "#1E293B", hi: "#111827" },
  { bg: "#EC4899", main: "#1D4ED8", hi: "#FFFFFF" },
];

export function getGameCoverPalette(title: string): GameCoverPalette {
  const key = title.trim().toLowerCase();
  if (GAME_COVER_PALETTES[key]) {
    return GAME_COVER_PALETTES[key];
  }

  let hash = 0;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return FALLBACK_PALETTES[hash % FALLBACK_PALETTES.length];
}
