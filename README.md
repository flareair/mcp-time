# mcp-time

A Model Context Protocol (MCP) server that provides the host machine's local time to LLMs.

## Features

- **`get_host_time` tool** - Returns current date and time from the host machine
- **Multiple formats** - ISO 8601, Unix timestamp, and timezone identifier
- **Stdio transport** - Communicates via standard input/output
- **TypeScript** - Fully typed with the MCP SDK
- **Bun runtime** - Fast and efficient JavaScript runtime

## Installation

### Prerequisites

This project requires [Bun](https://bun.com) v1.3.5 or higher.

If you don't have Bun installed, follow the [official installation guide](https://bun.sh/docs/installation).

### Install Dependencies

```bash
bun install
```

## Available Scripts

- `bun run server` - Start the MCP server
- `bun run inspector` - Launch MCP Inspector for testing
- `bun test` - Run test suite

## Usage

### Running the Server

```bash
bun run server
```

The server runs on stdio transport and outputs:
```
MCP Time Server running on stdio
```

### Testing with MCP Inspector

The easiest way to test the server is with the MCP Inspector:

```bash
bun run inspector
```

This opens a web interface where you can:
- View available tools
- Test the `get_host_time` tool
- Inspect request/response data
- Monitor server logs

## Tool Documentation

### `get_host_time`

Get the current date and time from the host machine (ISO format, Unix timestamp, and timezone)

**Parameters:** None

**Returns:**
```json
{
  "iso": "2026-01-01T08:00:00.000Z",
  "timestamp": 1735718400000,
  "timezone": "America/Los_Angeles"
}
```

- `iso` (string) - ISO 8601 formatted timestamp
- `timestamp` (number) - Unix timestamp in milliseconds
- `timezone` (string) - IANA timezone identifier

## Development

### Running Tests

```bash
bun test
```

The test suite includes:
- Server connection tests
- Tool availability checks
- Response structure validation
- Data format verification
- Time accuracy tests

### Project Structure

```
mcp-time/
├── server.ts          # MCP server implementation
├── server.test.ts     # Test suite
├── package.json       # Dependencies and scripts
├── tsconfig.json      # TypeScript configuration
└── CLAUDE.md          # Development guidelines
```

## Tech Stack

- **Runtime:** [Bun](https://bun.com) v1.3.5+
- **MCP SDK:** @modelcontextprotocol/sdk v1.25.1
- **Validation:** Zod v4.3.4
- **Language:** TypeScript 5+

## Architecture

- **Transport:** stdio
- **Server:** McpServer from MCP SDK
- **Tool Schema:** Zod-validated (no parameters)
- **Output:** JSON-formatted text content
