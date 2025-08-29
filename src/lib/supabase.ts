import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface Database {
  public: {
    Tables: {
      recipes: {
        Row: {
          id: string
          name: string
          description: string
          ingredients: any
          instructions: string[]
          cooking_time: number
          difficulty: 'easy' | 'medium' | 'hard'
          servings: number
          nutrition: any
          image_url?: string
          tags: string[]
          meal_type: 'breakfast' | 'dinner'
          allergens: string[]
          dietary_restrictions: string[]
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          description: string
          ingredients: any
          instructions: string[]
          cooking_time: number
          difficulty: 'easy' | 'medium' | 'hard'
          servings: number
          nutrition: any
          image_url?: string
          tags: string[]
          meal_type: 'breakfast' | 'dinner'
          allergens: string[]
          dietary_restrictions: string[]
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string
          ingredients?: any
          instructions?: string[]
          cooking_time?: number
          difficulty?: 'easy' | 'medium' | 'hard'
          servings?: number
          nutrition?: any
          image_url?: string
          tags?: string[]
          meal_type?: 'breakfast' | 'dinner'
          allergens?: string[]
          dietary_restrictions?: string[]
          created_at?: string
          updated_at?: string
        }
      }
      weekly_plans: {
        Row: {
          id: string
          user_id: string
          week_start_date: string
          meals: any
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          week_start_date: string
          meals: any
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          week_start_date?: string
          meals?: any
          created_at?: string
          updated_at?: string
        }
      }
      user_preferences: {
        Row: {
          id: string
          user_id: string
          allergies: string[]
          dietary_restrictions: string[]
          cooking_skill: 'beginner' | 'intermediate' | 'advanced'
          preferred_cooking_time: number
          household_size: number
          budget: 'low' | 'medium' | 'high'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          allergies: string[]
          dietary_restrictions: string[]
          cooking_skill: 'beginner' | 'intermediate' | 'advanced'
          preferred_cooking_time: number
          household_size: number
          budget: 'low' | 'medium' | 'high'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          allergies?: string[]
          dietary_restrictions?: string[]
          cooking_skill?: 'beginner' | 'intermediate' | 'advanced'
          preferred_cooking_time?: number
          household_size?: number
          budget?: 'low' | 'medium' | 'high'
          created_at?: string
          updated_at?: string
        }
      }
      shopping_lists: {
        Row: {
          id: string
          weekly_plan_id: string
          items: any
          total_estimated_cost: number
          created_at: string
        }
        Insert: {
          id?: string
          weekly_plan_id: string
          items: any
          total_estimated_cost: number
          created_at?: string
        }
        Update: {
          id?: string
          weekly_plan_id?: string
          items?: any
          total_estimated_cost?: number
          created_at?: string
        }
      }
      chat_messages: {
        Row: {
          id: string
          user_id: string
          content: string
          role: 'user' | 'assistant'
          timestamp: string
          recipe_id?: string
        }
        Insert: {
          id?: string
          user_id: string
          content: string
          role: 'user' | 'assistant'
          timestamp?: string
          recipe_id?: string
        }
        Update: {
          id?: string
          user_id?: string
          content?: string
          role?: 'user' | 'assistant'
          timestamp?: string
          recipe_id?: string
        }
      }
    }
  }
}
