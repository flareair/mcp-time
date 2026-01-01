import { describe, test, expect, beforeAll, afterAll } from "bun:test";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import type { TextContent } from "@modelcontextprotocol/sdk/types.js";

describe("MCP Time Server", () => {
  let client: Client;
  let transport: StdioClientTransport;

  beforeAll(async () => {
    // Create the client
    client = new Client(
      {
        name: "test-client",
        version: "1.0.0",
      },
      {
        capabilities: {},
      }
    );

    // Create stdio transport to communicate with the server
    transport = new StdioClientTransport({
      command: "bun",
      args: ["run", "server.ts"],
    });

    // Connect to the server
    await client.connect(transport);
  });

  afterAll(async () => {
    // Close the connection
    await client.close();
  });

  test("server should connect successfully", () => {
    expect(client).toBeDefined();
  });

  test("should list available tools", async () => {
    const toolsList = await client.listTools();
    expect(toolsList.tools).toBeDefined();
    expect(toolsList.tools.length).toBeGreaterThan(0);
  });

  test("should have get_host_time tool", async () => {
    const toolsList = await client.listTools();
    const hostTimeTool = toolsList.tools.find(
      (tool) => tool.name === "get_host_time"
    );

    expect(hostTimeTool).toBeDefined();
    expect(hostTimeTool?.name).toBe("get_host_time");
    expect(hostTimeTool?.description).toBeTruthy();
  });

  test("should return time data when calling get_host_time", async () => {
    const result = await client.callTool({
      name: "get_host_time",
      arguments: {},
    });

    expect(result).toBeDefined();
    expect(result.content).toBeDefined();
    expect(Array.isArray(result.content)).toBe(true);

    // Type guard: verify content is an array before accessing length
    if (!Array.isArray(result.content)) {
      throw new Error("Expected content to be an array");
    }
    expect(result.content.length).toBeGreaterThan(0);
  });

  test("get_host_time should return valid time data", async () => {
    const result = await client.callTool({
      name: "get_host_time",
      arguments: {},
    });

    // Type guard: verify content is an array
    if (!Array.isArray(result.content) || result.content.length === 0) {
      throw new Error("Expected content to be a non-empty array");
    }

    const content = result.content[0];
    expect(content.type).toBe("text");

    // Type guard: verify it's text content before accessing text property
    if (content.type !== "text") {
      throw new Error(
        `Expected content type to be "text", got "${content.type}"`
      );
    }

    const textContent = content as TextContent;
    const data = JSON.parse(textContent.text);

    // Check that all required fields exist
    expect(data.iso).toBeDefined();
    expect(data.timestamp).toBeDefined();
    expect(data.timezone).toBeDefined();

    // Validate ISO format
    expect(typeof data.iso).toBe("string");
    expect(new Date(data.iso).toISOString()).toBe(data.iso);

    // Validate timestamp is a number and reasonable
    expect(typeof data.timestamp).toBe("number");
    expect(data.timestamp).toBeGreaterThan(0);

    // Validate timezone is a string
    expect(typeof data.timezone).toBe("string");
    expect(data.timezone.length).toBeGreaterThan(0);
  });

  test("get_host_time should return current time", async () => {
    const beforeCall = Date.now();

    const result = await client.callTool({
      name: "get_host_time",
      arguments: {},
    });

    const afterCall = Date.now();

    // Type guard: verify content is an array
    if (!Array.isArray(result.content) || result.content.length === 0) {
      throw new Error("Expected content to be a non-empty array");
    }

    const content = result.content[0];

    // Type guard: verify it's text content before accessing text property
    if (content.type !== "text") {
      throw new Error(
        `Expected content type to be "text", got "${content.type}"`
      );
    }

    const textContent = content as TextContent;
    const data = JSON.parse(textContent.text);

    // Timestamp should be between before and after the call
    expect(data.timestamp).toBeGreaterThanOrEqual(beforeCall);
    expect(data.timestamp).toBeLessThanOrEqual(afterCall);
  });
});
