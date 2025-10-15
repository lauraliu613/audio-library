import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { streamText, convertToModelMessages } from "ai";

const openaiCompatible = createOpenAICompatible({
  name: "OpenAI Compatible",
  baseURL: process.env.OPENAI_BASE_URL!,
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { messages, model = "gpt-5" } = await req.json();

    const result = streamText({
      model: openaiCompatible(model),
      messages: convertToModelMessages(messages), // 正确用法：转换 UIMessage[] 为 ModelMessage[]
      maxOutputTokens: 4000,
      temperature: 0.7,
    });

    return result.toUIMessageStreamResponse(); // 正确用法：用于 useChat 集成
  } catch (error) {
    console.error("Chat API error:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}