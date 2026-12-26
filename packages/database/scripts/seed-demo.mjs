import {
  createDatabase,
  exampleTranslations,
  inflectedForms,
  learningExamples,
  lexicalGlosses,
  lexicalSenses,
  lexicalSources,
  lexemes,
  senseExamples
} from "../dist/index.js";

const connectionString =
  process.env.DATABASE_URL ??
  "postgresql://deutsch:deutsch_dev@127.0.0.1:5432/deutsch_dev";
const sourceId = "00000000-0000-4000-8000-000000000001";

const entries = [
  {
    lexeme: {
      id: "10000000-0000-4000-8000-000000000001",
      lemma: "gehen",
      normalizedLemma: "gehen",
      partOfSpeech: "verb",
      nounGender: null
    },
    sense: {
      id: "20000000-0000-4000-8000-000000000001",
      senseNumber: 1,
      definitionDe: "sich von einem Ort zu einem anderen bewegen; oft zu Fuß",
      domain: "movement",
      cefrLevel: "A1"
    },
    glosses: [
      { localeCode: "ar", translation: "يذهب؛ ينتقل من مكان إلى آخر" },
      { localeCode: "en", translation: "to go; to move from one place to another" }
    ],
    forms: [
      {
        id: "40000000-0000-4000-8000-000000000001",
        surfaceForm: "geht",
        formType: "conjugated",
        grammaticalFeatures: { tense: "present", person: "third", number: "singular" }
      },
      {
        id: "40000000-0000-4000-8000-000000000002",
        surfaceForm: "ging",
        formType: "conjugated",
        grammaticalFeatures: { tense: "preterite", person: "third", number: "singular" }
      },
      {
        id: "40000000-0000-4000-8000-000000000003",
        surfaceForm: "gegangen",
        formType: "participle_ii",
        grammaticalFeatures: { tense: "perfect_participle" }
      }
    ],
    example: {
      id: "30000000-0000-4000-8000-000000000001",
      sentenceDe: "Ich gehe zur Schule.",
      contextLabel: "daily routine",
      cefrLevel: "A1",
      translations: [
        { localeCode: "ar", translation: "أنا أذهب إلى المدرسة." },
        { localeCode: "en", translation: "I go to school." }
      ]
    }
  },
  {
    lexeme: {
      id: "10000000-0000-4000-8000-000000000002",
      lemma: "lernen",
      normalizedLemma: "lernen",
      partOfSpeech: "verb",
      nounGender: null
    },
    sense: {
      id: "20000000-0000-4000-8000-000000000002",
      senseNumber: 1,
      definitionDe: "Wissen oder eine Fähigkeit durch Übung erwerben",
      domain: "education",
      cefrLevel: "A1"
    },
    glosses: [
      { localeCode: "ar", translation: "يتعلّم" },
      { localeCode: "en", translation: "to learn; to study" }
    ],
    forms: [
      {
        id: "40000000-0000-4000-8000-000000000004",
        surfaceForm: "lernt",
        formType: "conjugated",
        grammaticalFeatures: { tense: "present", person: "third", number: "singular" }
      },
      {
        id: "40000000-0000-4000-8000-000000000005",
        surfaceForm: "lernte",
        formType: "conjugated",
        grammaticalFeatures: { tense: "preterite", person: "third", number: "singular" }
      },
      {
        id: "40000000-0000-4000-8000-000000000006",
        surfaceForm: "gelernt",
        formType: "participle_ii",
        grammaticalFeatures: { tense: "perfect_participle" }
      }
    ],
    example: {
      id: "30000000-0000-4000-8000-000000000002",
      sentenceDe: "Ich lerne Deutsch.",
      contextLabel: "language learning",
      cefrLevel: "A1",
      translations: [
        { localeCode: "ar", translation: "أنا أتعلم الألمانية." },
        { localeCode: "en", translation: "I am learning German." }
      ]
    }
  },
  {
    lexeme: {
      id: "10000000-0000-4000-8000-000000000003",
      lemma: "Buch",
      normalizedLemma: "buch",
      partOfSpeech: "noun",
      nounGender: "neuter"
    },
    sense: {
      id: "20000000-0000-4000-8000-000000000003",
      senseNumber: 1,
      definitionDe: "ein Werk aus zusammengehörigen geschriebenen oder gedruckten Seiten",
      domain: "education",
      cefrLevel: "A1"
    },
    glosses: [
      { localeCode: "ar", translation: "كتاب" },
      { localeCode: "en", translation: "book" }
    ],
    forms: [
      {
        id: "40000000-0000-4000-8000-000000000007",
        surfaceForm: "Bücher",
        formType: "plural",
        grammaticalFeatures: { number: "plural" }
      }
    ],
    example: {
      id: "30000000-0000-4000-8000-000000000003",
      sentenceDe: "Das Buch ist interessant.",
      contextLabel: "describing an object",
      cefrLevel: "A1",
      translations: [
        { localeCode: "ar", translation: "الكتاب ممتع." },
        { localeCode: "en", translation: "The book is interesting." }
      ]
    }
  },
  {
    lexeme: {
      id: "10000000-0000-4000-8000-000000000004",
      lemma: "Haus",
      normalizedLemma: "haus",
      partOfSpeech: "noun",
      nounGender: "neuter"
    },
    sense: {
      id: "20000000-0000-4000-8000-000000000004",
      senseNumber: 1,
      definitionDe: "ein Gebäude, in dem Menschen wohnen",
      domain: "home",
      cefrLevel: "A1"
    },
    glosses: [
      { localeCode: "ar", translation: "منزل؛ بيت" },
      { localeCode: "en", translation: "house; home" }
    ],
    forms: [
      {
        id: "40000000-0000-4000-8000-000000000008",
        surfaceForm: "Häuser",
        formType: "plural",
        grammaticalFeatures: { number: "plural" }
      }
    ],
    example: {
      id: "30000000-0000-4000-8000-000000000004",
      sentenceDe: "Das Haus ist groß.",
      contextLabel: "describing a home",
      cefrLevel: "A1",
      translations: [
        { localeCode: "ar", translation: "المنزل كبير." },
        { localeCode: "en", translation: "The house is big." }
      ]
    }
  },
  {
    lexeme: {
      id: "10000000-0000-4000-8000-000000000005",
      lemma: "Frau",
      normalizedLemma: "frau",
      partOfSpeech: "noun",
      nounGender: "feminine"
    },
    sense: {
      id: "20000000-0000-4000-8000-000000000005",
      senseNumber: 1,
      definitionDe: "eine erwachsene weibliche Person",
      domain: "people",
      cefrLevel: "A1"
    },
    glosses: [
      { localeCode: "ar", translation: "امرأة؛ سيدة" },
      { localeCode: "en", translation: "woman; lady" }
    ],
    forms: [
      {
        id: "40000000-0000-4000-8000-000000000009",
        surfaceForm: "Frauen",
        formType: "plural",
        grammaticalFeatures: { number: "plural" }
      }
    ],
    example: {
      id: "30000000-0000-4000-8000-000000000005",
      sentenceDe: "Die Frau spricht Deutsch.",
      contextLabel: "people and languages",
      cefrLevel: "A1",
      translations: [
        { localeCode: "ar", translation: "المرأة تتحدث الألمانية." },
        { localeCode: "en", translation: "The woman speaks German." }
      ]
    }
  }
];

const { db, pool } = createDatabase(connectionString);

try {
  await db.transaction(async (tx) => {
    await tx.insert(lexicalSources).values({
      id: sourceId,
      sourceKey: "deutsch-original-demo-v1",
      title: "Deutsch original demonstration content v1",
      sourceType: "internal_editorial_demo",
      licenseCode: "REVIEW_REQUIRED",
      attributionText: "Original demo material for local development. Rights and commercial reuse review are pending.",
      commercialUseAllowed: false,
      rightsReviewStatus: "pending"
    }).onConflictDoNothing();

    for (const entry of entries) {
      await tx.insert(lexemes).values({
        ...entry.lexeme,
        languageCode: "de",
        sourceId,
        contentStatus: "draft"
      }).onConflictDoNothing();

      await tx.insert(lexicalSenses).values({
        ...entry.sense,
        lexemeId: entry.lexeme.id,
        sourceId,
        contentStatus: "draft"
      }).onConflictDoNothing();

      for (const gloss of entry.glosses) {
        await tx.insert(lexicalGlosses).values({
          ...gloss,
          senseId: entry.sense.id,
          sourceId,
          translationKind: "contextual",
          contentStatus: "draft"
        }).onConflictDoNothing();
      }

      for (const form of entry.forms) {
        await tx.insert(inflectedForms).values({
          ...form,
          lexemeId: entry.lexeme.id,
          normalizedForm: form.surfaceForm.normalize("NFC").toLocaleLowerCase("de-DE"),
          sourceId,
          contentStatus: "draft"
        }).onConflictDoNothing();
      }

      await tx.insert(learningExamples).values({
        id: entry.example.id,
        sentenceDe: entry.example.sentenceDe,
        contextLabel: entry.example.contextLabel,
        cefrLevel: entry.example.cefrLevel,
        sourceId,
        contentStatus: "draft"
      }).onConflictDoNothing();

      await tx.insert(senseExamples).values({
        senseId: entry.sense.id,
        exampleId: entry.example.id,
        relationLabel: "illustrates"
      }).onConflictDoNothing();

      for (const translation of entry.example.translations) {
        await tx.insert(exampleTranslations).values({
          ...translation,
          exampleId: entry.example.id,
          sourceId,
          contentStatus: "draft"
        }).onConflictDoNothing();
      }
    }
  });

  console.log("[seed] five original A1 demo entries inserted or confirmed as drafts.");
} catch (error) {
  console.error("[seed] failed", error);
  process.exitCode = 1;
} finally {
  await pool.end();
}
