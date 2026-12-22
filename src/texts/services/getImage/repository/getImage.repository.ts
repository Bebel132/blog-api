import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import { SQLiteWrapper } from "../../../../shared/database/sqlite-wrapper.js";

@Injectable()
export class GetImageRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: SQLiteWrapper) { }
    
    async getImage(id: number): Promise<Buffer | null> {
        const row = await this.db.get<{ image: Uint8Array | null }>('SELECT image FROM texts WHERE id = ?', [id]);

        return row?.image == null ? null : Buffer.from(row.image);
    }
}