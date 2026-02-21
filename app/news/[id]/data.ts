import path from "path";
import fs from "fs";

export type NewsItem = {
  id: number;
  title: string;
  heading: string;
  date: string;
  info: string;
  image: string;
};

export function getNewsData(): NewsItem[] {
  const filePath = path.join(process.cwd(), "public/data/newsData.json");
  const raw = fs.readFileSync(filePath, "utf-8");
  const data: NewsItem[] = JSON.parse(raw);
  return data;
}

export function getNewsById(id: string): NewsItem | null {
  const data = getNewsData();
  return data.find((item) => item.id.toString() === id) || null;
}
