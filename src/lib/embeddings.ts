import OpenAI from "openai";

const MODEL = process.env.OPENAI_EMBEDDING_MODEL ?? "text-embedding-3-small";

export async function embedQuery(text: string): Promise<number[]> {
  const batch = await embedTexts([text]);
  return batch[0] ?? [];
}

export async function embedTexts(texts: string[]): Promise<number[][]> {
  const key = process.env.OPENAI_API_KEY;
  if (!key) throw new Error("OPENAI_API_KEY is not set");
  const openai = new OpenAI({ apiKey: key });
  const out: number[][] = [];
  const size = 64;
  for (let i = 0; i < texts.length; i += size) {
    const slice = texts.slice(i, i + size).map((t) => t.slice(0, 8000));
    const res = await openai.embeddings.create({
      model: MODEL,
      input: slice,
    });
    const sorted = [...res.data].sort((a, b) => a.index - b.index);
    for (const d of sorted) {
      if (!d.embedding) throw new Error("Empty embedding row");
      out.push(d.embedding);
    }
  }
  return out;
}
