-- Auto-generated database initialization script
-- Created for onl 13
--
-- To initialize the database, run:
--   createdb 3c912bb8_9df9_419a_b951_842879d23912
--   psql -d 3c912bb8_9df9_419a_b951_842879d23912 -f init-db.sql
--
-- Or use the npm script:
--   DB_NAME=3c912bb8_9df9_419a_b951_842879d23912 npm run db:init
--

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS "crypto_holdings" (
  "id" UUID PRIMARY KEY NOT NULL,
  "user_id" UUID NOT NULL,
  "name" VARCHAR(255) NOT NULL,
  "status" VARCHAR(255),
  "created_at" TIMESTAMPTZ DEFAULT NOW(),
  "updated_at" TIMESTAMPTZ DEFAULT NOW()
);


CREATE INDEX IF NOT EXISTS "idx_crypto_holdings_user_id" ON "crypto_holdings"("user_id");
CREATE INDEX IF NOT EXISTS "idx_crypto_holdings_created_at" ON "crypto_holdings"("created_at");
CREATE INDEX IF NOT EXISTS "idx_crypto_holdings_status" ON "crypto_holdings"("status");

