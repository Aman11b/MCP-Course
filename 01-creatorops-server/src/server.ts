import { McpServer } from "@modelcontextprotocol/server";
import { minLength, z } from "zod";
import {
  categories,
  difficulties,
  editorialGuidelines,
  findIdeas,
  findLaunchBrief,
} from "./data.ts";

const editorialGuidelinesUri = "creatorops://guidelines/editorial";

function result(data: Record<string, unknown>) {
  return {
    structuredContent: data,
    content: [{ type: "text" as const, text: JSON.stringify(data) }],
  };
}

export function createCreatorOpsServer() {
  const server = new McpServer({
    name: "creatorops",
    version: "0.1.0",
  });

  server.registerTool(
    "greet",
    {
      description: "Greet someone by there name",
      inputSchema: z.object({ name: z.string().trim().min(1) }),
    },
    ({ name }) => ({
      content: [{ type: "text", text: `Hi, ${name}` }],
    }),
  );

  server.registerTool(
    "add",
    {
      description: "Add two numbers",
      inputSchema: z.object({
        x: z.number(),
        y: z.number(),
      }),
    },
    ({ x, y }) => ({
      content: [{ type: "text", text: `addition is ${x + y}` }],
    }),
  );

  server.registerTool(
    "list_content_ideas",
    {
      description: "List video idead and there IDs",
      inputSchema: z.object({
        categories: z.enum(categories).optional().describe("Topic Category"),
        maxDifficulty: z
          .enum(difficulties)
          .optional()
          .describe("Highest difficulty level to include"),
      }),
    },
    ({ categories, maxDifficulty }) =>
      result({ ideas: findIdeas(categories, maxDifficulty) }),
  );

  server.registerTool(
    "get_launch_breif",
    {
      description: "Get recording hours",
      inputSchema: z.object({
        ideadId: z.string().trim().min(1).describe("ID from list"),
        availableDays: z
          .number()
          .int()
          .min(1)
          .max(30)
          .optional()
          .describe("Days of prep and recording."),
      }),
    },
    ({ ideadId, availableDays }) => {
      const brief = findLaunchBrief(ideadId, availableDays);

      if (!brief) {
        return {
          isError: true,
          content: [{ type: "text", text: `Unknown idea id ${ideadId}` }],
        };
      }

      return result(brief);
    },
  );

  server.registerResource(
    "editorial-guidelines",
    editorialGuidelinesUri,
    {
      title: "Creatorops editorial guidelines",
      description: "Channel rules for videos",
      mimeType: "text/markdown",
    },
    (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: editorialGuidelines,
        },
      ],
    }),
  );

  server.registerPrompt(
    "Plan_next_video",
    {
      title: "Plan next video",
      description: "Recommend a video from backlog",
      argsSchema: z.object({
        focusArea: z.enum(categories).describe("Backend category"),
      }),
    },
    ({ focusArea }) => ({
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `Paln a video in the ${focusArea} category using ${editorialGuidelinesUri} call list_content_ideas for ${focusArea}, pIck on and call get_l if the user gives a number of days, pass it as availabilityDays `,
          },
        },
      ],
    }),
  );

  return server;
}
