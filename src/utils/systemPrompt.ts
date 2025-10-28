export function buildSystemPrompt(
  basePrompt: string,
  history: any[],
  userMsg: string
) {
  const formattedHistory = history
    .map((m) => `${m.role}:${m.context.text}`)
    .join("\n");
  return `${basePrompt}\n\Conversation:\n${formattedHistory}\nUser:${userMsg}`;
}
