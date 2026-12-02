import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import betterSqlite3 from "better-sqlite3";
import { DB_CONNECTION } from "../database/database.module.js";
import { Text } from "./text.model.js";
import { CreateTextDto } from "./dto/CreateText.dto.js";
import { EditTextDto } from "./dto/EditText.dto.js";
import { TextDto } from "./dto/GetTextDto.js";

@Injectable()
export class TextService {
    constructor(
        @Inject(DB_CONNECTION) private readonly db: betterSqlite3.Database
    ) {}

    listAll(): TextDto[] {
        const stmt = this.db.prepare('SELECT * FROM Texts');
        const data = stmt.all() as Text[];
        return data.map(text => {
            return {
                id: text.id,
                sectionId: text.sectionId,
                content: text.content,
                withImage: text.image === null ? false : true,
                created_at: text.created_at
            };
        });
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

    insertImage(id: string, image: Buffer): void {
        const stmt = this.db.prepare('UPDATE Texts SET image = ? WHERE id = ?');
        const info = stmt.run(image, id);

        if (info.changes === 0) {
            throw new NotFoundException(`Text with id ${id} not found`);
        }
        stmt.run(image, id);
    }

    getImage(id: string): Buffer | null {
        const stmt = this.db.prepare('SELECT image FROM Texts WHERE id = ?');
        const row = stmt.get(id) as { image: Buffer | null };

        return row.image as Buffer | null;
    }
}