import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import betterSqlite3 from "better-sqlite3";
import { DB_CONNECTION } from "../database/database.module.js";
import { Post } from "./post.model.js";
import { CreateEditPostDto } from "./dto/CreateEditPost.dto.js";
import { PostDto, SectionDto } from "./dto/PostDto.js";
import { Section } from "../sections/section.model.js";
import { Text } from "../texts/text.model.js";


@Injectable()
export class PostService {
    constructor(
        @Inject(DB_CONNECTION) private readonly db: betterSqlite3.Database
    ) {}

    listAll(): Post[] {
        const stmt = this.db.prepare('SELECT * FROM posts');
        return stmt.all() as Post[];
    }

    listAllPublished(): Post[] {
        const stmt = this.db.prepare('SELECT * FROM posts WHERE is_draft = 0');
        return stmt.all() as Post[];
    }

    getById(id: string): PostDto | undefined {
        const postDto = {} as PostDto;
        postDto.id = id;

        const post = this.db.prepare('SELECT * FROM posts WHERE id = ?').get(id) as Post | undefined;
        if (!post) {
            throw new NotFoundException(`Post with id ${id} not found`);
        }

        postDto.id = post.id;
        postDto.title = post.title;
        postDto.created_at = post.created_at;
        postDto.published_at = post.published_at;
        postDto.is_draft = post.is_draft;
        postDto.sections = [];

        const sections = this.db.prepare('SELECT * FROM sections WHERE postId = ?').all(id) as Section[] | undefined;
        if (sections && sections.length > 0) {
            sections.forEach(section => {
                const sectionDto = {} as SectionDto;
                sectionDto.id = section.id;
                sectionDto.postId = section.postId;
                sectionDto.title = section.title;
                sectionDto.created_at = section.created_at;
                sectionDto.texts = [];

                postDto.sections?.push(sectionDto);

                const texts = this.db.prepare('SELECT * FROM texts WHERE sectionId = ?').all(section.id) as Text[] | undefined;
                
                if (texts && texts.length > 0) {
                    sectionDto.texts = texts.map(text => {
                        return {
                            id: text.id,
                            sectionId: text.sectionId,
                            content: text.content,
                            withImage: text.image === null ? false : true,
                            created_at: text.created_at
                        };
                    });
                }
            });
        }
        return postDto;
    }

    publish(id: string): void {
        const stmt = this.db.prepare('UPDATE posts SET is_draft = 0, published_at = ? WHERE id = ?');
        stmt.run(new Date().toISOString(), id);
    }

    create(post: CreateEditPostDto): void {
        const stmt = this.db.prepare('INSERT INTO posts (title, created_at, published_at, is_draft) VALUES (?, ?, ?, ?)');

        stmt.run(
            post.title, 
            new Date().toISOString(), 
            null, 
            1
        );
    }

    update(id: string, post: CreateEditPostDto): void {
        const stmt = this.db.prepare('UPDATE posts SET title = ? WHERE id = ?');
        stmt.run(post.title, id);
    }

    delete(id: string): void {
        const stmt = this.db.prepare('DELETE FROM posts WHERE id = ?');
        const info = stmt.run(id);

        if (info.changes === 0) {
            throw new NotFoundException(`Post with id ${id} not found`);
        }
        stmt.run(id);
    }
}