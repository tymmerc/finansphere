CREATE TABLE IF NOT EXISTS budgets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id CHAR(36) DEFAULT (UUID()),
    category VARCHAR(255) NOT NULL,
    allocated DECIMAL(12,2) NOT NULL,
    actual DECIMAL(12,2) DEFAULT 0,
    percentage DECIMAL(5,2) DEFAULT 0,
    status VARCHAR(32) DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS investments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id CHAR(36) DEFAULT (UUID()),
    ticker VARCHAR(50) UNIQUE,
    quantity DECIMAL(14,4) NOT NULL,
    avg_price DECIMAL(12,2) NOT NULL,
    current_price DECIMAL(12,2) NOT NULL,
    sector VARCHAR(100),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS finance_scores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id CHAR(36) DEFAULT (UUID()),
    month VARCHAR(20) NOT NULL,
    savings_ratio DECIMAL(5,2),
    investment_consistency DECIMAL(5,2),
    spend_stability DECIMAL(5,2),
    score DECIMAL(5,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS goals (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id CHAR(36) DEFAULT (UUID()),
    name VARCHAR(255) NOT NULL,
    target_amount DECIMAL(12,2) NOT NULL,
    deadline DATE,
    suggested_monthly DECIMAL(12,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS journal_entries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id CHAR(36) DEFAULT (UUID()),
    mood VARCHAR(50),
    entry TEXT NOT NULL,
    sentiment DECIMAL(5,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;
