import { tools } from "./tools/index.ts";

export type ToolName = keyof typeof tools;

export const executeTools = async (toolName: ToolName, args: unknown) => {
    const tool = tools[toolName];
    if (!tool) {
        return "Sorry, this tool is not ready yet, use something else or better yet, build it yourself.";
    }
    const execute = await tool.execute!;

    const result = await execute(args as any,{
        toolCallId: crypto.randomUUID(),
        messages: [],
    });

    return String(result);
};
 