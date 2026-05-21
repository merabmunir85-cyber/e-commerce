import { Category } from './category.model';

export interface Product {
  id: number;
  title: string;       // NOT "name" — API uses "title"
  slug: string;
  price: number;
  description: string;
  category: Category;
  images: string[];    // array of URL strings, NOT objects
}