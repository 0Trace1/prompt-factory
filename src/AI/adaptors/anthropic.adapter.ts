import axios from "axios";

export class AnthropicAdapter {
  async generate(prompt: string) {
    const url = "https://api.anthropic.com/v1/messages";

    const headers = {
      "x-api-key": process.env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
      "Content-Type": "application/json",
    };

    const data = {
      model: "claude-3-sonnet-20240229",
      max_tokens: 1000,
      system: "You are a helpful assistant that always responds in JSON.",
      messages: [
        {
          role: "user",
          content: [{ type: "text", text: prompt }],
        },
      ],
    };

    const res = await axios.post(url, data, { headers });
    return res.data;
  }
}
