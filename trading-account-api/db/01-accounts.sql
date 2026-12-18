CREATE TABLE accounts (
  id         UUID          NOT NULL DEFAULT UUID(),
  owner      VARCHAR(100)  NOT NULL,
  balance    DECIMAL(19,4) NOT NULL DEFAULT 0,
  created_at TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  CONSTRAINT chk_balance_not_negative CHECK (balance >= 0)
);

-- Fixed UUID so it's easy to curl: /accounts/11111111-1111-1111-1111-111111111111
INSERT INTO accounts (id, owner, balance)
VALUES ('11111111-1111-1111-1111-111111111111', 'Clayman', 100.0000);
