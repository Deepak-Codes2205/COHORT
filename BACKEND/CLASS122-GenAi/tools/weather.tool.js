import { tool } from "@langchain/core/tools";
import * as z from "zod";

export const weatherTool = tool(
    async ({ city }) => {
        const geo = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
        ).then((r) => r.json());

        if (!geo.results?.length) return `Could not find a city named ${city}.`;

        const { latitude, longitude, name, country } = geo.results[0];
        const weather = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
            `&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
        ).then((r) => r.json());

        return JSON.stringify({ location: `${name}, ${country}`, ...weather.current });
    },
    {
        name: "get_weather",
        description: "Get the current weather for a city.",
        schema: z.object({ city: z.string().describe("City name, e.g. Dehradun") }),
    }
);