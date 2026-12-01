import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import betterSqlite3 from "better-sqlite3";
import { DB_CONNECTION } from "../database/database.module.js";
import { Section } from "./section.model.js";
import { CreateSectionDto } from "./dto/CreateSection.dto.js";
import { EditSectionDto } from "./dto/EditSection.dto.js";

@Injectable()
export class SectionService {
    constructor(
        @Inject(DB_CONNECTION) private readonly db: betterSqlite3.Database
    ) {}

    listAll(): Section[] {
        const stmt = this.db.prepare('SELECT * FROM Sections');
        return stmt.all() as Section[];
    }

    getByPostId(id: string): Section[] | undefined {
        const stmt = this.db.prepare('SELECT * FROM Sections WHERE postId = ?');
        return stmt.all(id) as Section[] | undefined;
    }

    create(Section: CreateSectionDto): void {
        const stmt = this.db.prepare('INSERT INTO Sections (title, created_at, postId) VALUES (?, ?, ?)');

        stmt.run(
            Section.title, 
            new Date().toISOString(), 
            Section.postId
        );
    }

    update(id: string, Section: EditSectionDto): void {
        const stmt = this.db.prepare('UPDATE Sections SET title = ? WHERE id = ?');
        stmt.run(Section.title, id);
    }

    delete(id: string): void {
        const stmt = this.db.prepare('DELETE FROM Sections WHERE id = ?');
        const info = stmt.run(id);

        if (info.changes === 0) {
            throw new NotFoundException(`Section with id ${id} not found`);
        }
        stmt.run(id);
    }
}