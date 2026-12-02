export interface Text {
  id: number;
  sectionId: number;
  content: string;
  image?: Buffer | null;
  created_at: string;
}