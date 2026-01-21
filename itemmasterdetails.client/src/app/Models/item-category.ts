import { Item } from "./item";

export interface ItemCategory {
  itemCategoryID: number;
  name: string;
  items: Item[];
}
