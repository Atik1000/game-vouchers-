export type Country = "KE" | "TZ" | "ZA";

export type Platform =
  | "PlayStation"
  | "Xbox"
  | "Steam"
  | "Google Play"
  | "Roblox"
  | "PUBG Mobile"
  | "Free Fire";

export type Voucher = {
  id: string;
  platform: Platform;
  subtitle: string;
  amount: string;
  badge: string;
  countries: Country[];
  accent: string;
  glow: string;
  price: number;
  popular?: boolean;
  newest?: boolean;
};

const PS = {
  accent: "from-[#0a2a6e] via-[#0e3aa3] to-[#1554e8]",
  glow: "shadow-[0_0_40px_rgba(21,84,232,0.45)]",
};
const XB = {
  accent: "from-[#0b3d1f] via-[#107c41] to-[#1ea64a]",
  glow: "shadow-[0_0_40px_rgba(30,166,74,0.45)]",
};
const ST = {
  accent: "from-[#0e1a2b] via-[#1b3756] to-[#2b6fb0]",
  glow: "shadow-[0_0_40px_rgba(43,111,176,0.45)]",
};
const GP = {
  accent: "from-[#16203a] via-[#243466] to-[#3a52a6]",
  glow: "shadow-[0_0_40px_rgba(58,82,166,0.45)]",
};
const RB = {
  accent: "from-[#1a1a1a] via-[#2a2a2a] to-[#454545]",
  glow: "shadow-[0_0_40px_rgba(225,80,90,0.35)]",
};
const PG = {
  accent: "from-[#3d2906] via-[#7a5310] to-[#c89020]",
  glow: "shadow-[0_0_40px_rgba(200,144,32,0.45)]",
};
const FF = {
  accent: "from-[#2a0a4a] via-[#5b1a8c] to-[#8b3ad0]",
  glow: "shadow-[0_0_40px_rgba(139,58,208,0.45)]",
};

export const vouchers: Voucher[] = [
  // PlayStation
  { id: "ps-10",  platform: "PlayStation", subtitle: "PSN Wallet Top-up", amount: "$10",  badge: "$10",  countries: ["KE", "TZ", "ZA"], price: 10,  popular: true,  ...PS },
  { id: "ps-20",  platform: "PlayStation", subtitle: "PSN Wallet Top-up", amount: "$20",  badge: "$20",  countries: ["KE", "TZ", "ZA"], price: 20,                  ...PS },
  { id: "ps-25",  platform: "PlayStation", subtitle: "PSN Wallet Top-up", amount: "$25",  badge: "$25",  countries: ["KE", "TZ", "ZA"], price: 25,  popular: true,  ...PS },
  { id: "ps-50",  platform: "PlayStation", subtitle: "PSN Wallet Top-up", amount: "$50",  badge: "$50",  countries: ["KE", "TZ", "ZA"], price: 50,  popular: true,  ...PS },
  { id: "ps-75",  platform: "PlayStation", subtitle: "PSN Wallet Top-up", amount: "$75",  badge: "$75",  countries: ["KE", "ZA"],       price: 75,                  ...PS },
  { id: "ps-100", platform: "PlayStation", subtitle: "PSN Wallet Top-up", amount: "$100", badge: "$100", countries: ["KE", "TZ", "ZA"], price: 100, newest: true,   ...PS },
  { id: "ps-plus-3", platform: "PlayStation", subtitle: "PS Plus 3 Months", amount: "$30", badge: "PS+", countries: ["KE", "ZA"],       price: 30,  newest: true,   ...PS },

  // Xbox
  { id: "xbox-r100", platform: "Xbox", subtitle: "Gift Card",      amount: "R100",  badge: "R100",  countries: ["ZA"],             price: 6,   ...XB },
  { id: "xbox-r200", platform: "Xbox", subtitle: "Gift Card",      amount: "R200",  badge: "R200",  countries: ["KE", "ZA"],       price: 12,  popular: true, ...XB },
  { id: "xbox-r500", platform: "Xbox", subtitle: "Gift Card",      amount: "R500",  badge: "R500",  countries: ["KE", "ZA"],       price: 30,  popular: true, ...XB },
  { id: "xbox-r1000", platform: "Xbox", subtitle: "Gift Card",     amount: "R1000", badge: "R1000", countries: ["ZA"],             price: 60,                 ...XB },
  { id: "xbox-gp-1m", platform: "Xbox", subtitle: "Game Pass 1 Month", amount: "$15", badge: "GP", countries: ["KE", "TZ", "ZA"],   price: 15,  newest: true,  ...XB },
  { id: "xbox-gp-3m", platform: "Xbox", subtitle: "Game Pass Ultimate 3M", amount: "$45", badge: "GPU", countries: ["KE", "ZA"],   price: 45,  newest: true,  ...XB },

  // Steam
  { id: "steam-5",   platform: "Steam", subtitle: "Wallet Top-up", amount: "$5",   badge: "$5",   countries: ["KE", "TZ", "ZA"], price: 5,                  ...ST },
  { id: "steam-10",  platform: "Steam", subtitle: "Wallet Top-up", amount: "$10",  badge: "$10",  countries: ["KE", "ZA"],       price: 10,                 ...ST },
  { id: "steam-20",  platform: "Steam", subtitle: "Wallet Top-up", amount: "$20",  badge: "$20",  countries: ["KE", "ZA"],       price: 20,  popular: true, ...ST },
  { id: "steam-50",  platform: "Steam", subtitle: "Wallet Top-up", amount: "$50",  badge: "$50",  countries: ["KE", "TZ", "ZA"], price: 50,  popular: true, ...ST },
  { id: "steam-100", platform: "Steam", subtitle: "Wallet Top-up", amount: "$100", badge: "$100", countries: ["ZA"],             price: 100,                ...ST },

  // Google Play
  { id: "gp-5",    platform: "Google Play", subtitle: "Gift Code", amount: "$5",   badge: "$5",   countries: ["KE", "TZ", "ZA"], price: 5,                   ...GP },
  { id: "gp-10",   platform: "Google Play", subtitle: "Gift Code", amount: "$10",  badge: "$10",  countries: ["KE", "TZ", "ZA"], price: 10,  popular: true,  ...GP },
  { id: "gp-25",   platform: "Google Play", subtitle: "Gift Code", amount: "$25",  badge: "$25",  countries: ["KE", "ZA"],       price: 25,                  ...GP },
  { id: "gp-1000", platform: "Google Play", subtitle: "Gift Code", amount: "$50",  badge: "1000", countries: ["KE", "ZA"],       price: 50,  newest: true,   ...GP },

  // Roblox
  { id: "roblox-400",  platform: "Roblox", subtitle: "Robux Top-up", amount: "400 Robux",  badge: "400",  countries: ["KE", "TZ", "ZA"], price: 5,                  ...RB },
  { id: "roblox-800",  platform: "Roblox", subtitle: "Robux Top-up", amount: "800 Robux",  badge: "800",  countries: ["KE", "ZA"],       price: 10, popular: true,  ...RB },
  { id: "roblox-1700", platform: "Roblox", subtitle: "Robux Top-up", amount: "1700 Robux", badge: "1700", countries: ["KE", "ZA"],       price: 20,                 ...RB },
  { id: "roblox-4500", platform: "Roblox", subtitle: "Robux Top-up", amount: "4500 Robux", badge: "4500", countries: ["ZA"],             price: 50, newest: true,   ...RB },

  // PUBG Mobile
  { id: "pubg-60",   platform: "PUBG Mobile", subtitle: "UC Pack", amount: "60 UC",   badge: "60",   countries: ["KE", "TZ", "ZA"], price: 1,                  ...PG },
  { id: "pubg-325",  platform: "PUBG Mobile", subtitle: "UC Pack", amount: "325 UC",  badge: "325",  countries: ["KE", "TZ", "ZA"], price: 5,  popular: true,  ...PG },
  { id: "pubg-660",  platform: "PUBG Mobile", subtitle: "UC Pack", amount: "660 UC",  badge: "660",  countries: ["KE", "TZ", "ZA"], price: 10, popular: true,  ...PG },
  { id: "pubg-1800", platform: "PUBG Mobile", subtitle: "UC Pack", amount: "1800 UC", badge: "1800", countries: ["KE", "ZA"],       price: 25,                 ...PG },
  { id: "pubg-3850", platform: "PUBG Mobile", subtitle: "UC Pack", amount: "3850 UC", badge: "3850", countries: ["ZA"],             price: 50, newest: true,   ...PG },

  // Free Fire
  { id: "ff-100",  platform: "Free Fire", subtitle: "Diamonds", amount: "100 💎",  badge: "100",  countries: ["KE", "TZ", "ZA"], price: 1,                  ...FF },
  { id: "ff-310",  platform: "Free Fire", subtitle: "Diamonds", amount: "310 💎",  badge: "310",  countries: ["KE", "TZ", "ZA"], price: 3,                  ...FF },
  { id: "ff-520",  platform: "Free Fire", subtitle: "Diamonds", amount: "520 💎",  badge: "520",  countries: ["KE", "TZ", "ZA"], price: 5,  popular: true,  ...FF },
  { id: "ff-1060", platform: "Free Fire", subtitle: "Diamonds", amount: "1060 💎", badge: "1060", countries: ["KE", "TZ", "ZA"], price: 10, popular: true,  ...FF },
  { id: "ff-2180", platform: "Free Fire", subtitle: "Diamonds", amount: "2180 💎", badge: "2180", countries: ["KE", "ZA"],       price: 20,                 ...FF },
  { id: "ff-5600", platform: "Free Fire", subtitle: "Diamonds", amount: "5600 💎", badge: "5600", countries: ["ZA"],             price: 50, newest: true,   ...FF },
];

export const platforms: { name: Platform; icon: string }[] = [
  { name: "PlayStation", icon: "PlayStationIcon" },
  { name: "Xbox",        icon: "XboxIcon" },
  { name: "Steam",       icon: "SteamIcon" },
  { name: "Google Play", icon: "GooglePlayIcon" },
  { name: "Roblox",      icon: "RobloxIcon" },
  { name: "PUBG Mobile", icon: "PUBGIcon" },
  { name: "Free Fire",   icon: "FreeFireIcon" },
];

export function platformCount(p: Platform): number {
  return vouchers.filter((v) => v.platform === p).length;
}
