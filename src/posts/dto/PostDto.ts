import { Section } from "../../sections/section.model.js";
import { Post } from "../post.model.js";
import { Text } from "../../texts/text.model.js";

export interface PostDto extends Post {
    sections: SectionDto[];
}

export interface SectionDto extends Section {
    texts: Text[];
}