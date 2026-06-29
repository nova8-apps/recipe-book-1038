export interface Ingredient {
  name: string;
  amount: string;
  unit: string;
}

export interface Step {
  number: number;
  instruction: string;
  imageUrl?: string;
}

export type Cuisine = 'Italian' | 'Japanese' | 'Mexican' | 'Indian' | 'Thai' | 'American' | 'French' | 'Mediterranean';
export type DietaryTag = 'Vegetarian' | 'Vegan' | 'Gluten-Free' | 'Dairy-Free' | 'Keto' | 'High-Protein';
export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface Recipe {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  cuisine: Cuisine;
  difficulty: Difficulty;
  cookTime: number;     // minutes
  prepTime: number;     // minutes
  servings: number;
  calories: number;
  rating: number;
  reviewCount: number;
  tags: DietaryTag[];
  ingredients: Ingredient[];
  steps: Step[];
  featured: boolean;
}
