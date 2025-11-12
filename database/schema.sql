CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS budgets (
    id SERIAL PRIMARY KEY,
    user_id UUID DEFAULT gen_random_uuid(),
    category TEXT NOT NULL,
    allocated NUMERIC NOT NULL,
    actual NUMERIC DEFAULT 0,
    percentage NUMERIC DEFAULT 0,
    status TEXT DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS investments (
    id SERIAL PRIMARY KEY,
    user_id UUID DEFAULT gen_random_uuid(),
    ticker TEXT UNIQUE,
    quantity NUMERIC NOT NULL,
    avg_price NUMERIC NOT NULL,
    current_price NUMERIC NOT NULL,
    sector TEXT,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS finance_scores (
    id SERIAL PRIMARY KEY,
    user_id UUID DEFAULT gen_random_uuid(),
    month TEXT NOT NULL,
    savings_ratio NUMERIC,
    investment_consistency NUMERIC,
    spend_stability NUMERIC,
    score NUMERIC,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS goals (
    id SERIAL PRIMARY KEY,
    user_id UUID DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    target_amount NUMERIC NOT NULL,
    deadline DATE,
    suggested_monthly NUMERIC,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS journal_entries (
    id SERIAL PRIMARY KEY,
    user_id UUID DEFAULT gen_random_uuid(),
    mood TEXT,
    entry TEXT NOT NULL,
    sentiment NUMERIC,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE VIEW portfolio_summary AS
SELECT
    user_id,
    SUM(quantity * current_price) AS total_value,
    SUM(quantity * (current_price - avg_price)) AS total_pnl
FROM investments
GROUP BY user_id;
