import { StoreButton, SocialLink, NavLink } from "@/lib/types";

export const STORE_BUTTONS: StoreButton[] = [
  {
    store: "google",
    href: "https://play.google.com/store/apps/details?id=com.yeka1.beautcia",
  },
  {
    store: "apple",
    href: "https://apps.apple.com/us/app/beautcia/id6754828178",
  },
];

export const NAV_LINKS: NavLink[] = [
  { label: "Features", href: "#features" },
  { label: "Why Beautcia", href: "#why" },
  { label: "Stories", href: "#stories" },
  { label: "FAQ", href: "#faq" },
  { label: "Blog", href: "#blog" },
  { label: "About", href: "/about" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/14Xa78npsGr/?mibextid=wwXIfr",
    icon: "facebook",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/beautcia?igsh=bmQwOXI3eTZneWQ3",
    icon: "instagram",
  },
  {
    label: "X",
    href: "https://x.com/Beautcia1315881",
    icon: "x",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@beautcia?_r=1&_t=ZS-95amweAsToG",
    icon: "tiktok",
  },
];

export const FOOTER_LINKS = {
  company: [{ label: "About Us", href: "/about" }],
  support: [{ label: "Privacy Policy", href: "/privacy-policy" }],
};

export const PREVIEW_IMAGES = [
  { id: 1, image: "/carousel/1.png" },
  { id: 2, image: "/carousel/2.png" },
  { id: 3, image: "/carousel/3.png" },
  { id: 4, image: "/carousel/4.png" },
  { id: 5, image: "/carousel/5.png" },
];
