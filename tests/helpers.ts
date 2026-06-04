import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

export async function createTestClient() {
  const transport = new StdioClientTransport({
    command: "node",
    args: ["--experimental-strip-types", "src/index.ts"],
    env: {
      SMTP_HOST: "smtp.example.com",
      SMTP_SECURE: "false",
      SMTP_PORT: "587",
      SMTP_USER: "your_username",
      SMTP_PASS: "your_password",
    },
  });

  const client = new Client(
    {
      name: "test-client",
      version: "1.0.1",
    },
    {
      capabilities: {},
    },
  );

  await client.connect(transport);
  return client;
}
