import z from "zod";

const schemas = {
  financeAdvice1: z.object({
    advice: z.string(),
    reasoning: z.string(),
  }),
};

export function validateResponse(json: any, schemaName: string) {
  const schema = schemas[schemaName as keyof typeof schemas];
  if (!schema) throw new Error("Unknown Schema");
  return schema.parse(json);
}
