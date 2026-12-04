export interface Social {
  name: string;
  icon: string;
  url: string;
  primary?: boolean;
}

const socials: Social[] = [
  { name: "GitHub",    icon: "i-simple-icons-github",    url: "https://github.com/jorgicio",           primary: true },
  { name: "LinkedIn",  icon: "i-simple-icons-linkedin",  url: "https://www.linkedin.com/in/jorgepizarrocallejas/", primary: true },
  { name: "Discord",   icon: "i-simple-icons-discord",   url: "https://discord.com/invite/ygqwq33RN7", primary: true },
  { name: "Substack",  icon: "i-simple-icons-substack",  url: "https://jorgicio.substack.com",          primary: true },
  { name: "Instagram", icon: "i-simple-icons-instagram", url: "https://instagram.com/jorgicio" },
  { name: "Twitch",    icon: "i-simple-icons-twitch",    url: "https://twitch.tv/jorgicio" },
  { name: "Kick",      icon: "i-simple-icons-kick",      url: "https://kick.com/jorgicio" },
  { name: "TikTok",    icon: "i-simple-icons-tiktok",    url: "https://tiktok.com/@jorgicio" },
  { name: "YouTube",   icon: "i-simple-icons-youtube",   url: "https://youtube.com/jorgicio" },
  { name: "Twitter",   icon: "i-simple-icons-twitter",   url: "https://x.com/jorgicio" },
];

export function useSocials() {
  const primarySocials = computed(() => socials.filter(s => s.primary));
  return { socials, primarySocials };
}