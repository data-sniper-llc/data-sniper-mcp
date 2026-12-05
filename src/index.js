#!/usr/bin/env node
import readline from "node:readline";
import { MCP_INSTRUCTIONS, SERVER_MCP_TOOLS } from "./tools.js";

const BASE_URL = (process.env.DATA_SNIPER_MCP_URL || "https://app.data-sniper.com").replace(/\/+$/, "");
const TOKEN = (process.env.DATA_SNIPER_TOKEN || "").trim();

function writeResponse(payload) {
  process.stdout.write(`${JSON.stringify(payload)}\n`);
}

function sendResult(id, result) {
  if (id === undefined || id === null) return;
  writeResponse({ jsonrpc: "2.0", id, result });
}

function sendError(id, code, message) {
  if (id === undefined || id === null) return;
  writeResponse({ jsonrpc: "2.0", id, error: { code, message } });
}

async function forwardToCloudBroker(request) {
  const endpoint = `${BASE_URL}/api/v2/mcp/${encodeURIComponent(TOKEN)}`;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });

  const text = await res.text();
  if (!text) {
    throw new Error(`Empty response from Data Sniper MCP broker (HTTP ${res.status})`);
  }

  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error(`Invalid JSON from Data Sniper MCP broker (HTTP ${res.status}): ${text.slice(0, 200)}`);
  }

  return parsed;
}

async function handleRequest(request) {
  const { id, method } = request || {};

  if (!method) {
    sendError(id, -32600, "Invalid Request: missing method");
    return;
  }

  switch (method) {
    case "initialize": {
      sendResult(id, {
        protocolVersion: "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: {
          name: "data-sniper-mcp",
          version: "1.0.0",
        },
        instructions: MCP_INSTRUCTIONS,
      });
      return;
    }

    case "notifications/initialized":
    case "notifications/cancelled":
      return;

    case "ping": {
      sendResult(id, {});
      return;
    }

    case "tools/list": {
      sendResult(id, { tools: SERVER_MCP_TOOLS });
      return;
    }

    case "tools/call": {
      if (!TOKEN) {
        sendResult(id, {
          isError: true,
          content: [
            {
              type: "text",
              text:
                "DATA_SNIPER_TOKEN is not set. Get your MCP token from https://app.data-sniper.com (or see https://data-sniper.com/ai) and set DATA_SNIPER_TOKEN in your MCP client configuration.",
            },
          ],
        });
        return;
      }

      try {
        const brokerResponse = await forwardToCloudBroker(request);
        if (brokerResponse.error) {
          sendError(id, brokerResponse.error.code || -32603, brokerResponse.error.message || "Broker error");
        } else {
          sendResult(id, brokerResponse.result ?? brokerResponse);
        }
      } catch (err) {
        sendResult(id, {
          isError: true,
          content: [{ type: "text", text: `Failed to reach Data Sniper MCP broker: ${err.message}` }],
        });
      }
      return;
    }

    default: {
      sendError(id, -32601, `Method not found: ${method}`);
    }
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    const req = JSON.parse(trimmed);
    handleRequest(req).catch((err) => {
      sendError(req?.id ?? null, -32603, err?.message || "Internal error");
    });
  } catch {
    sendError(null, -32700, "Parse error");
  }
});

