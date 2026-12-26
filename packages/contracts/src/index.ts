import { z } from "zod";

export const PartOfSpeechSchema = z.enum([
  "noun",
  "verb",
  "adjective",
  "adverb",
  "preposition",
  "pronoun",
  "conjunction",
  "particle",
  "numeral",
  "interjection",
  "phrase",
  "idiom"
]);

export const GrammaticalGenderSchema = z.enum([
  "masculine",
  "feminine",
  "neuter"
]);

export const CefrLevelSchema = z.enum([
  "A1",
  "A2",
  "B1",
  "B2",
  "C1",
  "C2"
]);

export const ContentStatusSchema = z.enum([
  "draft",
  "in_review",
  "published",
  "deprecated"
]);

export const LemmaParamSchema = z.string().trim().min(1).max(180);

export const DictionaryLookupQuerySchema = z.object({
  locale: z
    .string()
    .trim()
    .regex(/^[a-z]{2,3}(?:-[A-Z]{2})?$/)
    .default("ar")
}).strict();

export const DictionaryGlossSchema = z.object({
  locale: z.string(),
  translation: z.string(),
  explanation: z.string().nullable(),
  translationKind: z.enum([
    "literal",
    "contextual",
    "idiomatic",
    "explanatory"
  ])
});

export const DictionaryExampleSchema = z.object({
  id: z.uuid(),
  sentenceDe: z.string(),
  contextLabel: z.string().nullable(),
  cefrLevel: CefrLevelSchema.nullable(),
  translation: z.string().nullable()
});

export const DictionarySenseSchema = z.object({
  id: z.uuid(),
  senseNumber: z.number().int().positive(),
  definitionDe: z.string(),
  domain: z.string().nullable(),
  register: z.string().nullable(),
  cefrLevel: CefrLevelSchema.nullable(),
  contentStatus: ContentStatusSchema,
  glosses: z.array(DictionaryGlossSchema),
  examples: z.array(DictionaryExampleSchema)
});

export const DictionaryFormSchema = z.object({
  id: z.uuid(),
  surfaceForm: z.string(),
  formType: z.string(),
  grammaticalFeatures: z.record(z.string(), z.unknown())
});

export const DictionaryEntrySchema = z.object({
  id: z.uuid(),
  languageCode: z.string(),
  lemma: z.string(),
  partOfSpeech: PartOfSpeechSchema,
  nounGender: GrammaticalGenderSchema.nullable(),
  contentStatus: ContentStatusSchema,
  senses: z.array(DictionarySenseSchema),
  forms: z.array(DictionaryFormSchema)
});

export const DictionaryLookupResponseSchema = z.object({
  lookup: z.string(),
  normalizedLookup: z.string(),
  matchedBy: z.enum(["lemma", "inflected_form"]),
  locale: z.string(),
  entries: z.array(DictionaryEntrySchema)
});

export type DictionaryLookupQuery = z.infer<
  typeof DictionaryLookupQuerySchema
>;

export type DictionaryLookupResponse = z.infer<
  typeof DictionaryLookupResponseSchema
>;

export function normalizeGermanLookup(value: string): string {
  return value
    .normalize("NFC")
    .trim()
    .toLocaleLowerCase("de-DE");
}
