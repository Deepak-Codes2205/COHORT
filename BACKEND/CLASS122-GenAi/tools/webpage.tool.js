import { tool } from "@langchain/core/tools";
import * as z from "zod";
import * as cheerio from "cheerio";

export const webpageTool = tool(
    async ({ url }) => {
        const res = await fetch(url);
        if (!res.ok) return `Failed to open page (status ${res.status}).`;
        const $ = cheerio.load(await res.text());
        $("script, style, nav, footer, noscript").remove();
        const text = $("body").text().replace(/\s+/g, " ").trim();
        return text.slice(0, 6000); // keep it small so it fits the model's context
    },
    {
        name: "read_webpage",
        description: "Open a URL and return the text of the page so it can be read or summarized.",
        schema: z.object({ url: z.string().url().describe("Full page URL") }),
    }
);