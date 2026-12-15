import { tool } from "@langchain/core/tools";
import * as z from "zod";
import { sendEmail } from "./mail.service.js";
import { rl } from "../rl.js";

export const emailTool = tool(
    async ({ to, subject, html }) => {
        console.log(`\n\x1b[33mAI wants to send an email\x1b[0m\nTo: ${to}\nSubject: ${subject}\n${html}\n`);
        const answer = await rl.question("Send this email? (y/n): ");
        if (answer.trim().toLowerCase() !== "y") {
            return "User rejected the email. It was NOT sent.";
        }
        return await sendEmail({ to, subject, html });
    },
    {
        name: "send_email",
        description: "Send an email. The user will be asked to confirm before it is sent.",
        schema: z.object({
            to: z.string().describe("Recipient email address"),
            subject: z.string().describe("Email subject"),
            html: z.string().describe("Email body in HTML"),
        }),
    }
);