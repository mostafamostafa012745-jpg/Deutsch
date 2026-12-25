# Deutsch — Product Vision

## Product identity

Deutsch is intended to become a comprehensive, international German-language learning platform for learners progressing from CEFR A1 to C2. It should develop reading, writing, listening, speaking, grammar, vocabulary, pronunciation, and real-world communication through a coherent learning experience.

The product is not a disconnected collection of demos or AI features. Educational accuracy, trust, learner progress, and usability come first.

## Product principles

- Linguistic and educational correctness before feature count.
- Clear, accessible, calm interfaces that do not distract from learning.
- Measurable progress and honest feedback.
- Reviewed content with traceable sources.
- Privacy, security, and transparent data handling.
- Internationalization from the data model onward.
- Arabic support and right-to-left layouts are initial priorities.
- AI assists learning; it does not replace verified linguistic information or editorial review.
- The platform grows in phases without abandoning the long-term vision.

## Long-term capabilities

### 1. German dictionary and linguistic engine
Model German language data accurately:
- Lemmas, parts of speech, and multiple senses per lemma.
- Noun gender, articles, singular/plural, and four grammatical cases.
- Verb conjugations, tenses, auxiliaries, participles, separable prefixes, reflexivity, and irregular forms.
- Adjective declension, comparison, and irregular forms.
- Adverbs, prepositions, pronouns, conjunctions, particles, numerals, expressions, and collocations.
- Sense-specific definitions, translations, examples, register, regional usage, and CEFR levels.
- IPA and audio references when source and quality are known.
- Grammatical valency and links among words, senses, examples, and lessons.
- Source provenance, license, attribution, editorial status, and revision history.

Do not flatten the dictionary into a single word-to-translation table. Keep lemma, senses, inflected forms, glosses, examples, grammar relations, and sources distinct. Do not overwrite editorial corrections during data re-import.

### 2. Courses and curriculum
- Structured A1–C2 learning paths.
- Grammar, vocabulary, reading, listening, writing, and speaking.
- Exercises, revision, placement tests, assessments, and exam preparation.
- Goals, progress, and learning history.
- Versioned published lessons and assessments so learner history is not silently altered.

### 3. AI tutor
Potential features:
- Contextual explanations and grammar support.
- Writing correction and vocabulary explanation.
- Conversation practice.
- Personalized exercises and learning plans.
- Recurring-error analysis and progress summaries.

Validate outputs with schemas and evaluation sets. Prefer deterministic rules and verified data when more reliable than an LLM. Present uncertainty honestly; never market AI as infallible.

### 4. Speech and pronunciation
Potential features:
- Recording and playback.
- Speech-to-text and text-to-speech.
- Pronunciation exercises and assessment.
- Scripted speaking practice and later real-time conversation.

Transcription is not pronunciation assessment. Validate German-specific quality using representative learner recordings and expert review before presenting scores as meaningful. Apply consent, minimization, access control, retention limits, and deletion.

### 5. Learning media
Discover and curate relevant videos and audio resources linked to words, grammar, and lessons. Respect copyright, licenses, platform terms, API quotas, and attribution. Do not copy protected subtitles, books, or media without a lawful basis.

### 6. Personal learning space
- Saved words, senses, and grammar.
- Personal notes and collections.
- Learning history and mistake tracking.
- Spaced repetition and revision scheduling.
- Personalized recommendations.

Offline review on mobile is a foundational requirement. Synchronization must be idempotent and prevent duplicate reviews or lost progress.

### 7. Social learning — later phase
Possible features include profiles, friendships, study groups, shared decks, community posts, peer corrections, messaging, and voice/video practice. These require age policy, moderation, reporting, blocking, privacy, and abuse-prevention controls before launch.

### 8. Administration and content operations
Secure workflows for content creation, editorial review, translation, publishing, versioning, user support, moderation, role management, audit logging, and future subscription entitlements.

## Audience, language, and age policy

Arabic-speaking learners are an initial priority, with international expansion planned. Separate interface locale, explanation locale, and target learning language in the product model.

**Minimum learner age is NOT YET DECIDED.** Do not assume an 18+ audience. Resolve age policy and applicable safeguards before enabling features for minors.

## Budget and commercial constraints

The currently available project budget is effectively zero. Prefer free/open-source options for development where appropriate. Do not incur paid API, hosting, storage, subscription, or licensing costs without explicit owner approval. Free tiers are not automatically production-safe; document limitations and future operating costs honestly.

## Definition of success

A learner can discover and understand a German word, study reliable content, practice, receive useful feedback, review later, and see measurable progress. Expansion follows demonstrated learning value, accuracy, safety, and reliability.
