import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module.js';
import { createObserveModule } from '@nestjs/observe';
import { PostsModule } from './posts/posts.module.js';
import { SectionsModule } from './sections/section.module.js';
import { TextsModule } from './texts/text.module.js';
import { AuthModule } from './auth/auth.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    DatabaseModule,
    AuthModule,
    PostsModule,
    SectionsModule,
    TextsModule,
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'blog',
    }),
  ]
})
export class AppModule {}
