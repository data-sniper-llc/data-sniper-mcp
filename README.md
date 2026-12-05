# Data Sniper MCP Server (`Maps Scraper Pro`)

Official Model Context Protocol (MCP) connector for **[Data Sniper](https://data-sniper.com)** and **[Maps Scraper Pro](https://data-sniper.com/maps-scraper-pro)**.

Connect **Claude Desktop**, **Cursor**, **ChatGPT**, **Grok**, or **n8n** directly to your Maps Scraper Pro extension or desktop app to run multi-platform map scrapes (Google, Apple, Bing, Yandex Maps), query scraped leads, and generate 1-click `.xlsx`, `.csv`, `.json`, and `.html` exports.

---

## Quick Start

### Option 1: Direct Connect Remote SSE URL (Recommended)
Copy your personal Direct Connect URL from your [Data Sniper dashboard](https://app.data-sniper.com) and add it to your MCP client:

```text
https://app.data-sniper.com/api/v2/mcp/{YOUR_TOKEN}
```

### Option 2: Local `stdio` Bridge (`node` / `npx`)
Use this repository as a local `stdio` MCP server for clients that require a local command:

```json
{
  "mcpServers": {
    "data-sniper": {
      "command": "node",
      "args": ["/path/to/data-sniper-mcp/src/index.js"],
      "env": {
        "DATA_SNIPER_TOKEN": "YOUR_TOKEN"
      }
    }
  }
}
```

Or via `npx` once published:

```json
{
  "mcpServers": {
    "data-sniper": {
      "command": "npx",
      "args": ["-y", "data-sniper-mcp"],
      "env": {
        "DATA_SNIPER_TOKEN": "YOUR_TOKEN"
      }
    }
  }
}
```

---

## Available MCP Tools

| Tool | Description |
| :--- | :--- |
| `get_system_status` | Check whether the local scraper app/extension is online and view job counts |
| `start_scrape` | Start a map scraping job on Google, Apple, Bing, or Yandex Maps |
| `start_grid_scrape` | Run a coordinate-bounded micro-grid sweep to bypass viewport result caps |
| `start_keyword_scrape` | Queue a bulk list of search keywords sequentially |
| `scrape_active_tab` | Scrape leads for the active desktop task |
| `geocode_location` | Convert a city or region name into lat/lng bounding box coordinates |
| `get_job_status` | Check live job progress, lead count, and direct export download links |
| `list_jobs` / `get_job_history` | List recent scraping jobs and statuses |
| `get_job_leads` | Preview filtered leads (email, phone, website, social links, min rating) |
| `query_database` | Run filtered queries, counts, statistical summaries, or SQLite SQL |
| `export_job` | Generate 1-click download links (`.xlsx`, `.csv`, `.json`, `.html`) |
| `export_query_results` | Export filtered or SQL query results as `.xlsx`, `.csv`, `.json`, `.html` |
| `stop_job` | Stop a running scrape job |
| `delete_job` | Delete a job and optionally its leads |

---

## Links
- Website: https://data-sniper.com
- Maps Scraper Pro: https://data-sniper.com/maps-scraper-pro
- AI Agents & MCP: https://data-sniper.com/ai
- Documentation: https://data-sniper.com/docs
- Support: support@data-sniper.com

## License
MIT © [Data Sniper LLC](https://data-sniper.com)

