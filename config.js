require("dotenv").config();

module.exports = {
	// Basic scraper settings
	DELAY_BETWEEN_REQUESTS: 5000, // Delay between requests in milliseconds
	MAX_RESULTS_PER_SEARCH: 30, // Maximum search results to process per keyword
	HEADLESS_MODE: false, // Set to true to run browser in background
	OUTPUT_FORMAT: "xlsx", // Export format: "xlsx" or "csv"
	OUTPUT_DIR: "./output", // Directory to save results

	// CAPTCHA solver settings
	CAPTCHA_SOLVER: {
		ENABLED: false,
		API_KEY: process.env.CAPTCHA_API_KEY || "",
		MAX_RETRIES: parseInt(process.env.CAPTCHA_SOLVER_MAX_RETRIES) || 3,
		TIMEOUT: parseInt(process.env.CAPTCHA_SOLVER_TIMEOUT) || 120000,
		RETRY_DELAY: parseInt(process.env.CAPTCHA_SOLVER_RETRY_DELAY) || 5000,
	},

	// Simple Keywords - Add any keywords you want to search for
	KEYWORDS: [
		// Add your keywords here - can be anything you want to search on Google
		// Examples:
		// "restaurants New York",
		// "plumber Miami",
		// "dentist Los Angeles",
		// "software company Austin",
		// "yoga studio Chicago",
		// "bakery Seattle",
		// "law firm Boston",
		// "startup London",
	],

	// User agents for rotation to avoid detection
	USER_AGENTS: [
		"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
		"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36",
		"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
		"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36",
		"Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:120.0) Gecko/20100101 Firefox/120.0",
		"Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:119.0) Gecko/20100101 Firefox/119.0",
		"Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:120.0) Gecko/20100101 Firefox/120.0",
		"Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:119.0) Gecko/20100101 Firefox/119.0",
		"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Edge/120.0.0.0",
		"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Edge/119.0.0.0",
	],
};
