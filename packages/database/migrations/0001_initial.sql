CREATE TYPE lexical_part_of_speech AS ENUM (
  'noun', 'verb', 'adjective', 'adverb', 'preposition', 'pronoun',
  'conjunction', 'particle', 'numeral', 'interjection', 'phrase', 'idiom'
);
CREATE TYPE grammatical_gender AS ENUM ('masculine', 'feminine', 'neuter');
CREATE TYPE cefr_level AS ENUM ('A1', 'A2', 'B1', 'B2', 'C1', 'C2');
CREATE TYPE content_status AS ENUM ('draft', 'in_review', 'published', 'deprecated');
CREATE TYPE translation_kind AS ENUM ('literal', 'contextual', 'idiomatic', 'explanatory');

CREATE TABLE lexical_sources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source_key varchar(160) NOT NULL,
  title text NOT NULL,
  source_type varchar(48) NOT NULL,
  license_code varchar(80) NOT NULL,
  attribution_text text,
  commercial_use_allowed boolean NOT NULL DEFAULT false,
  rights_review_status varchar(32) NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX lexical_sources_source_key_uq ON lexical_sources (source_key);

CREATE TABLE lexemes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  language_code varchar(35) NOT NULL DEFAULT 'de',
  lemma varchar(180) NOT NULL,
  normalized_lemma varchar(180) NOT NULL,
  part_of_speech lexical_part_of_speech NOT NULL,
  noun_gender grammatical_gender,
  source_id uuid REFERENCES lexical_sources(id) ON DELETE SET NULL,
  content_status content_status NOT NULL DEFAULT 'draft',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX lexemes_lookup_idx ON lexemes (language_code, normalized_lemma);
CREATE INDEX lexemes_status_idx ON lexemes (content_status);

CREATE TABLE lexical_senses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lexeme_id uuid NOT NULL REFERENCES lexemes(id) ON DELETE CASCADE,
  sense_number integer NOT NULL,
  definition_de text NOT NULL,
  domain varchar(100),
  register varchar(80),
  cefr_level cefr_level,
  source_id uuid REFERENCES lexical_sources(id) ON DELETE SET NULL,
  content_status content_status NOT NULL DEFAULT 'draft',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX lexical_senses_lexeme_number_uq ON lexical_senses (lexeme_id, sense_number);
CREATE INDEX lexical_senses_status_idx ON lexical_senses (content_status);

CREATE TABLE lexical_glosses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sense_id uuid NOT NULL REFERENCES lexical_senses(id) ON DELETE CASCADE,
  locale_code varchar(16) NOT NULL,
  translation text NOT NULL,
  explanation text,
  translation_kind translation_kind NOT NULL DEFAULT 'contextual',
  source_id uuid REFERENCES lexical_sources(id) ON DELETE SET NULL,
  content_status content_status NOT NULL DEFAULT 'draft',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX lexical_glosses_sense_locale_idx ON lexical_glosses (sense_id, locale_code);
CREATE INDEX lexical_glosses_status_idx ON lexical_glosses (content_status);

CREATE TABLE inflected_forms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lexeme_id uuid NOT NULL REFERENCES lexemes(id) ON DELETE CASCADE,
  surface_form varchar(180) NOT NULL,
  normalized_form varchar(180) NOT NULL,
  form_type varchar(48) NOT NULL,
  grammatical_features jsonb NOT NULL DEFAULT '{}'::jsonb,
  source_id uuid REFERENCES lexical_sources(id) ON DELETE SET NULL,
  content_status content_status NOT NULL DEFAULT 'draft',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX inflected_forms_lookup_idx ON inflected_forms (normalized_form);
CREATE INDEX inflected_forms_lexeme_idx ON inflected_forms (lexeme_id);

CREATE TABLE learning_examples (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sentence_de text NOT NULL,
  context_label varchar(120),
  cefr_level cefr_level,
  source_id uuid REFERENCES lexical_sources(id) ON DELETE SET NULL,
  content_status content_status NOT NULL DEFAULT 'draft',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX learning_examples_status_idx ON learning_examples (content_status);

CREATE TABLE sense_examples (
  sense_id uuid NOT NULL REFERENCES lexical_senses(id) ON DELETE CASCADE,
  example_id uuid NOT NULL REFERENCES learning_examples(id) ON DELETE CASCADE,
  relation_label varchar(80) NOT NULL DEFAULT 'illustrates',
  PRIMARY KEY (sense_id, example_id)
);

CREATE TABLE example_translations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  example_id uuid NOT NULL REFERENCES learning_examples(id) ON DELETE CASCADE,
  locale_code varchar(16) NOT NULL,
  translation text NOT NULL,
  source_id uuid REFERENCES lexical_sources(id) ON DELETE SET NULL,
  content_status content_status NOT NULL DEFAULT 'draft',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX example_translations_example_locale_uq ON example_translations (example_id, locale_code);
