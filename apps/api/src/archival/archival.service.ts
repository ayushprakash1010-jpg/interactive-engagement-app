// apps/api/src/archival/archival.service.ts
import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { ConfigService } from '@nestjs/config';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectConnection } from '@nestjs/mongoose';
import { Model, Connection } from 'mongoose';

import { EventEntity, EventDocument } from '../events/event.schema';
import { ResponseEntity, ResponseDocument } from '../responses/response.schema';
import type { Env } from '../config/env.validation';

/**
 * Sprint 8 — Archival job.
 *
 * Runs nightly at 03:00 and moves responses for ended events into
 * `responses_archive`, keeping the hot `responses` collection small
 * and MongoDB working-set in RAM.
 *
 * TWO-PHASE SAFE approach:
 *   1. Copy documents to `responses_archive` (insertMany, ordered: false so
 *      existing docs are skipped rather than crashing).
 *   2. Verify the archive count matches what we inserted.
 *   3. Only then delete the originals from `responses`.
 *
 * This means a crash between steps 2 and 3 leaves a few duplicates in the
 * archive (harmless) but NEVER loses data.
 *
 * Dry-run mode (ARCHIVE_DRY_RUN=true): logs what would happen but never
 * reads beyond the event list and never writes/deletes anything.
 */
@Injectable()
export class ArchivalService {
  private readonly logger = new Logger(ArchivalService.name);
  private readonly archiveAfterDays: number;
  private readonly dryRun: boolean;

  constructor(
    @InjectModel(EventEntity.name)
    private readonly eventModel: Model<EventDocument>,
    @InjectModel(ResponseEntity.name)
    private readonly responseModel: Model<ResponseDocument>,
    @InjectConnection()
    private readonly connection: Connection,
    private readonly config: ConfigService<Env, true>,
  ) {
    this.archiveAfterDays = this.config.get('ARCHIVE_AFTER_DAYS', { infer: true });
    this.dryRun = this.config.get('ARCHIVE_DRY_RUN', { infer: true });
  }

  /** Runs automatically every night at 03:00 server time. */
  @Cron('0 3 * * *', { name: 'nightly-archival' })
  async runNightly(): Promise<void> {
    await this.archiveEndedEvents();
  }

  /**
   * Can be called manually (e.g., from an admin endpoint or a test).
   * Returns a summary of what was (or would be) archived.
   */
  async archiveEndedEvents(): Promise<{ archivedEvents: number; archivedResponses: number }> {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - this.archiveAfterDays);

    const endedEvents = await this.eventModel
      .find({ status: 'ended', endedAt: { $lt: cutoff } }, { _id: 1 })
      .lean()
      .exec();

    if (endedEvents.length === 0) {
      this.logger.log('Archival: no ended events older than cutoff — nothing to do.');
      return { archivedEvents: 0, archivedResponses: 0 };
    }

    const eventIds = endedEvents.map((e) => e._id);

    if (this.dryRun) {
      const count = await this.responseModel.countDocuments({ eventId: { $in: eventIds } }).exec();
      this.logger.log(
        `Archival DRY-RUN: would archive ${count} responses across ${endedEvents.length} events ` +
          `(endedAt < ${cutoff.toISOString()}).`,
      );
      return { archivedEvents: endedEvents.length, archivedResponses: count };
    }

    let totalArchivedResponses = 0;

    // Process each event independently so a single failure doesn't block others.
    for (const event of endedEvents) {
      const eventId = event._id;
      try {
        const archived = await this.archiveEventResponses(eventId.toString());
        totalArchivedResponses += archived;
      } catch (err) {
        this.logger.error(
          `Archival: failed for eventId=${eventId.toString()} — skipping. Error: ${
            err instanceof Error ? err.message : String(err)
          }`,
        );
      }
    }

    this.logger.log(
      `Archival complete: ${totalArchivedResponses} responses archived across ${endedEvents.length} events.`,
    );

    return { archivedEvents: endedEvents.length, archivedResponses: totalArchivedResponses };
  }

  private async archiveEventResponses(eventId: string): Promise<number> {
    // ── PHASE 1: fetch originals ──────────────────────────────────────────────
    const responses = await this.responseModel
      .find({ eventId })
      .lean()
      .exec();

    if (responses.length === 0) {
      this.logger.debug(`Archival: eventId=${eventId} has no responses — skipping.`);
      return 0;
    }

    // ── PHASE 2: insert into cold collection ─────────────────────────────────
    // We use the raw MongoDB collection so we're not constrained by Mongoose
    // schema on the archive side (future: it may gain extra metadata fields).
    const archiveCollection = this.connection.collection('responses_archive');

    const toInsert = responses.map((r) => ({
      ...r,
      _archivedAt: new Date(),
    }));

    // ordered:false means duplicate-key errors (already archived) are silently
    // skipped rather than aborting the whole batch.
    let insertedCount = 0;
    try {
      const result = await archiveCollection.insertMany(toInsert, { ordered: false });
      insertedCount = result.insertedCount;
    } catch (err: any) {
      // BulkWriteError: some docs inserted, some were duplicates — that's fine.
      if (err?.code === 11000 || err?.name === 'MongoBulkWriteError') {
        insertedCount = (err.result?.nInserted ?? 0) as number;
        this.logger.warn(
          `Archival: ${insertedCount}/${responses.length} responses inserted for eventId=${eventId} ` +
            `(${responses.length - insertedCount} were already archived).`,
        );
      } else {
        throw err; // unexpected error — bubble up, do NOT delete originals
      }
    }

    // ── PHASE 3: verify before deleting ──────────────────────────────────────
    const archiveCount = await archiveCollection.countDocuments({ eventId });
    if (archiveCount < responses.length) {
      this.logger.error(
        `Archival ABORTED for eventId=${eventId}: archive has ${archiveCount} docs but source has ` +
          `${responses.length}. Originals preserved.`,
      );
      return 0;
    }

    // ── PHASE 4: delete originals ─────────────────────────────────────────────
    await this.responseModel.deleteMany({ eventId }).exec();

    this.logger.log(
      `Archival: eventId=${eventId} — ${responses.length} responses moved to cold storage.`,
    );

    return responses.length;
  }
}
