# Deutsch — Technology-Neutral German Linguistics Domain Model

- Prepared: 2026-12-26
- Status: **PROPOSAL — domain review required**
- Scope: conceptual data model only. This is not a PostgreSQL migration, Drizzle schema, API contract, or approved production data model.
- Related task: ARCH-001

## 1. Purpose and non-negotiable modeling rules

Deutsch needs to represent German accurately for learners from A1 to C2, with Arabic and additional explanation languages. The dictionary cannot be modeled as one row containing a German word and one translation.

The domain model must distinguish:

1. A lexical identity (lexeme/lemma) from its meanings (senses).
2. A written form from the grammatical features that describe that form.
3. A definition from a translation or learner-language gloss.
4. An example sentence from its translations and the senses it illustrates.
5. A grammatical rule from the word or meaning to which it applies.
6. A pronunciation transcription from a recording asset.
7. Imported source data from reviewed editorial content.
8. A draft or proposed correction from the published version used by learners.

These distinctions are core product semantics and should not depend on a specific ORM.

## 2. Core entities

### 2.1 Lexeme

A lexeme is one distinct vocabulary identity with a canonical headword. It can have many meanings, forms, pronunciations, examples, and grammar relations.

Suggested attributes:
- Stable ID.
- Language tag (initially `de`, with regional variety such as `de-DE`, `de-AT`, or `de-CH) where meaningful.
- Canonical display headword.
- Normalized lookup key.
- Part of speech (noun, verb, adjective, adverb, preposition, pronoun, conjunction, particle, numeral, interjection, phrase, idiom, etc.).
- Lexeme kind (single word, multiword expression, idiom, productive affix, abbreviation).
- Noun gender when lexically inherent (masculine, feminine, neuter, unknown/not applicable).
- Editorial and publication state.
- Created/updated timestamps and content version.

**Do not impose uniqueness on the German spelling alone.** Different lexemes can share an identical headword but have different grammatical identity. For example, `der Band` (a volume) and `das Band` (a ribbon/bond) must be representable without forcing them into one entry. Multiple senses with the same grammatical identity, such as meanings of `die Bank`, can belong to the same lexeme when the editorial/linguistic analysis supports that.

A search index can map one spelling to multiple candidate lexemes and let the learner see the disambiguating article, part of speech, or meaning.

### 2.2 Sense

A sense is one distinct meaning or use of a lexeme.

Suggested attributes:
- Stable ID and lexeme ID.
- Sense number/order within the lexeme.
- German definition or learner-friendly explanation.
- Usage note and semantic domain.
- Register (neutral, formal, colloquial, technical, literary, slang, etc.).
- Regional label or variety.
- CEFR label where supported by a documented editorial policy.
- Frequency/importance indicator only when source/method is recorded.
- Editorial state and content version.

One lexeme can have multiple senses. A gloss, example, collocation, or grammar pattern should be linked to a specific sense when it is meaning-dependent.

### 2.3 Gloss / learner-language explanation

A gloss is an explanation or translation of a specific sense into a learner's selected language.

Suggested attributes:
- Sense ID.
- Locale/language tag (for example `ar`, `en`, or another BCP 47 locale).
- Translation text.
- Optional explanatory paraphrase.
- Translation type (literal, contextual, idiomatic, explanatory).
- Usage warning or false-friend note.
- Editorial state, author/reviewer, provenance, and version.

A sense can have multiple Arabic glosses or explanations when context requires it. Do not store one Arabic translation on the lexeme itself if meanings differ.

### 2.4 Inflected form and grammatical features

A lexeme can have many surface forms. Store each form explicitly when it is useful for lookup, generation, or teaching.

Suggested form attributes:
- Stable ID and lexeme ID.
- Surface spelling.
- Normalized surface lookup value.
- Form role (lemma/base, inflected form, orthographic variant, participle, principal part, comparative/superlative, alternative spelling).
- Optional sense link when a form is sense-specific.
- Source/evidence and whether the form is observed, editorially accepted, or algorithmically generated.
- Morphology engine/version when generated.

Keep grammatical features structured rather than buried in one opaque JSON field. The feature vocabulary should cover applicable dimensions such as:
- Case: nominative, accusative, dative, genitive.
- Number: singular, plural.
- Gender: masculine, feminine, neuter.
- Person: first, second, third.
- Tense/aspect: present, preterite, perfect, pluperfect, future I/II as represented by the curriculum.
- Mood: indicative, subjunctive I/II, imperative.
- Voice: active, passive, where relevant.
- Degree: positive, comparative, superlative.
- Declension/conjugation class and irregularity labels.
- Definiteness and adjective ending class where relevant.

A form can have multiple grammatical features. Use a controlled vocabulary and constraints so the same form is not accidentally represented with contradictory feature combinations.

### 2.5 Verb principal parts and auxiliary selection

Verb information needs to be explicit and sense/frame-aware where necessary.

The following should be representable:
- Present third-person or another chosen reference form.
- Präteritum.
- Partizip II.
- Auxiliary selection (`haben` or `sein`).
- Separable prefix and base verb relation.
- Reflexive usage and required reflexive pronoun/case.
- Irregular stem change.
- Valency and required complements.
- Alternative auxiliary selection where grammatical meaning or transitivity changes the construction.

Do not assume auxiliary selection is always a single global property of a spelling. Where `haben` / `sein` selection depends on the sense or construction, attach the rule to the relevant sense or valency frame.

### 2.6 Grammar pattern and valency frame

Model grammar rules that attach to a sense or construction.

A valency frame can describe:
- Required and optional complements.
- Semantic/syntactic role (subject, direct object, indirect object, prepositional object, predicative complement, adverbial).
- Required preposition.
- Required case after a preposition.
- Whether an object is reflexive.
- Whether a verb is transitive/intransitive in that construction.
- Auxiliary choice for perfect tenses.
- Word-order or clause pattern notes.
- Example references.

A lexeme can have several frames; different senses can have different frames. Prepositions should be modeled as lexical entries too, with case government and two-way preposition behavior captured as structured rules.

### 2.7 Examples and translations

An example sentence is its own entity.

Suggested attributes:
- German text.
- Optional tokenization and alignment metadata.
- Level/register/domain.
- Difficulty and editorial status.
- Source and license.
- One or more linked lexeme/sense records describing which usage it demonstrates.

Translations belong to the example, separately from the German source sentence:
- Locale.
- Translated sentence.
- Optional word/phrase alignment.
- Translator/reviewer and status.

A sentence can illustrate multiple senses or grammar patterns. Do not duplicate the same sentence just to attach it to two senses; use relations.

### 2.8 Pronunciation and audio assets

Separate linguistic transcription and pronunciation variant from the audio file.

Pronunciation attributes:
- Lexeme/form ID.
- IPA transcription.
- Language variety/accent (standard German, Austrian, Swiss, regional label as appropriate).
- Stress/syllable metadata where verified.
- Source and editorial review.

Audio asset attributes:
- Stable ID and storage key/URI.
- Content hash, media type, duration, sample rate, size.
- Voice/speaker identity or pseudonymous speaker reference.
- Accent/variety, recording or synthesis provenance.
- License/consent and retention/deletion state.
- Whether the asset is human-recorded or generated.

Never treat a speech-to-text transcript as proof of pronunciation quality. Audio, transcription, and assessed speech are separate concerns.

### 2.9 Lexical relations

Model relations between lexemes or senses, with direction and relation type:
- Synonym / near synonym.
- Antonym.
- Hypernym / hyponym.
- Meronym / holonym.
- Derivation and word family.
- Compound component / compound relation.
- Collocation and common phrase.
- Separable-prefix/base-verb relation.
- Related grammar pattern.

Some relations are symmetric and others are directional. Validate this by relation type instead of assuming every relation can be reversed.

## 3. Sources, licensing, and editorial trust

Linguistic data must be auditable. A source is not automatically usable just because it is publicly accessible.

### 3.1 Source records

For each dataset, book, dictionary, corpus, or contributor source, record:
- Source name and publisher/maintainer.
- Canonical URL or catalog identifier.
- Version/edition and retrieval date.
- Source record key where available.
- License name and canonical license URL.
- Attribution requirements.
- Whether commercial use and modification are allowed.
- Share-alike, redistribution, database-right, or other obligations.
- Region/jurisdiction notes and review status.
- Hash/checksum for source snapshots where practical.

### 3.2 Imported assertions versus editorial truth

Do not overwrite a reviewed lexical record when importing a newer dataset.

Keep imported source records and import batches separately from the normalized learner-facing record. Record:
- Import batch ID and tool/version.
- Original source record key and payload hash.
- Mapped target entity.
- Transformation/normalization version.
- Import timestamp and validation results.
- Conflicts or changes against the current published record.

Editorial overrides must preserve the previous value, the reason for correction, the editor/reviewer, and the publication decision. A later import must not silently replace a human correction.

### 3.3 Review and publishing

Use a controlled lifecycle such as:
- imported/unreviewed
- draft
- needs linguistic review
- approved
- published
- deprecated/withdrawn

Published learner-facing content must have immutable or versioned snapshots. A content correction should create a new publication version so learner history, completed lessons, and assessments remain explainable.

## 4. Search and normalization

Search must be aware of German spelling and morphology, not only substring matching.

Recommended concepts:
1. Exact lemma lookup.
2. Exact inflected-form lookup.
3. Case-insensitive lookup with Unicode normalization.
4. Optional fuzzy/typo-tolerant lookup.
5. Optional transliteration aliases for learner convenience.
6. Search by Arabic/English gloss.
7. Filters by part of speech, gender, CEFR, topic, register, and region.

Normalization rules must be versioned. In particular:
- Normalize Unicode consistently (NFC as the canonical baseline).
- Preserve the original display spelling.
- Treat `ä/ae`, `ö/oe`, `ü/ue`, and `ß/ss` as configurable search aliases, not as permission to merge distinct lexical identities.
- Search results can return several lexemes with the same surface form.
- Keep search index records rebuildable from canonical lexeme/sense/form/gloss data.

A morphology analyzer may propose candidate lemmas/forms, but it must not silently create authoritative dictionary facts. Generated forms need engine/version and confidence/provenance.

## 5. Conceptual relationships

```mermaid
erDiagram
  LEXEME ||--o{ SENSE : has
  LEXEME ||--o{ INFLECTED_FORM : has
  INFLECTED_FORM ||--o{ FORM_FEATURE : described_by
  SENSE ||--o{ GLOSS : explained_in
  SENSE }o--o{ EXAMPLE : illustrated_by
  EXAMPLE ||--o{ EXAMPLE_TRANSLATION : translated_as
  SENSE }o--o{ VALENCY_FRAME : uses
  VALENCY_FRAME ||--o{ FRAME_SLOT : contains
  LEXEME ||--o{ PRONUNCIATION : pronounced_as
  PRONUNCIATION ||--o{ AUDIO_ASSET : recorded_by
  LEXEME }o--o{ LEXICAL_RELATION : related_by
  SOURCE_RECORD ||--o{ IMPORT_ASSERTION : provides
  IMPORT_BATCH ||--o{ IMPORT_ASSERTION : groups
  EDITORIAL_REVISION }o--|| LEXEME : revises
```

This diagram is intentionally conceptual. A final relational schema may split the generic relation/revision records into entity-specific tables to preserve database foreign-key integrity.

## 6. Important integrity constraints

- A lexeme's canonical headword must not be unique by spelling alone.
- A sense belongs to exactly one lexeme, and a gloss belongs to a sense plus locale.
- Every published form must have a valid lexeme and a well-formed feature set.
- Conflicting grammatical feature combinations must be rejected or explicitly marked as alternatives.
- A form lookup can return more than one lexeme candidate.
- An example translation must be tagged with its language/locale.
- Published examples and audio assets need traceable licensing/provenance.
- An audio asset must not be publicly served when its license, consent, or retention state disallows it.
- Import operations must be idempotent and preserve editorial overrides.
- A published content version must remain reproducible for previously completed learning activities.
- Search indexes are derived and rebuildable; they are not authoritative content stores.

## 7. Technology mapping — intentionally deferred

This conceptual model can later be implemented in PostgreSQL and Drizzle, but the document does not mandate:
- Exact table names or enum implementation.
- Whether some feature values use lookup tables or PostgreSQL enums.
- Physical partitioning or sharding.
- Specific text-search extensions or index operators.
- A dedicated morphology service or separate runtime.
- A CMS vendor.
- A public API shape.

Those decisions belong to the approved architecture and subsequent schema ADR. First build a representative schema proof covering German noun gender/cases, strong and weak verb forms, adjective declension, preposition case government, multi-sense glosses, and two-device learning content versioning.

## 8. Open questions for linguistic/editorial review

1. Which licensed sources can legally seed the initial A1 dictionary and example set?
2. Which CEFR labeling policy will be used, and how will uncertainty be displayed?
3. How should regional German variants and spelling reforms be represented?
4. Which IPA conventions and pronunciation variants should be accepted?
5. Which noun/verb morphology needs fully enumerated forms versus generated forms?
6. What review workflow and qualifications are required before a lexical record is published?
7. Which learner languages ship first after Arabic and English?
8. How should user-submitted examples be moderated, attributed, licensed, and removed?

## 9. Acceptance criteria for this proposal

- Domain concepts distinguish lexeme, sense, form, gloss, example, grammar pattern, pronunciation, source, and editorial revision.
- Homographs with different grammatical identity can coexist.
- German morphology and case government are representable without one generic word/translation row.
- License and provenance obligations are modeled.
- Imports do not overwrite editorial corrections.
- Published versions are reproducible.
- No database framework or production migration is assumed before review.
