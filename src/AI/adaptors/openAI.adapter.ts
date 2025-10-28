import axios from "axios";

export class OpenAIAdaptor {
  async generate(prompt: string) {
    const res = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [{ role: "system", content: prompt }],
        response_format: { type: "json_object" },
      },
      {
        headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
      }
    );
    return { json: JSON.parse(res.data.choices[0].message.content) };
  }
}
