import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import * as z from "zod";

const mcpServer = new McpServer({
  name: "host-time-tool",
  version: "1.0.0",
});

// Define the get_host_time tool
mcpServer.tool(
  "get_host_time",
  "Get the current date and time from the host machine (ISO format, Unix timestamp, and timezone)",
  {},
  async () => {
    const now = new Date();
    const isoTime = now.toISOString();
    const timestamp = now.getTime();
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(
            {
              iso: isoTime,
              timestamp: timestamp,
              timezone: timezone,
            },
            null,
            2
          ),
        },
      ],
    };
  }
);

// Start the server with stdio transport
async function main() {
  const transport = new StdioServerTransport();
  await mcpServer.connect(transport);
  console.error("MCP Time Server running on stdio");
}

main().catch((error) => {
  console.error("Server error:", error);
  process.exit(1);
});
