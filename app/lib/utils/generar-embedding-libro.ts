import OpenAI from "openai";
import { sql } from "../db";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function generarEmbeddingLibro(libroId: number, texto: string) {
  try {
    const embedding = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input: texto,
    });
    const vector = embedding.data[0].embedding;

    // ✅ Convierte a formato pgvector
    const vectorStr = `[${vector.join(",")}]`;

    await sql`
  UPDATE libros
  SET embedding = ${vectorStr}::vector
  WHERE id = ${libroId};
`;

    console.log(`✅ Embedding generado para libro ID ${libroId}`);
  } catch (error) {
    console.error(`❌ Error generando embedding para libro ${libroId}:`, error);
  }
}
