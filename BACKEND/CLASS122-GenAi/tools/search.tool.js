import { TavilySearch } from "@langchain/tavily";

export const searchTool = new TavilySearch({
    maxResults: 3,
    name: "web_search",
    description: "Search the internet for current news, facts, or anything you don't know.",
});