import path from "path";
import fs from "fs";

export type CardItem = {
  id: number;
  title: string;
  image: string;
  info: string;
  date: string;
};

export function getCardsData(): CardItem[] {
  const filePath = path.join(process.cwd(), "public/data/data.json");
  const raw = fs.readFileSync(filePath, "utf-8");
  const data: CardItem[] = JSON.parse(raw);
  return data;
}
