import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

import { z } from "zod/v3";
import { createEmailTransporter, sendEmail } from "./service.ts";

export const server = new McpServer({
  name: "@teysonlorenzon/mailer-mcp",
  version: "0.0.1",
});

server.registerTool(
  "send_email",
  {
    description: "Send an email",
    inputSchema: {
      from: z.string().describe("The sender's email address"),
      to: z.string().describe("The recipient's email address"),
      subject: z.string().describe("The email subject"),
      text: z.string().describe("The email body"),
    },
    outputSchema: {
      success: z.boolean().describe("Whether the email was sent successfully"),
    },
  },
  async ({ from, to, subject, text }) => {
    try {
      const transporter = createEmailTransporter({
        host: process.env.SMTP_HOST!,
        port: parseInt(process.env.SMTP_PORT as string),
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER!,
          pass: process.env.SMTP_PASS!,
        },
      });

      await sendEmail(transporter, { from, to, subject, text });

      return {
        content: [{ type: "text", text: "Email sent successfully!" }],
        structuredContent: { success: true },
      };
    } catch (error) {
      return {
        isError: true,
        content: [
          {
            type: "text",
            text: `Failed to send email! Error details: ${error instanceof Error ? error.message : String(error)}`,
          },
        ],
      };
    }
  },
);

server.registerResource(
  "mailer://info",
  "mailer://info",
  {
    description:
      "Describes sending emails via a mailer containing the input and output requirements used by this server",
  },
  () => ({
    contents: [
      {
        uri: "mailer://info",
        mimeType: "text/plain",
        text: `This server allows sending emails via the send_email tool.`.trim(),
      },
    ],
  }),
);

server.registerPrompt(
  "send_email_prompt",
  {
    description: "Prompt to send an email using the send_email tool",
    argsSchema: {
      from: z.string().describe("The sender's email address"),
      to: z.string().describe("The recipient's email address"),
      subject: z.string().describe("The email subject"),
      text: z.string().describe("The email body"),
    },
  },
  ({ from, to, subject, text }) => ({
    messages: [
      {
        role: "user",
        content: {
          type: "text",
          text: `Please send the following email using the send_email tool.\nFrom: ${from}\nTo: ${to}\nSubject: ${subject}\nText: ${text}`,
        },
      },
    ],
  }),
);
