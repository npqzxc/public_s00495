import { Pool } from 'pg';
import { env } from '../config/env';

const pool = new Pool({ connectionString: env.DATABASE_URL });

async function migrate() {
  const client = await pool.connect();
  try {
    await client.query(`
      DO $$ BEGIN
        CREATE TYPE status AS ENUM ('active','inactive','pending','exception','overdue','closed','review');
      EXCEPTION WHEN duplicate_object THEN null;
      END $$;

      DO $$ BEGIN
        CREATE TYPE risk_level AS ENUM ('low','medium','high','critical');
      EXCEPTION WHEN duplicate_object THEN null;
      END $$;

      DO $$ BEGIN
        CREATE TYPE shift_type AS ENUM ('day','night','evening','holiday');
      EXCEPTION WHEN duplicate_object THEN null;
      END $$;

      CREATE TABLE IF NOT EXISTS shift_templates (
        id SERIAL PRIMARY KEY,
        code VARCHAR(50) NOT NULL UNIQUE,
        name VARCHAR(100) NOT NULL,
        shift_type shift_type NOT NULL,
        required_nurses INTEGER NOT NULL DEFAULT 1,
        start_time VARCHAR(10) NOT NULL,
        end_time VARCHAR(10) NOT NULL,
        status status NOT NULL DEFAULT 'active',
        updated_at TIMESTAMP DEFAULT NOW() NOT NULL
      );

      CREATE TABLE IF NOT EXISTS nurses (
        id SERIAL PRIMARY KEY,
        employee_id VARCHAR(50) NOT NULL UNIQUE,
        name VARCHAR(100) NOT NULL,
        department VARCHAR(100) NOT NULL,
        role VARCHAR(50) NOT NULL,
        max_night_shifts_per_month INTEGER NOT NULL DEFAULT 6,
        current_night_shift_count INTEGER NOT NULL DEFAULT 0,
        status status NOT NULL DEFAULT 'active',
        updated_at TIMESTAMP DEFAULT NOW() NOT NULL
      );

      CREATE TABLE IF NOT EXISTS handover_items (
        id SERIAL PRIMARY KEY,
        title VARCHAR(200) NOT NULL,
        description TEXT,
        responsible_nurse_id INTEGER REFERENCES nurses(id),
        shift_template_id INTEGER REFERENCES shift_templates(id),
        risk_level risk_level NOT NULL DEFAULT 'medium',
        deadline TIMESTAMP,
        status status NOT NULL DEFAULT 'pending',
        confirmed_at TIMESTAMP,
        updated_at TIMESTAMP DEFAULT NOW() NOT NULL
      );

      CREATE TABLE IF NOT EXISTS bedside_tasks (
        id SERIAL PRIMARY KEY,
        title VARCHAR(200) NOT NULL,
        bed_number VARCHAR(20) NOT NULL,
        patient_name VARCHAR(100) NOT NULL,
        time_window VARCHAR(50) NOT NULL,
        nurse_id INTEGER REFERENCES nurses(id),
        shift_template_id INTEGER REFERENCES shift_templates(id),
        status status NOT NULL DEFAULT 'pending',
        exception_reason TEXT,
        updated_at TIMESTAMP DEFAULT NOW() NOT NULL
      );

      CREATE TABLE IF NOT EXISTS gap_requests (
        id SERIAL PRIMARY KEY,
        name VARCHAR(200) NOT NULL,
        shift_template_id INTEGER REFERENCES shift_templates(id),
        requested_nurse_id INTEGER REFERENCES nurses(id),
        note TEXT,
        status status NOT NULL DEFAULT 'pending',
        updated_at TIMESTAMP DEFAULT NOW() NOT NULL
      );

      CREATE TABLE IF NOT EXISTS overtime_records (
        id SERIAL PRIMARY KEY,
        nurse_id INTEGER REFERENCES nurses(id) NOT NULL,
        shift_template_id INTEGER REFERENCES shift_templates(id),
        overtime_hours INTEGER NOT NULL DEFAULT 0,
        night_shift_count INTEGER NOT NULL DEFAULT 0,
        risk_level risk_level NOT NULL DEFAULT 'low',
        status status NOT NULL DEFAULT 'active',
        updated_at TIMESTAMP DEFAULT NOW() NOT NULL
      );

      CREATE TABLE IF NOT EXISTS risk_alerts (
        id SERIAL PRIMARY KEY,
        name VARCHAR(200) NOT NULL,
        related_batch_id INTEGER,
        alert_type VARCHAR(50) NOT NULL,
        message TEXT NOT NULL,
        status status NOT NULL DEFAULT 'active',
        resolved_at TIMESTAMP,
        updated_at TIMESTAMP DEFAULT NOW() NOT NULL
      );

      CREATE TABLE IF NOT EXISTS audit_logs (
        id SERIAL PRIMARY KEY,
        entity_type VARCHAR(50) NOT NULL,
        entity_id INTEGER NOT NULL,
        action VARCHAR(50) NOT NULL,
        old_value TEXT,
        new_value TEXT,
        created_at TIMESTAMP DEFAULT NOW() NOT NULL
      );
    `);
    console.log('Migration completed successfully');
  } catch (err) {
    console.error('Migration failed:', err);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

migrate();
