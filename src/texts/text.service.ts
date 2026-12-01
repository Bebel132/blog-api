import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import betterSqlite3 from "better-sqlite3";
import { DB_CONNECTION } from "../database/database.module.js";
import { Text } from "./text.model.js";
import { CreateTextDto } from "./dto/CreateText.dto.js";
import { EditTextDto } from "./dto/EditText.dto.js";

@Injectable()
export class TextService {
    constructor(
        @Inject(DB_CONNECTION) private readonly db: betterSqlite3.Database
    ) {}

    listAll(): Text[] {
        const stmt = this.db.prepare('SELECT * FROM Texts');
        return stmt.all() as Text[];
    }

    getBySectionId(id: string): Text[] {
        const stmt = this.db.prepare('SELECT * FROM Texts WHERE sectionId = ?');
        return stmt.all(id) as Text[];
    }

    create(Text: CreateTextDto): void {
        const stmt = this.db.prepare('INSERT INTO Texts (Content, created_at, sectionId) VALUES (?, ?, ?)');

        stmt.run(
            Text.content, 
            new Date().toISOString(), 
            Text.sectionId
        );
    }

    update(id: string, Text: EditTextDto): void {
        const stmt = this.db.prepare('UPDATE Texts SET Content = ? WHERE id = ?');
        stmt.run(Text.content, id);
    }

    delete(id: string): void {
        const stmt = this.db.prepare('DELETE FROM Texts WHERE id = ?');
        const info = stmt.run(id);

        if (info.changes === 0) {
            throw new NotFoundException(`Text with id ${id} not found`);
        }
        stmt.run(id);
    }
}