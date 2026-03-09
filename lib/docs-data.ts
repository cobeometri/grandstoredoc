export type Framework = "ESX" | "QB" | "STANDALONE" | "QBOX";

export interface DocItem {
  slug: string;
  title: string;
  description: string;
  category: string;
  frameworks: Framework[];
  icon: string;
  image?: string;
  videoUrl?: string;
  galleryImages?: string[];
  features?: string[];
  installation?: string[];
  commands?: { command: string; description: string }[];
  exports?: { name: string; description: string; params?: string }[];
  config?: string;
}

export const categories = [
  "Housing & Interiors",
  "Inventory & Items",
  "Vehicles & Garages",
  "Jobs & Activities",
  "Economy & Commerce",
  "Communication",
  "UI & HUD",
  "Administration",
  "Gameplay Systems",
  "Recreation & Events",
] as const;

export const docsData: DocItem[] = [
  // Housing & Interiors
  {
    slug: "housing-creator",
    title: "Housing Creator",
    description:
      "Advanced housing system with furniture placement, customizable interiors, and property management.",
    category: "Housing & Interiors",
    frameworks: ["ESX", "QB", "STANDALONE"],
    icon: "🏠",
    features: [
      "Buy, sell, and rent properties",
      "Full furniture placement system with rotation and scaling",
      "Multiple interior templates",
      "Shared access and key management",
      "Customizable property pricing",
      "Stash and wardrobe support",
      "Door lock integration",
    ],
    installation: [
      "Download the resource from Tebex",
      "Extract to your resources folder",
      "Add 'ensure grand-housing' to server.cfg",
      "Import the SQL file to your database",
      "Configure config.lua to your framework",
      "Restart your server",
    ],
    commands: [
      {
        command: "/createhouse",
        description: "Create a new property at your location (Admin)",
      },
      {
        command: "/deletehouse [id]",
        description: "Delete a property by ID (Admin)",
      },
      {
        command: "/housekeys",
        description: "View and manage your property keys",
      },
    ],
    exports: [
      {
        name: "GetPlayerHouse",
        description: "Returns the house data for a player",
        params: "playerId: number",
      },
      {
        name: "IsPlayerInHouse",
        description: "Checks if a player is inside any house",
        params: "playerId: number",
      },
    ],
    config: `Config = {}

Config.Framework = "esx" -- "esx" | "qb" | "standalone"
Config.FurnitureLimit = 50
Config.DefaultPrice = 50000
Config.RentEnabled = true
Config.RentInterval = 24 -- hours
Config.MaxOwnedHouses = 3
Config.DoorLock = "ox_doorlock" -- or "nui_doorlock"`,
  },
  {
    slug: "apartments",
    title: "Apartments",
    description:
      "Modern apartment system with multiple floors, customizable units, and shared amenities.",
    category: "Housing & Interiors",
    frameworks: ["ESX", "QB"],
    icon: "🏢",
    features: [
      "Multiple apartment buildings",
      "Floor and unit selection",
      "Shared lobby areas",
      "Personal stash per unit",
      "Wardrobe system",
      "Visitor management",
    ],
    installation: [
      "Download from Tebex",
      "Extract to resources folder",
      "ensure grand-apartments in server.cfg",
      "Import SQL file",
      "Configure framework in config.lua",
    ],
  },
  {
    slug: "shell-creator",
    title: "Shell Creator",
    description:
      "Create and customize interior shells for your properties with an intuitive building tool.",
    category: "Housing & Interiors",
    frameworks: ["ESX", "QB", "STANDALONE"],
    icon: "🔨",
    features: [
      "Drag-and-drop interior design",
      "Save and load shell templates",
      "Multiple room types",
      "Wall and floor customization",
      "Lighting controls",
    ],
  },

  // Inventory & Items
  {
    slug: "advanced-inventory",
    title: "Advanced Inventory",
    description:
      "Feature-rich inventory system with drag-and-drop, weight system, hotbar, and crafting integration.",
    category: "Inventory & Items",
    frameworks: ["ESX", "QB", "STANDALONE"],
    icon: "🎒",
    features: [
      "Drag-and-drop interface",
      "Weight-based system",
      "Customizable hotbar",
      "Quick use slots",
      "Split and merge stacks",
      "Weapon attachments display",
      "Crafting integration",
      "Shop integration",
    ],
    installation: [
      "Download from Tebex",
      "Extract to resources folder",
      "ensure grand-inventory in server.cfg",
      "Import SQL file",
      "Remove or disable existing inventory",
      "Configure framework in config.lua",
    ],
    config: `Config = {}

Config.Framework = "esx"
Config.MaxWeight = 120
Config.MaxSlots = 40
Config.DropEnabled = true
Config.CraftingEnabled = true
Config.HotbarSlots = 5
Config.WeaponDurability = true`,
  },

  // Vehicles & Garages
  {
    slug: "advanced-garages",
    title: "Advanced Garages",
    description:
      "Complete garage system with vehicle preview, multiple locations, and impound management.",
    category: "Vehicles & Garages",
    frameworks: ["ESX", "QB"],
    icon: "🚗",
    features: [
      "3D vehicle preview",
      "Multiple garage locations",
      "Impound system",
      "Vehicle categories (car, boat, aircraft)",
      "Garage capacity limits",
      "Vehicle transfer between garages",
      "Society garages for jobs",
    ],
    installation: [
      "Download from Tebex",
      "Extract to resources folder",
      "ensure grand-garages in server.cfg",
      "Import SQL file",
      "Configure garage locations in config.lua",
    ],
    commands: [
      {
        command: "/creategarage",
        description: "Create a garage at your location (Admin)",
      },
      {
        command: "/impound [plate]",
        description: "Impound a vehicle by plate (Police)",
      },
      {
        command: "/unimpound [plate]",
        description: "Release vehicle from impound (Police)",
      },
    ],
  },
  {
    slug: "mechanic-creator",
    title: "Mechanic Creator",
    description:
      "Full mechanic shop system with repair, tuning, liveries, and performance upgrades.",
    category: "Vehicles & Garages",
    frameworks: ["ESX", "QB", "STANDALONE"],
    icon: "🔧",
    features: [
      "Vehicle repair system",
      "Performance tuning",
      "Visual customization",
      "Custom liveries",
      "Employee management",
      "Billing system",
      "Damage indicators",
    ],
  },
  {
    slug: "vehicleshop-creator",
    title: "Vehicleshop Creator",
    description:
      "Dealership system with test drives, finance options, and beautiful showroom display.",
    category: "Vehicles & Garages",
    frameworks: ["ESX", "QB"],
    icon: "🏪",
    features: [
      "3D vehicle showroom",
      "Test drive system",
      "Finance options",
      "Employee commission",
      "Vehicle catalog management",
      "Category filtering",
    ],
  },
  {
    slug: "fuel-stations",
    title: "Fuel Stations",
    description:
      "Realistic fuel system with station management, pricing, and jerry can support.",
    category: "Vehicles & Garages",
    frameworks: ["ESX", "QB", "STANDALONE"],
    icon: "⛽",
    features: [
      "Realistic fueling animation",
      "Station ownership",
      "Dynamic pricing",
      "Jerry can support",
      "Electric vehicle charging",
      "Fuel consumption based on vehicle type",
    ],
  },
  {
    slug: "vehicle-keys",
    title: "Vehicle Keys",
    description:
      "Vehicle key management with lockpicking, hotwiring, and key sharing features.",
    category: "Vehicles & Garages",
    frameworks: ["ESX", "QB"],
    icon: "🔑",
    features: [
      "Key management system",
      "Lockpicking minigame",
      "Hotwiring system",
      "Key sharing/copying",
      "Lock/unlock animations",
      "NPC lock detection",
    ],
  },

  // Jobs & Activities
  {
    slug: "taxi-job",
    title: "Taxi Job",
    description:
      "Complete taxi job with NPC customers, fare system, and company management.",
    category: "Jobs & Activities",
    frameworks: ["ESX", "QB"],
    icon: "🚕",
    features: [
      "NPC dispatch system",
      "Dynamic fare calculation",
      "Company management",
      "Vehicle fleet management",
      "Rating system",
      "Rush hour bonuses",
    ],
  },
  {
    slug: "trucker-job",
    title: "Trucker Job",
    description:
      "Long-haul trucking job with delivery routes, cargo management, and progression.",
    category: "Jobs & Activities",
    frameworks: ["ESX", "QB"],
    icon: "🚛",
    features: [
      "Multiple delivery routes",
      "Cargo types and weight",
      "Progression system",
      "Time-based bonuses",
      "Traffic violations",
      "Fuel management",
    ],
  },
  {
    slug: "fishing-job",
    title: "Fishing Job",
    description:
      "Relaxing fishing system with multiple locations, fish types, and selling points.",
    category: "Jobs & Activities",
    frameworks: ["ESX", "QB", "STANDALONE"],
    icon: "🎣",
    features: [
      "Multiple fishing spots",
      "Various fish species",
      "Fishing rod upgrades",
      "Bait system",
      "Sell to NPC vendors",
      "Fishing competitions",
    ],
  },
  {
    slug: "mining-job",
    title: "Mining Job",
    description:
      "Underground mining system with ore processing, upgrades, and crafting integration.",
    category: "Jobs & Activities",
    frameworks: ["ESX", "QB"],
    icon: "⛏️",
    features: [
      "Multiple mine locations",
      "Various ore types",
      "Tool upgrades",
      "Processing stations",
      "Crafting integration",
      "XP progression",
    ],
  },
  {
    slug: "farming-job",
    title: "Farming Job",
    description:
      "Agriculture system with crops, irrigation, harvesting, and selling mechanics.",
    category: "Jobs & Activities",
    frameworks: ["ESX", "QB"],
    icon: "🌾",
    features: [
      "Crop planting and harvesting",
      "Growth cycles",
      "Irrigation system",
      "Tractor driving",
      "Sell to market",
      "Seasonal bonuses",
    ],
  },

  // Economy & Commerce
  {
    slug: "banking",
    title: "Banking",
    description:
      "Complete banking system with ATMs, transfers, loans, and transaction history.",
    category: "Economy & Commerce",
    frameworks: ["ESX", "QB"],
    icon: "🏦",
    features: [
      "Bank and ATM interface",
      "Player-to-player transfers",
      "Loan system",
      "Transaction history",
      "Society accounts",
      "Interest rates",
      "Savings accounts",
    ],
    installation: [
      "Download from Tebex",
      "Extract to resources folder",
      "ensure grand-banking in server.cfg",
      "Import SQL file",
      "Configure in config.lua",
    ],
  },
  {
    slug: "shops",
    title: "Shops",
    description:
      "Dynamic shop system with player-owned stores, restocking, and custom items.",
    category: "Economy & Commerce",
    frameworks: ["ESX", "QB"],
    icon: "🛒",
    features: [
      "NPC and player-owned shops",
      "Dynamic pricing",
      "Restocking mechanics",
      "Custom item support",
      "Robbery support",
      "Category filtering",
    ],
  },
  {
    slug: "black-market",
    title: "Black Market",
    description:
      "Underground marketplace with rotating stock, reputation system, and rare items.",
    category: "Economy & Commerce",
    frameworks: ["ESX", "QB"],
    icon: "🕶️",
    features: [
      "Rotating stock",
      "Reputation requirements",
      "Rare item listings",
      "Hidden locations",
      "Anonymous transactions",
      "Police alerts on large purchases",
    ],
  },
  {
    slug: "billing",
    title: "Billing",
    description:
      "Invoice and billing system for jobs and businesses with payment tracking.",
    category: "Economy & Commerce",
    frameworks: ["ESX", "QB"],
    icon: "🧾",
    features: [
      "Create and send invoices",
      "Payment tracking",
      "Society billing",
      "Auto-debit support",
      "Dispute system",
      "Payment history",
    ],
  },

  // Communication
  {
    slug: "smartphone-pro",
    title: "Smartphone PRO",
    description:
      "Feature-rich smartphone with apps, messaging, social media, and camera.",
    category: "Communication",
    frameworks: ["ESX", "QB", "STANDALONE"],
    icon: "📱",
    features: [
      "Realistic phone UI",
      "Contacts and messaging",
      "Social media app",
      "Camera with gallery",
      "App store",
      "GPS navigation",
      "Music player",
      "Bank app integration",
      "Job app integration",
    ],
    installation: [
      "Download from Tebex",
      "Extract to resources folder",
      "ensure grand-phone in server.cfg",
      "Import SQL file",
      "Remove existing phone resource",
      "Configure framework in config.lua",
    ],
  },

  // UI & HUD
  {
    slug: "pause-menu",
    title: "Pause Menu",
    description:
      "Stylish pause menu with map, settings, player info, and keybind management.",
    category: "UI & HUD",
    frameworks: ["ESX", "QB", "STANDALONE"],
    icon: "⏸️",
    features: [
      "Animated map view",
      "Player stats display",
      "Settings panel",
      "Keybind customization",
      "Server info display",
      "Staff list",
    ],
  },
  {
    slug: "loading-screen",
    title: "Loading Screen",
    description:
      "Customizable loading screen with music, slideshow, and server information.",
    category: "UI & HUD",
    frameworks: ["STANDALONE"],
    icon: "🖥️",
    features: [
      "Custom background slideshow",
      "Background music",
      "Loading progress bar",
      "Server rules display",
      "Social media links",
      "Staff credits",
    ],
  },
  {
    slug: "radial-menu",
    title: "Radial Menu",
    description:
      "Intuitive radial menu for quick actions with customizable options.",
    category: "UI & HUD",
    frameworks: ["ESX", "QB", "STANDALONE"],
    icon: "⭕",
    features: [
      "Smooth radial interface",
      "Customizable menu items",
      "Sub-menus support",
      "Hotkey activation",
      "Context-aware options",
      "Icon support",
    ],
  },

  // Administration
  {
    slug: "admin-menu",
    title: "Admin Menu",
    description:
      "Comprehensive admin panel with player management, teleporting, and server controls.",
    category: "Administration",
    frameworks: ["ESX", "QB", "STANDALONE"],
    icon: "⚙️",
    features: [
      "Player management",
      "Teleport system",
      "Vehicle spawning",
      "Weather and time control",
      "Ban and kick management",
      "Action logging",
      "Permission levels",
    ],
  },
  {
    slug: "dispatch-mdt",
    title: "Dispatch & MDT",
    description:
      "Police and EMS dispatch system with mobile data terminal and reports.",
    category: "Administration",
    frameworks: ["ESX", "QB"],
    icon: "🚔",
    features: [
      "Dispatch notification system",
      "Mobile Data Terminal",
      "Criminal records",
      "Vehicle registration",
      "Report filing",
      "Officer status tracking",
      "GPS tracking",
    ],
  },

  // Gameplay Systems
  {
    slug: "gangs",
    title: "Gangs",
    description:
      "Territory control and gang management with wars, ranks, and hideouts.",
    category: "Gameplay Systems",
    frameworks: ["ESX", "QB"],
    icon: "💀",
    features: [
      "Territory control system",
      "Gang wars",
      "Rank hierarchy",
      "Hideout system",
      "Stash management",
      "Gang vehicles",
      "Spray system",
    ],
  },
  {
    slug: "crafting",
    title: "Crafting",
    description:
      "In-depth crafting system with recipes, workbenches, and skill progression.",
    category: "Gameplay Systems",
    frameworks: ["ESX", "QB", "STANDALONE"],
    icon: "🔩",
    features: [
      "Recipe management",
      "Multiple workbench locations",
      "Skill-based unlocks",
      "Material gathering",
      "Quality levels",
      "Blueprint system",
    ],
  },
  {
    slug: "drugs",
    title: "Drugs",
    description:
      "Complete drug system with growing, processing, distribution, and police interaction.",
    category: "Gameplay Systems",
    frameworks: ["ESX", "QB"],
    icon: "🧪",
    features: [
      "Growing and harvesting",
      "Processing labs",
      "Distribution routes",
      "Police seizure system",
      "Dynamic pricing",
      "Addiction mechanics",
    ],
  },

  // Recreation & Events
  {
    slug: "casino",
    title: "Casino",
    description:
      "Full casino experience with poker, blackjack, slots, and roulette.",
    category: "Recreation & Events",
    frameworks: ["ESX", "QB"],
    icon: "🎰",
    features: [
      "Poker tables",
      "Blackjack tables",
      "Slot machines",
      "Roulette wheel",
      "Chip exchange",
      "VIP areas",
    ],
  },
  {
    slug: "racing",
    title: "Racing",
    description:
      "Street racing system with custom tracks, betting, and leaderboards.",
    category: "Recreation & Events",
    frameworks: ["ESX", "QB", "STANDALONE"],
    icon: "🏁",
    features: [
      "Custom track creation",
      "Multiple race types",
      "Betting system",
      "Global leaderboards",
      "Vehicle class restrictions",
      "Spectator mode",
    ],
  },
];

export function getDocBySlug(slug: string): DocItem | undefined {
  return docsData.find((doc) => doc.slug === slug);
}

export function getDocsByCategory(category: string): DocItem[] {
  return docsData.filter((doc) => doc.category === category);
}

export function getDocsByFramework(framework: Framework): DocItem[] {
  return docsData.filter((doc) => doc.frameworks.includes(framework));
}

export function getAllCategories(): string[] {
  return [...new Set(docsData.map((doc) => doc.category))];
}
