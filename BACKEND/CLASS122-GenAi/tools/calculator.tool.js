import { tool } from "@langchain/core/tools";
import * as z from "zod";
import { evaluate } from "mathjs";

export const calculatorTool = tool(
    async ({ expression }) => {
        try {
            return String(evaluate(expression));
        } catch (err) {
            return `Could not calculate: ${err.message}`;
        }
    },
    {
        name: "calculator",
        description: "Evaluate a math expression exactly, e.g. '(12.5 * 4) / 3' or '15% of 2400'.",
        schema: z.object({ expression: z.string().describe("The math expression") }),
    }
);