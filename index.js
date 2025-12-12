const GenericScraper = require("./scrapers/genericScraper");
const config = require("./config");
const fs = require("fs");
const path = require("path");

class GoogleSearchScraper {
	constructor() {
		this.genericScraper = new GenericScraper();
	}

	async runScraper(keywords, leadsPerKeyword = 50) {
		console.log("🚀 Starting Generic Lead Scraper");
		console.log("🔍 Keywords:", keywords.join(", "));
		console.log(`📊 Leads per keyword: ${leadsPerKeyword}`);
		console.log("=".repeat(50));

		try {
			const leads = await this.genericScraper.scrapeLeads(
				keywords,
				leadsPerKeyword
			);
			return leads;
		} catch (error) {
			console.error("❌ Scraping failed:", error);
			throw error;
		}
	}

	showHelp() {
		console.log(`
🔍 Generic Lead Scraper - Extract Contact Information from Any Business

Usage:
  node index.js [keywords] [leads_per_keyword]
  node index.js config [leads_per_keyword]        # Use keywords from config.js
  node index.js file [leads_per_keyword]          # Use keywords from keywords.txt

Arguments:
  keywords              Comma-separated keywords OR "config" OR "file"
  leads_per_keyword     Number of leads to scrape per keyword (default: 50)

Examples:
  # Use custom keywords directly
  node index.js "restaurants New York,pizza delivery Chicago" 25
  node index.js "plumber Miami,dentist Los Angeles" 20
  node index.js "software company Austin,yoga studio Seattle" 15

  # Use keywords from config.js KEYWORDS array
  node index.js config 30

  # Use keywords from keywords.txt file
  node index.js file 25

Keyword Sources:
  1. Command Line: Pass keywords directly as comma-separated string
  2. Config File: Add keywords to config.js KEYWORDS array
  3. Keywords File: Add keywords to keywords.txt (one per line)

What This Scraper Does:
  ✅ Searches Google for any keywords you provide
  ✅ Extracts business names, contact names, emails, and phone numbers
  ✅ Identifies company websites and locations
  ✅ Automatically detects industry type
  ✅ Exports results to Excel or CSV format
  ✅ Handles CAPTCHA automatically (with 2captcha API)
  ✅ Avoids duplicates and validates contact information

Environment Variables:
  CAPTCHA_API_KEY=your_2captcha_api_key    # Optional: For CAPTCHA solving
  CAPTCHA_SOLVER_ENABLED=true              # Optional: Enable/disable CAPTCHA solving

Output:
  Results are saved to ./output/ directory with timestamp
  Backup files are created during scraping for recovery

Note:
  This scraper works with ANY type of business or keyword.
  Just provide what you want to search for on Google!
`);
	}

	// Load keywords from keywords.json file
	loadKeywordsFromFile() {
		const keywordFile = path.join(__dirname, "keywords.json");

		if (!fs.existsSync(keywordFile)) {
			console.log("⚠️ keywords.json file not found. Creating example file...");
			return [];
		}

		try {
			const content = fs.readFileSync(keywordFile, "utf8");
			const data = JSON.parse(content);
			const keywords = Array.isArray(data) ? data : data.keywords || [];

			console.log(`📂 Loaded ${keywords.length} keywords from keywords.json`);
			return keywords;
		} catch (error) {
			console.error("❌ Error reading keywords.json:", error.message);
			return [];
		}
	}

	// Load keywords from config.js
	loadKeywordsFromConfig() {
		const keywords = config.KEYWORDS || [];
		console.log(`⚙️ Loaded ${keywords.length} keywords from config.js`);
		return keywords;
	}

	// Parse keywords from different sources
	parseKeywords(keywordInput) {
		if (!keywordInput) {
			console.log(
				"⚠️ No keywords provided. Use 'node index.js help' for usage info."
			);
			return [];
		}

		let keywords = [];

		// Check for special keyword sources
		if (keywordInput.toLowerCase() === "config") {
			keywords = this.loadKeywordsFromConfig();
		} else if (keywordInput.toLowerCase() === "file") {
			keywords = this.loadKeywordsFromFile();
		} else {
			// Parse comma-separated keywords from command line
			keywords = keywordInput
				.split(",")
				.map((k) => k.trim())
				.filter((k) => k.length > 0);
		}

		if (keywords.length === 0) {
			console.log("❌ No valid keywords found.");
			console.log("💡 Try:");
			console.log(
				'   - Adding keywords to config.js KEYWORDS array and use "config"'
			);
			console.log('   - Adding keywords to keywords.txt file and use "file"');
			console.log(
				'   - Providing keywords directly: "restaurant Chicago,plumber Miami"'
			);
			return [];
		}

		console.log(`📝 Using ${keywords.length} keywords:`);
		keywords.forEach((keyword, index) => {
			console.log(`  ${index + 1}. "${keyword}"`);
		});

		return keywords;
	}
}

// Main execution
async function main() {
	const scraper = new GoogleSearchScraper();
	const args = process.argv.slice(2);

	// Show help
	if (
		args.length === 0 ||
		args[0] === "help" ||
		args[0] === "--help" ||
		args[0] === "-h"
	) {
		scraper.showHelp();
		return;
	}

	const keywordInput = args[0];
	const leadsPerKeyword = parseInt(args[1]) || 50;

	// Validate leads per keyword
	if (leadsPerKeyword < 1 || leadsPerKeyword > 100) {
		console.log("❌ Leads per keyword must be between 1 and 100");
		return;
	}

	const keywords = scraper.parseKeywords(keywordInput);
	if (keywords.length === 0) {
		return;
	}

	// Confirm scraping parameters
	console.log(`\n📋 Scraping Configuration:`);
	console.log(`   Keywords: ${keywords.length}`);
	console.log(`   Leads per keyword: ${leadsPerKeyword}`);
	console.log(`   Total potential leads: ${keywords.length * leadsPerKeyword}`);
	console.log(`   Output format: ${config.OUTPUT_FORMAT.toUpperCase()}`);
	console.log(
		`   CAPTCHA solving: ${
			config.CAPTCHA_SOLVER.ENABLED ? "Enabled" : "Disabled"
		}`
	);

	try {
		console.log("\n⏳ Initializing scraper...");
		const leads = await scraper.runScraper(keywords, leadsPerKeyword);

		console.log(`\n🎉 Scraping completed successfully!`);
		console.log(`📊 Results:`);
		console.log(`   Total leads found: ${leads.length}`);
		console.log(`   Leads with email: ${leads.filter((l) => l.email).length}`);
		console.log(`   Leads with phone: ${leads.filter((l) => l.phone).length}`);
		console.log(
			`   Unique companies: ${new Set(leads.map((l) => l.company)).size}`
		);
	} catch (error) {
		console.error("\n❌ Error during scraping:", error.message);
		console.log("\n💡 Troubleshooting tips:");
		console.log("   • Check your internet connection");
		console.log("   • Verify your 2captcha API key if using CAPTCHA solving");
		console.log("   • Try reducing the number of leads per keyword");
		console.log("   • Check the output directory permissions");
		process.exit(1);
	}
}

// Handle graceful shutdown
process.on("SIGINT", () => {
	console.log("\n⏹️ Gracefully shutting down...");
	console.log("📁 Check ./output/ directory for any partial results");
	process.exit(0);
});

process.on("SIGTERM", () => {
	console.log("\n⏹️ Received termination signal, shutting down...");
	process.exit(0);
});

// Run if called directly
if (require.main === module) {
	main().catch((error) => {
		console.error("❌ Fatal error:", error);
		process.exit(1);
	});
}

module.exports = GoogleSearchScraper;
