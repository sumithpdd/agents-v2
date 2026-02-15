import "dotenv/config";

import { generateText, stepCountIs, tool, type ModelMessage } from "ai";
import { openai } from "@ai-sdk/openai";

import { getTracer, Laminar} from "@lmnr-ai/lmnr";


import { tools } from "./tools/index.ts";
import { executeTools } from "./executeTool.ts";
import { SYSTEM_PROMPT } from "./system/prompt.ts";
import type { AgentCallbacks } from "../types.ts";

const MODEL_NAME = "gpt-5-mini";

Laminar.initialize({
  projectApiKey: process.env.LAMINAR_PROJECT_API_KEY,
});

export const runAgent = async (
  userMessage: string,
  conversationHistory: ModelMessage[],
  callbacks: AgentCallbacks
) => {
  const { text, toolCalls } = await generateText({
    model: openai(MODEL_NAME),
    prompt: userMessage,
    system: SYSTEM_PROMPT,
    tools: tools,
    stopWhen: stepCountIs(1),
    experimental_telemetry:{
      isEnabled: true,
      tracer: getTracer(),
    }
  });

  await Laminar.flush();

  toolCalls.forEach(async (toolCall) => {
    const result = await executeTools(toolCall.toolName as any, toolCall.input);
    console.log(result);
  });
  console.log(text, toolCalls);
};

//runAgent("What is the current time right now?");