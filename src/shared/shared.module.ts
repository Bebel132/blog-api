import { Module, Global } from '@nestjs/common';
import Database from 'better-sqlite3';
import { join } from 'path';

export const DB_CONNECTION = 'DB_CONNECTION';

Global()
@Module({
    
})
export class SharedModule {}