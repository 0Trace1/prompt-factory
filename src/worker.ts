import { AIFactory } from "./AI/AIFactory.js";
import { prisma } from "./db/prisma.js";
import { validateResponse } from "./utils/schemaValidator.js";
import { buildSystemPrompt } from "./utils/systemPrompt.js";

async function retryWithBackoff(
  fn: () => Promise<any>,
  retries = 3,
  delay = 1000
) {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (err: any) {
      const status = err.response?.status || err.status;

      if (status === 429 && i < retries - 1) {
        const wait = delay * Math.pow(2, i);
        console.warn(` Rate limited by OpenAI. Retrying in ${wait}ms...`);
        await new Promise((res) => setTimeout(res, wait));
      } else {
        console.error("OpenAI error:", err.response?.data || err.message);
        throw err;
      }
    }
  }
}

export async function handleJob(job: any) {
  try {
    const { threadId, userMessage, prompt, provider, responseSchema } = job;

    console.log(
      `Handling job for thread ${threadId} with provider ${provider}...`
    );

    const history = await prisma.message.findMany({
      where: { threadId },
      orderBy: { createdAt: "desc" },
      take: 10,
    });

    const systemPrompt = buildSystemPrompt(prompt, history, userMessage);
    const llm = AIFactory.create(provider);

    // Retry if OpenAI throws 429
    const llmResponse = await retryWithBackoff(() =>
      llm.generate(systemPrompt)
    );

    const validResponse = validateResponse(llmResponse.json, responseSchema);

    const saved = await prisma.message.create({
      data: {
        threadId,
        content: validResponse,
        role: "assistant",
      },
    });

    console.log("Job processed and saved successfully.");
    return saved;
  } catch (error) {
    console.error("Error occurred while handling job:", error);
    return { error: "Job failed", details: (error as Error).message };
  }
}
