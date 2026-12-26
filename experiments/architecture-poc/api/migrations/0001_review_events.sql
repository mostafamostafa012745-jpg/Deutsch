CREATE TABLE IF NOT EXISTS architecture_poc_review_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  idempotency_key uuid NOT NULL,
  card_id text NOT NULL,
  rating smallint NOT NULL CHECK (rating BETWEEN 1 AND 4),
  reviewed_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT architecture_poc_review_events_user_idempotency_unique
    UNIQUE (user_id, idempotency_key)
);

CREATE INDEX IF NOT EXISTS architecture_poc_review_events_user_reviewed_idx
  ON architecture_poc_review_events (user_id, reviewed_at DESC);

CREATE TABLE IF NOT EXISTS architecture_poc_outbox (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id uuid NOT NULL REFERENCES architecture_poc_review_events(id) ON DELETE CASCADE,
  topic text NOT NULL,
  payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  published_at timestamptz
);

CREATE INDEX IF NOT EXISTS architecture_poc_outbox_unpublished_idx
  ON architecture_poc_outbox (created_at)
  WHERE published_at IS NULL;
