import { pool } from './db';

async function migrate() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS notification_logs (
      id          SERIAL PRIMARY KEY,
      job_id      VARCHAR(100),
      user_id     VARCHAR(100) NOT NULL,
      channel     VARCHAR(20)  NOT NULL,
      message     TEXT         NOT NULL,
      status      VARCHAR(20)  DEFAULT 'queued',
      attempts    INT          DEFAULT 0,
      created_at  TIMESTAMP    DEFAULT NOW(),
      updated_at  TIMESTAMP    DEFAULT NOW()
    );
  `);
  console.log('Migration done');
  await pool.end();
}

migrate();