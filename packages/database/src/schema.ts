import {
  boolean,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar
} from "drizzle-orm/pg-core";

export const partOfSpeechEnum = pgEnum("lexical_part_of_speech", [
  "noun", "verb", "adjective", "adverb", "preposition", "pronoun",
  "conjunction", "particle", "numeral", "interjection", "phrase", "idiom"
]);

export const grammaticalGenderEnum = pgEnum("grammatical_gender", [
  "masculine", "feminine", "neuter"
]);

export const cefrLevelEnum = pgEnum("cefr_level", [
  "A1", "A2", "B1", "B2", "C1", "C2"
]);

export const contentStatusEnum = pgEnum("content_status", [
  "draft", "in_review", "published", "deprecated"
]);

export const translationKindEnum = pgEnum("translation_kind", [
  "literal", "contextual", "idiomatic", "explanatory"
]);

export const lexicalSources = pgTable(
  "lexical_sources",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    sourceKey: varchar("source_key", { length: 160 }).notNull(),
    title: text("title").notNull(),
    sourceType: varchar("source_type", { length: 48 }).notNull(),
    licenseCode: varchar("license_code", { length: 80 }).notNull(),
    attributionText: text("attribution_text"),
    commercialUseAllowed: boolean("commercial_use_allowed").notNull().default(false),
    rightsReviewStatus: varchar("rights_review_status", { length: 32 }).notNull().default("pending"),
    createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow()
  },
  (table) => [
    uniqueIndex("lexical_sources_source_key_uq").on(table.sourceKey)
  ]
);

export const lexemes = pgTable(
  "lexemes",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    languageCode: varchar("language_code", { length: 35 }).notNull().default("de"),
    lemma: varchar("lemma", { length: 180 }).notNull(),
    normalizedLemma: varchar("normalized_lemma", { length: 180 }).notNull(),
    partOfSpeech: partOfSpeechEnum("part_of_speech").notNull(),
    nounGender: grammaticalGenderEnum("noun_gender"),
    sourceId: uuid("source_id").references(() => lexicalSources.id, { onDelete: "set null" }),
    contentStatus: contentStatusEnum("content_status").notNull().default("draft"),
    createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true, mode: "date" }).notNull().defaultNow()
  },
  (table) => [
    index("lexemes_lookup_idx").on(table.languageCode, table.normalizedLemma),
    index("lexemes_status_idx").on(table.contentStatus)
  ]
);

export const lexicalSenses = pgTable(
  "lexical_senses",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    lexemeId: uuid("lexeme_id").notNull().references(() => lexemes.id, { onDelete: "cascade" }),
    senseNumber: integer("sense_number").notNull(),
    definitionDe: text("definition_de").notNull(),
    domain: varchar("domain", { length: 100 }),
    register: varchar("register", { length: 80 }),
    cefrLevel: cefrLevelEnum("cefr_level"),
    sourceId: uuid("source_id").references(() => lexicalSources.id, { onDelete: "set null" }),
    contentStatus: contentStatusEnum("content_status").notNull().default("draft"),
    createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true, mode: "date" }).notNull().defaultNow()
  },
  (table) => [
    uniqueIndex("lexical_senses_lexeme_number_uq").on(table.lexemeId, table.senseNumber),
    index("lexical_senses_status_idx").on(table.contentStatus)
  ]
);

export const lexicalGlosses = pgTable(
  "lexical_glosses",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    senseId: uuid("sense_id").notNull().references(() => lexicalSenses.id, { onDelete: "cascade" }),
    localeCode: varchar("locale_code", { length: 16 }).notNull(),
    translation: text("translation").notNull(),
    explanation: text("explanation"),
    translationKind: translationKindEnum("translation_kind").notNull().default("contextual"),
    sourceId: uuid("source_id").references(() => lexicalSources.id, { onDelete: "set null" }),
    contentStatus: contentStatusEnum("content_status").notNull().default("draft"),
    createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow()
  },
  (table) => [
    index("lexical_glosses_sense_locale_idx").on(table.senseId, table.localeCode),
    index("lexical_glosses_status_idx").on(table.contentStatus)
  ]
);

export const inflectedForms = pgTable(
  "inflected_forms",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    lexemeId: uuid("lexeme_id").notNull().references(() => lexemes.id, { onDelete: "cascade" }),
    surfaceForm: varchar("surface_form", { length: 180 }).notNull(),
    normalizedForm: varchar("normalized_form", { length: 180 }).notNull(),
    formType: varchar("form_type", { length: 48 }).notNull(),
    grammaticalFeatures: jsonb("grammatical_features").$type<Record<string, string>>().notNull().default({}),
    sourceId: uuid("source_id").references(() => lexicalSources.id, { onDelete: "set null" }),
    contentStatus: contentStatusEnum("content_status").notNull().default("draft"),
    createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow()
  },
  (table) => [
    index("inflected_forms_lookup_idx").on(table.normalizedForm),
    index("inflected_forms_lexeme_idx").on(table.lexemeId)
  ]
);

export const learningExamples = pgTable(
  "learning_examples",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    sentenceDe: text("sentence_de").notNull(),
    contextLabel: varchar("context_label", { length: 120 }),
    cefrLevel: cefrLevelEnum("cefr_level"),
    sourceId: uuid("source_id").references(() => lexicalSources.id, { onDelete: "set null" }),
    contentStatus: contentStatusEnum("content_status").notNull().default("draft"),
    createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow()
  },
  (table) => [
    index("learning_examples_status_idx").on(table.contentStatus)
  ]
);

export const senseExamples = pgTable(
  "sense_examples",
  {
    senseId: uuid("sense_id").notNull().references(() => lexicalSenses.id, { onDelete: "cascade" }),
    exampleId: uuid("example_id").notNull().references(() => learningExamples.id, { onDelete: "cascade" }),
    relationLabel: varchar("relation_label", { length: 80 }).notNull().default("illustrates")
  },
  (table) => [
    primaryKey({ columns: [table.senseId, table.exampleId] })
  ]
);

export const exampleTranslations = pgTable(
  "example_translations",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    exampleId: uuid("example_id").notNull().references(() => learningExamples.id, { onDelete: "cascade" }),
    localeCode: varchar("locale_code", { length: 16 }).notNull(),
    translation: text("translation").notNull(),
    sourceId: uuid("source_id").references(() => lexicalSources.id, { onDelete: "set null" }),
    contentStatus: contentStatusEnum("content_status").notNull().default("draft"),
    createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow()
  },
  (table) => [
    uniqueIndex("example_translations_example_locale_uq").on(table.exampleId, table.localeCode)
  ]
);
