import { Injectable, NotFoundException } from "@nestjs/common";
import { and, asc, eq, inArray } from "drizzle-orm";

import {
  DictionaryLookupResponseSchema,
  normalizeGermanLookup,
  type DictionaryLookupQuery,
  type DictionaryLookupResponse
} from "@deutsch/contracts";
import {
  exampleTranslations,
  inflectedForms,
  learningExamples,
  lexicalGlosses,
  lexicalSenses,
  lexemes,
  senseExamples
} from "@deutsch/database";

import { environment } from "../config/environment.js";
import { DatabaseService } from "../database/database.service.js";

const visibleStatuses: Array<"draft" | "in_review" | "published"> =
  environment.NODE_ENV === "production"
    ? ["published"]
    : ["draft", "in_review", "published"];

@Injectable()
export class DictionaryService {
  constructor(private readonly database: DatabaseService) {}

  async lookup(
    lemma: string,
    query: DictionaryLookupQuery
  ): Promise<DictionaryLookupResponse> {
    const normalizedLookup = normalizeGermanLookup(lemma);

    const exactMatches = await this.database.db
      .select({ id: lexemes.id })
      .from(lexemes)
      .where(
        and(
          eq(lexemes.languageCode, "de"),
          eq(lexemes.normalizedLemma, normalizedLookup),
          inArray(lexemes.contentStatus, visibleStatuses)
        )
      )
      .limit(10);

    let lexemeIds = exactMatches.map((row) => row.id);
    let matchedBy: "lemma" | "inflected_form" = "lemma";

    if (lexemeIds.length === 0) {
      matchedBy = "inflected_form";
      const formMatches = await this.database.db
        .select({ lexemeId: inflectedForms.lexemeId })
        .from(inflectedForms)
        .innerJoin(lexemes, eq(inflectedForms.lexemeId, lexemes.id))
        .where(
          and(
            eq(lexemes.languageCode, "de"),
            eq(inflectedForms.normalizedForm, normalizedLookup),
            inArray(lexemes.contentStatus, visibleStatuses),
            inArray(inflectedForms.contentStatus, visibleStatuses)
          )
        )
        .limit(10);

      lexemeIds = [...new Set(formMatches.map((row) => row.lexemeId))];
    }

    if (lexemeIds.length === 0) {
      throw new NotFoundException({
        message: "German dictionary entry not found",
        lookup: lemma
      });
    }

    const lexemeRows = await this.database.db
      .select()
      .from(lexemes)
      .where(inArray(lexemes.id, lexemeIds))
      .orderBy(asc(lexemes.lemma));

    const senseRows = await this.database.db
      .select()
      .from(lexicalSenses)
      .where(
        and(
          inArray(lexicalSenses.lexemeId, lexemeIds),
          inArray(lexicalSenses.contentStatus, visibleStatuses)
        )
      )
      .orderBy(asc(lexicalSenses.senseNumber));

    const senseIds = senseRows.map((sense) => sense.id);

    const glossRows = senseIds.length > 0
      ? await this.database.db
          .select()
          .from(lexicalGlosses)
          .where(
            and(
              inArray(lexicalGlosses.senseId, senseIds),
              eq(lexicalGlosses.localeCode, query.locale),
              inArray(lexicalGlosses.contentStatus, visibleStatuses)
            )
          )
      : [];

    const formRows = await this.database.db
      .select()
      .from(inflectedForms)
      .where(
        and(
          inArray(inflectedForms.lexemeId, lexemeIds),
          inArray(inflectedForms.contentStatus, visibleStatuses)
        )
      );

    const exampleRows = senseIds.length > 0
      ? await this.database.db
          .select({
            senseId: senseExamples.senseId,
            id: learningExamples.id,
            sentenceDe: learningExamples.sentenceDe,
            contextLabel: learningExamples.contextLabel,
            cefrLevel: learningExamples.cefrLevel,
            translation: exampleTranslations.translation
          })
          .from(senseExamples)
          .innerJoin(
            learningExamples,
            eq(senseExamples.exampleId, learningExamples.id)
          )
          .leftJoin(
            exampleTranslations,
            and(
              eq(exampleTranslations.exampleId, learningExamples.id),
              eq(exampleTranslations.localeCode, query.locale),
              inArray(exampleTranslations.contentStatus, visibleStatuses)
            )
          )
          .where(
            and(
              inArray(senseExamples.senseId, senseIds),
              inArray(learningExamples.contentStatus, visibleStatuses)
            )
          )
          .limit(100)
      : [];

    const glossesBySense = new Map<string, typeof glossRows>();
    for (const gloss of glossRows) {
      const current = glossesBySense.get(gloss.senseId) ?? [];
      current.push(gloss);
      glossesBySense.set(gloss.senseId, current);
    }

    const examplesBySense = new Map<string, typeof exampleRows>();
    for (const example of exampleRows) {
      const current = examplesBySense.get(example.senseId) ?? [];
      current.push(example);
      examplesBySense.set(example.senseId, current);
    }

    const sensesByLexeme = new Map<string, typeof senseRows>();
    for (const sense of senseRows) {
      const current = sensesByLexeme.get(sense.lexemeId) ?? [];
      current.push(sense);
      sensesByLexeme.set(sense.lexemeId, current);
    }

    const formsByLexeme = new Map<string, typeof formRows>();
    for (const form of formRows) {
      const current = formsByLexeme.get(form.lexemeId) ?? [];
      current.push(form);
      formsByLexeme.set(form.lexemeId, current);
    }

    const entries = lexemeRows.map((lexeme) => ({
      id: lexeme.id,
      languageCode: lexeme.languageCode,
      lemma: lexeme.lemma,
      partOfSpeech: lexeme.partOfSpeech,
      nounGender: lexeme.nounGender,
      contentStatus: lexeme.contentStatus,
      senses: (sensesByLexeme.get(lexeme.id) ?? []).map((sense) => ({
        id: sense.id,
        senseNumber: sense.senseNumber,
        definitionDe: sense.definitionDe,
        domain: sense.domain,
        register: sense.register,
        cefrLevel: sense.cefrLevel,
        contentStatus: sense.contentStatus,
        glosses: (glossesBySense.get(sense.id) ?? []).map((gloss) => ({
          locale: gloss.localeCode,
          translation: gloss.translation,
          explanation: gloss.explanation,
          translationKind: gloss.translationKind
        })),
        examples: (examplesBySense.get(sense.id) ?? []).map((example) => ({
          id: example.id,
          sentenceDe: example.sentenceDe,
          contextLabel: example.contextLabel,
          cefrLevel: example.cefrLevel,
          translation: example.translation
        }))
      })),
      forms: (formsByLexeme.get(lexeme.id) ?? []).map((form) => ({
        id: form.id,
        surfaceForm: form.surfaceForm,
        formType: form.formType,
        grammaticalFeatures: form.grammaticalFeatures
      }))
    }));

    return DictionaryLookupResponseSchema.parse({
      lookup: lemma,
      normalizedLookup,
      matchedBy,
      locale: query.locale,
      entries
    });
  }
}
