import { Module } from '@nestjs/common';

import { EventsModule } from '../events/events.module';
import { ParticipantModule } from '../participants/participant.module';
import { ActivityModule } from '../activities/activity.module';
import { ResponseModule } from '../responses/response.module';
import { QuestionsModule } from '../questions/questions.module';
import { AnalyticsModule } from '../analytics/analytics.module';

import { RealtimeGateway } from './realtime.gateway';
import { RateLimitService } from './rate-limit.service';

@Module({
  imports: [
    EventsModule,
    ParticipantModule,
    ActivityModule,
    ResponseModule,
    QuestionsModule,
    AnalyticsModule,
  ],
  // ConfigService is available globally (ConfigModule.forRoot({ isGlobal: true }))
  // so it does not need to be imported here explicitly.
  providers: [RealtimeGateway, RateLimitService],
  exports: [RealtimeGateway, RateLimitService],
})
export class RealtimeModule {}