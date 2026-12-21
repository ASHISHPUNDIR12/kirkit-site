export const DOWNLOAD_URL =
  process.env.NEXT_PUBLIC_DOWNLOAD_URL ||
  "https://github.com/ASHISHPUNDIR12/kirkit/releases/latest/download/kirkit.apk";

export const DOWNLOAD_FILENAME = "kirkit.apk";

export const EXPO_BUILD_URL =
  "https://expo.dev/accounts/ashish4121t/projects/gully-cricket/builds/c4a2853f-8d96-46c5-a20e-77a0f8cceea5";

export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Live Demo", href: "#demo" },
  { label: "Analytics", href: "#analytics" },
  { label: "Stats", href: "#stats" },
  { label: "Download", href: "#download" },
] as const;

export const MARQUEE_ITEMS = [
  "BALL-BY-BALL SCORING",
  "WORKS 100% OFFLINE",
  "WAGON WHEEL",
  "LIVE SPECTATOR LINKS",
  "ONE-TAP PDF SCORECARD",
  "UNDO & BALL EDITING",
  "VERIFIED CAREER STATS",
  "ENCRYPTED CLOUD BACKUP",
] as const;

export const ATHLETIC_EASE = [0.22, 1, 0.36, 1] as const;

export const SPRING_SNAPPY = {
  type: "spring" as const,
  stiffness: 420,
  damping: 30,
  mass: 0.8,
};
