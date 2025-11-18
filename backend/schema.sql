-- Database Schema for onl 13
-- Generated from catalog-based blueprint
-- Database: postgres

-- Table: crypto_holdings
CREATE TABLE crypto_holdings (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL,
  name VARCHAR(255) NOT NULL,
  status VARCHAR(255),
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);

-- Foreign Key Constraints
