import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { Pool } from 'pg';
import { env } from '../src/config/env';

const API_BASE = `http://localhost:${env.PORT}`;
const pool = new Pool({ connectionString: env.DATABASE_URL });

describe('Backend API Integration', () => {
  beforeAll(async () => {
    // Ensure server is running (start manually before test)
  });

  afterAll(async () => {
    await pool.end();
  });

  it('GET /health should return ok', async () => {
    const res = await fetch(`${API_BASE}/health`);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.status).toBe('ok');
  });

  it('GET /api/shift-templates should return list', async () => {
    const res = await fetch(`${API_BASE}/api/shift-templates`);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(Array.isArray(data)).toBe(true);
  });

  it('POST /api/shift-templates should create', async () => {
    const payload = {
      code: 'TEST-001',
      name: '测试班次',
      shiftType: 'day',
      requiredNurses: 2,
      startTime: '08:00',
      endTime: '16:00',
    };
    const res = await fetch(`${API_BASE}/api/shift-templates`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    expect(res.status).toBe(201);
    const data = await res.json();
    expect(data.code).toBe('TEST-001');
  });

  it('GET /api/nurses should return list', async () => {
    const res = await fetch(`${API_BASE}/api/nurses`);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(Array.isArray(data)).toBe(true);
  });

  it('GET /api/calculate/shift-coverage should return coverage data', async () => {
    const res = await fetch(`${API_BASE}/api/calculate/shift-coverage`);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(Array.isArray(data)).toBe(true);
    expect(data[0]).toHaveProperty('coverageRate');
  });

  it('GET /api/statistics/dashboard should return stats', async () => {
    const res = await fetch(`${API_BASE}/api/statistics/dashboard`);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data).toHaveProperty('totalShifts');
    expect(data).toHaveProperty('activeNurses');
  });
});
