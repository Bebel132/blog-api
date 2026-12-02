export interface Text {
  id: string;
  sectionId: string;
  content: string;
  image?: Buffer | null;
  created_at: string;
}