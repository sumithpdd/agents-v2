import "dotenv/config";
import{generateText, type ModelMessage} from "ai";
import { openai } from "@ai-sdk/openai";
import { SYSTEM_PROMPT } from "./system/prompt.ts";
import type { AgentCallbacks } from "../types.ts";

console.log(process.env.OPENAI_API_KEY);

const MODEL_NAME = "gpt-5-mini";

export const runHelloWorld = async (userMessage: string, 
    conversationHistory: ModelMessage[],
    callbacks: AgentCallbacks
) => {
    const { text } = await generateText({
        model: openai(MODEL_NAME),
        prompt: userMessage,
        system:SYSTEM_PROMPT,
    });
    console.log(text);
};

//runHelloWorld("Hello, how are you? Can you hear me!");
//runHelloWorld("who won t20 match on 27th jan 2026!");
