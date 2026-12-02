export interface Post {
  id: number;
  title: string;
  created_at: Date;
  published_at: Date;
  is_draft: boolean;
}