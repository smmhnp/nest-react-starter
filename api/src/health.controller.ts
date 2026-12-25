import { Controller, Get, OnModuleDestroy } from '@nestjs/common';
import { Redis } from 'ioredis';
import pg from 'pg';

@Controller('health')
export class HealthController implements OnModuleDestroy {
  private readonly db = new pg.Pool({ connectionString: process.env.DATABASE_URL });
  private readonly redis = new Redis(process.env.REDIS_URL ?? 'redis://localhost:6379');

  @Get()
  async check() {
    await this.db.query('SELECT 1');
    await this.redis.ping();
    return { status: 'ok', postgres: 'up', redis: 'up' };
  }

  async onModuleDestroy() {
    await this.db.end();
    this.redis.disconnect();
  }
}
