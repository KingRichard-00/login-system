#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/b6854dac70bcfe3dd611d73b9d921c3bb995c3db2ece3e8aaf6378b063deee4b/contract';
import endContract from '../../snapshots/b6854dac70bcfe3dd611d73b9d921c3bb995c3db2ece3e8aaf6378b063deee4b/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, sql, unique } from '@prisma/orm-sqlite/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        table: 'User',
        columns: [
          col('createdAt', 'TEXT', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'sqlite/datetime@1' },
          }),
          col('email', 'TEXT', { notNull: true, codecRef: { codecId: 'sqlite/text@1' } }),
          col('id', 'INTEGER PRIMARY KEY AUTOINCREMENT'),
          col('name', 'TEXT', { codecRef: { codecId: 'sqlite/text@1' } }),
          col('passwordHash', 'TEXT', { notNull: true, codecRef: { codecId: 'sqlite/text@1' } }),
          col('updatedAt', 'TEXT', { notNull: true, codecRef: { codecId: 'sqlite/datetime@1' } }),
        ],
        constraints: [unique(['email'])],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
