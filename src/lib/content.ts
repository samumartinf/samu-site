export interface PortfolioItem {
	title: string;
	description: string;
	image: string;
	tags: string[];
	slug: string;
	href: string;
	externalUrl?: string;
}

export interface WritingPost {
	title: string;
	description: string;
	date: string;
	tags: string[];
	slug: string;
	href: string;
}

export interface Recipe {
	title: string;
	description: string;
	date: string;
	slug: string;
	href: string;
	category: string;
	tags: string[];
	external?: boolean;
}

// Recipes — most recent first
export const recipes: Recipe[] = [
	{
		title: "Chez Samuel — French Dinner Party",
		description: "A four-course French bistro menu featuring roasted figs with burrata, beef tartare with roasted bone marrow, duck confit, and chocolate fondant.",
		date: "2025-09-21",
		slug: "20250921",
		href: "/food/20250921",
		category: "Dinner Party",
		tags: ["French", "Duck", "Bistro", "Four Courses"]
	},
	{
		title: "Birria Tacos",
		description: "Slow-cooked beef tacos with roasted vegetables, chipotle consommé, and crispy corn tortillas. A Mexican classic made in the slow cooker.",
		date: "2026-06-22",
		slug: "birria-tacos",
		href: "https://alemonescolom99.github.io/PorkiRecetas/receta_birria.html",
		category: "Mexican",
		tags: ["Beef", "Slow Cooker", "Tacos", "Mexican"],
		external: true
	},
	{
		title: "Judías a la Vinagreta",
		description: "A fresh Spanish bean salad with hard-boiled eggs, tuna, green olives, and a Dijon vinaigrette. Perfect summer dish, served cold or at room temperature.",
		date: "2026-06-22",
		slug: "judias-vinagreta",
		href: "https://alemonescolom99.github.io/PorkiRecetas/judias-vinagreta.html",
		category: "Salad",
		tags: ["Spanish", "Beans", "Tuna", "Cold Dish", "Summer"],
		external: true
	},
	{
		title: "Fajitas de Pollo",
		description: "Chicken thigh fajitas with caramelised onions and peppers, macerated in smoked paprika and cumin, finished with crispy chicken skin.",
		date: "2026-06-22",
		slug: "fajitas-pollo",
		href: "https://alemonescolom99.github.io/PorkiRecetas/fajitas-pollo.html",
		category: "Mexican",
		tags: ["Chicken", "Fajitas", "Quick", "Crispy Skin"],
		external: true
	},
	{
		title: "Sopa de Pollo Tailandesa",
		description: "A rich Thai chicken soup with lemongrass, ginger, coconut milk, and mushrooms. Brightened with lime and fish sauce, finished with fresh cilantro.",
		date: "2026-06-22",
		slug: "sopa-tailandesa",
		href: "https://alemonescolom99.github.io/PorkiRecetas/sopa-tailandesa.html",
		category: "Soup",
		tags: ["Thai", "Chicken", "Coconut", "Soup", "Asian"],
		external: true
	}
];

// Writing/blog posts - most recent first
export const writingPosts: WritingPost[] = [
	{
		title: "Fixing the iOS Black Bar Issue in Tauri v2 Apps",
		description: "If you're building a mobile app with Tauri v2 and notice a mysterious black bar at the bottom of your iOS app on first launch, you're not alone. This article explains the root cause and provides a simple fix.",
		date: "2025-01-21",
		tags: ["Tauri", "iOS", "Rust", "Mobile"],
		slug: "tauri-ios-black-bar",
		href: "/writing/tauri-ios-black-bar"
	}
];

// Helper function to get writing post by slug
export function getWritingPost(slug: string): WritingPost | undefined {
	return writingPosts.find(post => post.slug === slug);
}

// Helper function to get all writing posts (already sorted by date, most recent first)
export function getAllWritingPosts(): WritingPost[] {
	return writingPosts;
}

// Static portfolio data that matches our markdown files
export const portfolioItems: PortfolioItem[] = [
	{
		title: "Paced: One Codebase, Every Platform",
		description: "Habits, tasks and projects in one app for iOS, Android, macOS, Windows, Linux and the web. Offline-first sync, a backend you can self-host, and an MCP server for AI assistants. AGPL-3.0.",
		image: "/images/paced/paced-hero.png",
		tags: ["Svelte 5", "Tauri v2", "PocketBase", "MCP", "Offline-first"],
		slug: "paced",
		href: "/portfolio/paced",
		externalUrl: "https://paced.app"
	},
	{
		title: "LosingAlpha: A Market-Data Prototype",
		description: "An early prototype for a trading dashboard: a market overview, ECharts price charts, a PostgreSQL security master and ticker search. It has no order handling, positions, P&L or widgets; the repository is the market-data layer only.",
		image: "/images/losingalpha/hero-dashboard.png",
		tags: ["SvelteKit", "ECharts", "Drizzle", "PostgreSQL", "Prototype"],
		slug: "losingalpha",
		href: "/portfolio/losingalpha"
	},
	{
		title: "Taures Chess Engine",
		description: "A chess engine and desktop GUI in Rust, Svelte and Tauri, built as a way to learn Rust. It has bitboard move generation, alpha-beta search, a small opening book and a perft test suite; the README is honest about what is still rough.",
		image: "/images/Taures/chessBanner.jpeg",
		tags: ["Rust", "Chess", "Bitboards", "Tauri"],
		slug: "taures-chess",
		href: "/portfolio/taures-chess"
	},
	{
		title: "CataBox: an NFC Story Player",
		description: "A DIY story box for my niece: an ESP32 reads a figurine's NFC tag and plays the matching MP3 from a microSD card. The v1 firmware is written and host-tested; hardware bring-up is next.",
		image: "",
		tags: ["ESP32", "NFC", "Firmware", "Hardware"],
		slug: "catabox",
		href: "/portfolio/catabox"
	},
	{
		title: "ODE Composer",
		description: "My Best M.Eng. Thesis project: a Python framework that estimates ordinary differential equations from noisy measurements. Gaussian processes estimate the derivatives, then Sparse Bayesian Learning selects the terms. The worked example recovers a Lotka-Volterra system.",
		image: "/images/sbl/WideScreen_GP.jpg",
		tags: ["Python", "Sparse Bayesian Learning", "Gaussian Processes", "Research"],
		slug: "sparse-bayesian-learning",
		href: "/portfolio/sparse-bayesian-learning"
	},
	{
		title: "Smart Baby Buggy",
		description: "A project to make a baby buggy usable for visually impaired parents in London. The team combined 2D LIDAR, ultrasound and an iPhone app to detect hazards, and communicated them through haptic feedback in the handlebar.",
		image: "/images/babyBuggy/i_explain_stuff.png",
		tags: ["LIDAR", "Machine Learning", "Accessibility"],
		slug: "smart-baby-buggy",
		href: "/portfolio/smart-baby-buggy"
	},
	{
		title: "Animal Inspired Robotics",
		description: "An interactive simulation of target interception and a small robot that chases a moving target using a Pixy2 camera. The project was part of Imperial's Animal Locomotion and Bioinspired Robotics module.",
		image: "/images/robotSimulation/banner_animal_robotics.jpeg",
		tags: ["Python", "Computer Vision", "Robotics"],
		slug: "animal-robotics",
		href: "/portfolio/animal-robotics"
	}
];

// Helper function to get portfolio item by slug
export function getPortfolioItem(slug: string): PortfolioItem | undefined {
	return portfolioItems.find(item => item.slug === slug);
}

// Helper function to get all portfolio items
export function getAllPortfolioItems(): PortfolioItem[] {
	return portfolioItems;
}