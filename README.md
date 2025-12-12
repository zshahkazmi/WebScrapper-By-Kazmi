# Generic Web Scraper - Lead Generation Tool

A powerful Node.js-based scraping toolkit designed to collect leads from multiple sources. Features Google search scraping and a flexible simple scraper for custom keywords.

## Quick Start for New Users

### 1. Add Your Keywords

Edit `config.js` and add your keywords to the `CUSTOM_KEYWORDS` array:

```javascript
CUSTOM_KEYWORDS: [
    "dental clinic California",
    "law firm New York",
    "startup London",
    "restaurant Chicago",
    // Add more keywords here...
],
```

### 2. Run the Scraper

```bash
# Use your custom keywords
node index.js custom 25

# Or use inline keywords
node index.js "dental clinic Texas,medical practice Florida" 25
```

### 3. Get Results

Check the `output/` folder for your Excel/CSV files.

## Installation

```bash
npm install
```

## Usage

```bash
# Show help
node index.js help

# Use preset keyword sets
node index.js optometrists 25
node index.js uk-leads 50
node index.js high-density 30
node index.js custom 25

# Use custom keywords
node index.js "dental clinic Texas,medical practice Florida" 25
node index.js "startup London,tech company Manchester" 50
```

## Available Presets

- **optometrists**: US optometrist doctors
- **uk-leads**: UK industry decision makers
- **high-density**: High-density medical professional states
- **custom**: User-defined keywords (edit config.js to add your keywords)

## Configuration

Edit `config.js` to modify:

- Custom keywords (`CUSTOM_KEYWORDS` array)
- Scraping delays
- Output format
- User agents

## Features

- Automated Google search scraping
- Contact information extraction (name, phone, email)
- Data cleaning and validation
- Duplicate removal
- Excel/CSV export
- CAPTCHA detection and handling
- Rate limiting to avoid blocks
- Incremental backup system
- Automatic US/UK market detection
- Persistent URL tracking per keyword (never scrapes same site twice for each keyword)

## Output

Results are saved in the `output/` folder:

- Excel files (.xlsx)
- CSV files (.csv)
- Backup files (.json)
- URL tracking files per keyword (`scraped_urls_[keyword].json`)

## Examples

```bash
# Scrape 25 leads per keyword for dental clinics
node index.js "dental clinic California,dental clinic Texas" 25

# Scrape 50 leads per keyword for UK businesses
node index.js "startup London,tech company Manchester" 50

# Use your custom keywords from config.js
node index.js custom 30
```
