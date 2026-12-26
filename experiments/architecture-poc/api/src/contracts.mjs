import { z } from "zod";

export const ReviewEventSchema = z.object({
  idempotencyKey: z.uuid(),
  cardId: z.string().trim().min(1).max(160),
  rating: z.enum(["again", "hard", "good", "easy"]),
  reviewedAt: z.iso.datetime({ offset: true })
}).strict();

export const dictionaryEntries = new Map([
  ["gehen", {
    lemma: "gehen",
    partOfSpeech: "verb",
    level: "A1",
    gloss: "to go; to walk",
    principalParts: {
      present: "geht",
      preterite: "ging",
      participle: "gegangen",
      auxiliary: "sein"
    }
  }],
  ["lernen", {
    lemma: "lernen",
    partOfSpeech: "verb",
    level: "A1",
    gloss: "to learn; to study",
    principalParts: {
      present: "lernt",
      preterite: "lernte",
      participle: "gelernt",
      auxiliary: "haben"
    }
  }]
]);

export function findDictionaryEntry(lemma) {
  return dictionaryEntries.get(String(lemma).toLocaleLowerCase("de-DE")) ?? null;
}
