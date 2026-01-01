#!/usr/bin/env bun
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

async function runTestClient() {
  console.log("🚀 Starting MCP Test Client...\n");

  // Create the client
  const client = new Client({
    name: "test-client",
    version: "1.0.0",
  }, {
    capabilities: {
      tools: {},
    }
  });

  // Create stdio transport to communicate with the server
  const transport = new StdioClientTransport({
    command: "bun",
    args: ["run", "server.ts"],
  });

  try {
    // Connect to the server
    console.log("📡 Connecting to server...");
    await client.connect(transport);
    console.log("✅ Connected to server!\n");

    // List available tools
    console.log("📋 Listing available tools...");
    const toolsList = await client.listTools();
    console.log("Available tools:", JSON.stringify(toolsList.tools, null, 2));
    console.log();

    // Test: Call get_host_time
    console.log("🧪 Test: Calling get_host_time...");
    const result = await client.callTool({
      name: "get_host_time",
      arguments: {},
    });
    console.log("Result:", JSON.stringify(result, null, 2));
    console.log();

    console.log("✨ All tests completed successfully!");

  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  } finally {
    // Close the connection
    await client.close();
    console.log("\n👋 Disconnected from server");
  }
}

runTestClient();
