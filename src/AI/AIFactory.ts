import { AnthropicAdapter } from "./adaptors/anthropic.adapter.js";
import { OpenAIAdaptor } from "./adaptors/openAI.adapter.js";

export class AIFactory {
  static create(provider: string) {
    if (provider.startsWith("openai")) return new OpenAIAdaptor();
    if (provider.startsWith("anthropic")) return new AnthropicAdapter();
    throw new Error("Unsupported Provider");
  }
}
