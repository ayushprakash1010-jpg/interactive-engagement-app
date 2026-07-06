// apps/api/src/archival/archival.module.ts
import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { MongooseModule } from '@nestjs/mongoose';

import { EventEntity, EventEntitySchema } from '../events/event.schema';
import { ResponseEntity, ResponseSchema } from '../responses/response.schema';
import { ArchivalService } from './archival.service';

/**
 * Sprint 8 — Archival module.
 *
 * Registers the nightly job that moves responses for old ended events to
 * the `responses_archive` cold collection. Import this in AppModule.
 */
@Module({
  imports: [
    ScheduleModule.forRoot(),
    MongooseModule.forFeature([
      { name: EventEntity.name, schema: EventEntitySchema },
      { name: ResponseEntity.name, schema: ResponseSchema },
    ]),
  ],
  providers: [ArchivalService],
  exports: [ArchivalService],
})
export class ArchivalModule {}
