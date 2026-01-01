# MCP Time Server - Development Guide

MCP server that provides the host machine's local time to LLMs via the `get_host_time` tool.

**User Documentation:** See [README.md](README.md) for installation, usage, and tool documentation.

## Project Context

- **Tool name:** `get_host_time` (renamed from `get_local_time` for clarity)
- **Output format:** JSON with `iso`, `timestamp`, and `timezone` fields
- **Transport:** stdio (communicates via standard input/output)
- **Server:** Uses `McpServer` from `@modelcontextprotocol/sdk`

## Environment

**Runtime:** Bun (not Node.js)

- Use `bun <file>` instead of `node <file>` or `ts-node <file>`
- Use `bun test` instead of `jest` or `vitest`
- Use `bun build <file.html|file.ts|file.css>` instead of `webpack` or `esbuild`
- Use `bun install` instead of `npm install` or `yarn install` or `pnpm install`
- Use `bun run <script>` instead of `npm run <script>` or `yarn run <script>` or `pnpm run <script>`
- Use `bunx <package> <command>` instead of `npx <package> <command>`
- Bun automatically loads .env, so don't use dotenv

## Code Style

### TypeScript Best Practices

**Type Safety:**
- Import types from `@modelcontextprotocol/sdk/types.js` (e.g., `TextContent`)
- Use type guards instead of `any` casts
- Always validate types before accessing properties
- Throw descriptive errors for type mismatches

**Example:**
```typescript
import type { TextContent } from "@modelcontextprotocol/sdk/types.js";

// Good: Type guard with specific type
if (content.type !== "text") {
  throw new Error(`Expected content type to be "text", got "${content.type}"`);
}
const textContent = content as TextContent;

// Bad: Casting through any
const content = (result.content as any[])[0];
```

### Tool Definition

- Tool names: Use descriptive names (e.g., `get_host_time` not `get_local_time`)
- Descriptions: Be concise with format details in parentheses
- Schema: Empty object `{}` for tools with no parameters
- Output: Return JSON stringified with `null, 2` for readability

## Testing

**Framework:** Bun's built-in test framework

**Guidelines:**
- Always include type guards to prevent silent test failures
- Use `throw new Error()` in tests when types are unexpected
- Import SDK types for type safety (e.g., `TextContent`)
- Validate all returned data fields and formats

**Running Tests:**
```bash
bun test
```

**Test Coverage:**
- Server connection and initialization
- Tool availability and metadata
- Response structure (content array)
- Data validation (ISO format, timestamp, timezone)
- Time accuracy verification

## Development Workflow

1. **Make changes** to server.ts or tests
2. **Run tests** with `bun test` to verify
3. **Test manually** with `bun run inspector` for interactive testing
4. **Commit** with descriptive messages (no Claude/Anthropic references)

## Git Conventions

- Use semantic commit messages (e.g., `Refactor:`, `Add:`, `Fix:`)
- No references to Claude or Anthropic in commit messages
- User (flareair) is the commit author

## Architecture Details

**Server Setup:**
```typescript
const mcpServer = new McpServer({
  name: "host-time-tool",
  version: "1.0.0",
});
```

**Tool Registration:**
```typescript
mcpServer.tool(
  "get_host_time",
  "Description here",
  {}, // No parameters
  async () => { /* handler */ }
);
```

**Transport:**
```typescript
const transport = new StdioServerTransport();
await mcpServer.connect(transport);
```

## Dependencies

- `@modelcontextprotocol/sdk` - MCP server implementation
- `zod` - Schema validation (used by MCP SDK)
- `@types/bun` - TypeScript types for Bun
