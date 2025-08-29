export interface Recipe {
  id: string;
  name: string;
  description: string;
  ingredients: Ingredient[];
  instructions: string[];
  cookingTime: number; // minutes
  difficulty: 'easy' | 'medium' | 'hard';
  servings: number;
  nutrition: NutritionInfo;
  imageUrl?: string;
  tags: string[];
  mealType: 'breakfast' | 'dinner';
  allergens: string[];
  dietaryRestrictions: string[];
}

export interface Ingredient {
  id: string;
  name: string;
  amount: number;
  unit: string;
  category: 'vegetable' | 'meat' | 'dairy' | 'grain' | 'spice' | 'other';
}

export interface NutritionInfo {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
}

export interface WeeklyPlan {
  id: string;
  userId: string;
  weekStartDate: string; // ISO date string
  meals: WeeklyMeal[];
  createdAt: string;
  updatedAt: string;
}

export interface WeeklyMeal {
  id: string;
  dayOfWeek: number; // 0-6 (Sunday-Saturday)
  mealType: 'breakfast' | 'dinner';
  recipe: Recipe;
  isCompleted: boolean;
}

export interface UserPreferences {
  id: string;
  userId: string;
  allergies: string[];
  dietaryRestrictions: string[];
  cookingSkill: 'beginner' | 'intermediate' | 'advanced';
  preferredCookingTime: number; // max minutes
  householdSize: number;
  budget: 'low' | 'medium' | 'high';
}

export interface ShoppingList {
  id: string;
  weeklyPlanId: string;
  items: ShoppingItem[];
  totalEstimatedCost: number;
  createdAt: string;
}

export interface ShoppingItem {
  id: string;
  ingredient: Ingredient;
  quantity: number;
  isChecked: boolean;
  estimatedCost: number;
  category: string;
}

export interface ChatMessage {
  id: string;
  userId: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: string;
  recipeId?: string;
}

export interface FilterOptions {
  allergies: string[];
  dietaryRestrictions: string[];
  maxCookingTime: number;
  difficulty: 'easy' | 'medium' | 'hard' | 'all';
  mealType: 'breakfast' | 'dinner' | 'all';
}
