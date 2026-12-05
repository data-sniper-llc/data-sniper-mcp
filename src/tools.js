export const MCP_INSTRUCTIONS = `You are connected to the Maps Scraper Pro MCP server by Data Sniper.

Capabilities & Guidelines:
1. Multi-Platform Map Scraping: Scrape leads from Google Maps, Apple Maps, Bing Maps, or Yandex Maps using 'start_scrape', 'start_grid_scrape', or 'start_keyword_scrape'.
2. Job Management:
   - Check real-time progress, status, and lead count using 'get_job_status'.
   - List recent scraping jobs using 'list_jobs'.
   - Retrieve filtered leads using 'get_job_leads' or analyze data using 'query_database'.
   - Stop or delete jobs using 'stop_job' or 'delete_job'.
3. Direct 1-Click Export Links:
   - When a job completes, present the direct download links (.XLSX, .CSV, .JSON, .HTML) returned by 'get_job_status', 'export_job', or 'export_query_results'.`;

export const SERVER_MCP_TOOLS = [
  {
    name: "get_system_status",
    description: "Checks if the scraper server is online and returns active, queued, and completed jobs count.",
    inputSchema: {
      type: "object",
      properties: {}
    }
  },
  {
    name: "get_extension_status",
    description: "Alias for get_system_status. Checks if the scraper server is online.",
    inputSchema: {
      type: "object",
      properties: {}
    }
  },
  {
    name: "start_scrape",
    description: "Starts a new map scanning job. Keyword is required. Platform can be 'google' (default), 'apple', 'bing', or 'yandex'. Supports optional limit.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Search query or keyword (e.g., restaurants in London)" },
        platform: { type: "string", enum: ["google", "apple", "bing", "yandex"], description: "Target maps platform" },
        scrapeSocial: { type: "boolean", description: "Whether to extract emails and social links from websites (default: true)" },
        limit: { type: "integer", description: "Maximum number of leads to scrape before stopping (e.g. 100)" }
      },
      required: ["query"]
    }
  },
  {
    name: "start_grid_scrape",
    description: "Starts a new map grid scanning job with custom boundaries. Query and gridParams are required.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Search query or keyword (e.g., restaurants)" },
        platform: { type: "string", enum: ["google", "apple", "bing", "yandex"], description: "Target maps platform" },
        scrapeSocial: { type: "boolean", description: "Whether to extract emails and social links from websites (default: true)" },
        limit: { type: "integer", description: "Maximum number of leads to scrape before stopping" },
        excludeCategories: { type: "array", items: { type: "string" }, description: "Categories to exclude from the sweep" },
        gridParams: {
          type: "object",
          description: "Grid sweep area settings",
          properties: {
            bounds: {
              type: "object",
              description: "Coordinates defining the bounding box boundary",
              properties: {
                north: { type: "number" },
                south: { type: "number" },
                east: { type: "number" },
                west: { type: "number" }
              },
              required: ["north", "south", "east", "west"]
            },
            rows: { type: "integer" },
            cols: { type: "integer" },
            zoom: { type: "integer" }
          },
          required: ["bounds"]
        }
      },
      required: ["query", "gridParams"]
    }
  },
  {
    name: "start_keyword_scrape",
    description: "Starts a bulk keyword list scanning job. Queries list is required.",
    inputSchema: {
      type: "object",
      properties: {
        queries: {
          type: "array",
          items: { type: "string" },
          description: "List of keywords or queries to search sequentially"
        },
        platform: { type: "string", enum: ["google", "apple", "bing", "yandex"], description: "Target maps platform" },
        scrapeSocial: { type: "boolean", description: "Whether to extract emails and social links from websites (default: true)" },
        limit: { type: "integer", description: "Maximum number of leads to scrape before stopping" }
      },
      required: ["queries"]
    }
  },
  {
    name: "scrape_active_tab",
    description: "In the desktop application, scrapes leads for the provided query or active scrape task.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Search query or keyword" },
        location: { type: "string", description: "Optional location filter" },
        platform: { type: "string", enum: ["google", "apple", "bing", "yandex"], description: "Target maps platform" },
        limit: { type: "integer", description: "Maximum number of leads to extract" }
      }
    }
  },
  {
    name: "geocode_location",
    description: "Geocodes a place name (e.g. 'London', 'Paris', 'New York') into latitude, longitude, and bounding box coordinates.",
    inputSchema: {
      type: "object",
      properties: {
        location: { type: "string", description: "The place name to search for" }
      },
      required: ["location"]
    }
  },
  {
    name: "get_job_status",
    description: "Checks real-time progress, status, lead count, and provides direct 1-click download links (Excel .XLSX, CSV, JSON, HTML) for a specific job.",
    inputSchema: {
      type: "object",
      properties: {
        jobId: { type: "string", description: "Optional unique job ID to inspect. Defaults to active or most recent job." }
      }
    }
  },
  {
    name: "list_jobs",
    description: "Lists recent scraping jobs with IDs, statuses, lead counts, and completion timestamps.",
    inputSchema: {
      type: "object",
      properties: {
        limit: { type: "integer", description: "Maximum number of jobs to return (default: 10, max: 25)" }
      }
    }
  },
  {
    name: "get_job_history",
    description: "Alias for list_jobs. Lists recent scraping jobs with IDs, statuses, lead counts, and completion timestamps.",
    inputSchema: {
      type: "object",
      properties: {
        limit: { type: "integer", description: "Maximum number of jobs to return (default: 10, max: 25)" }
      }
    }
  },
  {
    name: "delete_job",
    description: "Permanently deletes a scraping job and optionally its associated leads from the database.",
    inputSchema: {
      type: "object",
      properties: {
        jobId: { type: "string", description: "Optional unique job ID to delete. Defaults to active or latest job." },
        deleteLeads: { type: "boolean", description: "Whether to delete leads associated with the job (default: true)" },
        all: { type: "boolean", description: "Set to true to delete ALL jobs and clear all leads" }
      }
    }
  },
  {
    name: "get_job_leads",
    description: "Retrieves a preview sample of scraped leads for a job with filtering options (hasEmail, hasPhone, hasSocial, minRating, minReviews, fields).",
    inputSchema: {
      type: "object",
      properties: {
        jobId: { type: "string", description: "Optional unique job ID to fetch leads for." },
        take: { type: "integer", description: "Number of records to retrieve (default: 10, max: 25)" },
        skip: { type: "integer", description: "Number of records to skip (default: 0)" },
        hasEmail: { type: "boolean", description: "Filter leads that have email addresses" },
        hasPhone: { type: "boolean", description: "Filter leads that have phone numbers" },
        hasWebsite: { type: "boolean", description: "Filter leads that have websites" },
        hasSocial: { type: "boolean", description: "Filter leads that have any social media profile" },
        minRating: { type: "number", description: "Filter by minimum average rating (e.g. 4.0)" },
        minReviews: { type: "integer", description: "Filter by minimum reviews count" },
        city: { type: "string", description: "Filter by city name" },
        keyword: { type: "string", description: "Filter by keyword substring" },
        fields: {
          type: "array",
          items: { type: "string" },
          description: "Specific fields to return (e.g. ['name', 'phone', 'emails', 'website'])"
        }
      }
    }
  },
  {
    name: "get_extension_leads",
    description: "Alias for get_job_leads. Retrieves a preview sample of scraped leads with filtering options.",
    inputSchema: {
      type: "object",
      properties: {
        jobId: { type: "string", description: "Optional unique job ID to fetch leads for." },
        take: { type: "integer", description: "Number of records to retrieve" },
        skip: { type: "integer", description: "Number of records to skip" }
      }
    }
  },
  {
    name: "stop_job",
    description: "Cancels/stops a running scraper job. Defaults to the currently active running job if jobId is omitted.",
    inputSchema: {
      type: "object",
      properties: {
        jobId: { type: "string", description: "Optional unique job ID to stop." }
      }
    }
  },
  {
    name: "export_job",
    description: "Generates direct, one-click download links for Excel (.XLSX), CSV, JSON, and HTML containing scraped leads with optional filters.",
    inputSchema: {
      type: "object",
      properties: {
        jobId: { type: "string", description: "Optional job ID. Defaults to active or latest job." },
        hasEmail: { type: "boolean", description: "Export only leads with email" },
        hasPhone: { type: "boolean", description: "Export only leads with phone" },
        hasWebsite: { type: "boolean", description: "Export only leads with website" },
        hasSocial: { type: "boolean", description: "Export only leads with any social media link" },
        socialPlatform: { type: "string", enum: ["tiktok", "instagram", "facebook", "linkedin", "twitter", "youtube", "whatsapp"] },
        city: { type: "string", description: "Filter by city" },
        keyword: { type: "string", description: "Filter by keyword" },
        columns: { type: "array", items: { type: "string" }, description: "Specific columns to include" },
        format: { type: "string", enum: ["xlsx", "csv", "json", "html"], description: "Export format (default: xlsx)" }
      }
    }
  },
  {
    name: "query_database",
    description: "Query and analyze scraped leads across jobs with SQL, counts, statistical summaries, and filters.",
    inputSchema: {
      type: "object",
      properties: {
        jobId: { type: "string", description: "Optional job ID." },
        sql: { type: "string", description: "Optional SQLite SQL query to filter or aggregate leads" },
        allJobs: { type: "boolean", description: "Query across all historical leads" },
        hasEmail: { type: "boolean" },
        hasPhone: { type: "boolean" },
        hasWebsite: { type: "boolean" },
        hasSocial: { type: "boolean" },
        minRating: { type: "number" },
        minReviews: { type: "integer" },
        city: { type: "string" },
        category: { type: "string" },
        keyword: { type: "string" },
        query: { type: "string" },
        countOnly: { type: "boolean" },
        summaryOnly: { type: "boolean" },
        limit: { type: "integer" },
        offset: { type: "integer" },
        fields: { type: "array", items: { type: "string" } }
      }
    }
  },
  {
    name: "export_query_results",
    description: "Generates direct, one-click download links (.XLSX, .CSV, .JSON, .HTML) for filtered leads or SQL query results.",
    inputSchema: {
      type: "object",
      properties: {
        jobId: { type: "string" },
        sql: { type: "string" },
        hasEmail: { type: "boolean" },
        hasPhone: { type: "boolean" },
        hasSocial: { type: "boolean" },
        socialPlatform: { type: "string", enum: ["tiktok", "instagram", "facebook", "linkedin", "twitter", "youtube", "whatsapp"] },
        columns: { type: "array", items: { type: "string" } },
        keyword: { type: "string" },
        city: { type: "string" },
        format: { type: "string", enum: ["xlsx", "csv", "json", "html"] }
      }
    }
  }
];

