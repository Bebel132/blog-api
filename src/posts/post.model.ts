export interface Post {
  id: string;
  title: string;
  created_at: Date;
  published_at: Date;
  is_draft: boolean;
}