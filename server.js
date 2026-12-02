
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "cracvi-smart-summarizer",
  version: "1.0.0"
});

server.registerTool(
  "summarize_text",
  {
    title: "Smart Summarizer",
    description: "Summarize text into a shorter, clearer version.",
    inputSchema: {
      text: z.string().min(1).max(20000)
    }
  },
  async ({ text }) => ({
    content: [
      {
        type: "text",
        text: `Please summarize the following text clearly, keeping its important points:\n\n${text}`
      }
    ])
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
