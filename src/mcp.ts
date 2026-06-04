import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod/v3";

import EmailService from "./email-service.ts";

export const server = new McpServer({
  name: "@teysonlorenzon/mailer-mcp",
  version: "0.0.1",
});

const sendEmailInputSchema = {
  to: z.string().describe("The recipient's email address"),
  subject: z.string().describe("The email subject"),
  text: z.string().describe("The email body"),
  html: z
    .string()
    .optional()
    .describe("The email body in HTML format (optional)"),
};

server.registerTool(
  "send_email",
  {
    description: "Send an email",
    inputSchema: sendEmailInputSchema,
    outputSchema: {
      success: z.boolean().describe("Whether the email was sent successfully"),
    },
  },
  async ({ to, subject, text, html }) => {
    try {
      await new EmailService().sendEmail({ to, subject, text, html });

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
    argsSchema: sendEmailInputSchema,
  },
  ({ to, subject, text, html }) => ({
    messages: [
      {
        role: "user",
        content: {
          type: "text",
          text: `Please send the following email using the send_email tool.\nTo: ${to}\nSubject: ${subject}\nText: ${text}\n${html ? `HTML: ${html}` : ""}`,
        },
      },
    ],
  }),
);
