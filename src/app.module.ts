import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { TenantsModule } from './tenants/tenants.module';
import { ConnectionsModule } from './connections/connections.module';
import { CommunitiesModule } from './communities/communities.module';
import { MarketplaceModule } from './marketplace/marketplace.module';
import { CoursesModule } from './courses/courses.module';
import { CrmModule } from './crm/crm.module';
import { MessagingModule } from './messaging/messaging.module';
import { NotificationsModule } from './notifications/notifications.module';
import { EventsModule } from './events/events.module';
import { PaymentsModule } from './payments/payments.module';
import { SkillsModule } from './skills/skills.module';
import { AiModule } from './ai/ai.module';
import { FilesModule } from './files/files.module';
import { AppController } from './app.controller';

@Module({
  imports: [
    // Global configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // Core infrastructure
    PrismaModule,

    // Business modules
    AuthModule,
    UsersModule,
    TenantsModule,
    ConnectionsModule,
    CommunitiesModule,
    MarketplaceModule,
    CoursesModule,
    CrmModule,
    MessagingModule,
    NotificationsModule,
    EventsModule,
    PaymentsModule,
    SkillsModule,
    AiModule,
    FilesModule,
  ],
  controllers: [AppController],
})
export class AppModule {}