'use client'

import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { WeeklyCalendar } from '@/components/WeeklyCalendar'
import { AIChatbot } from '@/components/AIChatbot'
import { RecipeCard } from '@/components/RecipeCard'
import { Recipe, WeeklyMeal, UserPreferences } from '@/types'
import { AIService } from '@/lib/ai-service'
import { getWeekStartDate } from '@/lib/utils'
import { ChefHat, Calendar, MessageCircle, ShoppingCart, Settings, Sparkles } from 'lucide-react'

export default function HomePage() {
  const [weeklyMeals, setWeeklyMeals] = useState<WeeklyMeal[]>([])
  const [userPreferences, setUserPreferences] = useState<UserPreferences>({
    id: '1',
    userId: 'user1',
    allergies: [],
    dietaryRestrictions: [],
    cookingSkill: 'beginner',
    preferredCookingTime: 30,
    householdSize: 1,
    budget: 'medium'
  })
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false)
  const [activeTab, setActiveTab] = useState<'calendar' | 'chat' | 'settings'>('calendar')

  // Mock recipes for demonstration
  const mockRecipes: Recipe[] = [
    {
      id: '1',
      name: '아보카도 토스트',
      description: '간단하고 건강한 아침 식사',
      ingredients: [
        { id: '1', name: '식빵', amount: 2, unit: '장', category: 'grain' },
        { id: '2', name: '아보카도', amount: 1, unit: '개', category: 'vegetable' },
        { id: '3', name: '올리브오일', amount: 1, unit: '큰술', category: 'other' }
      ],
      instructions: [
        '식빵을 토스터에 굽습니다',
        '아보카도를 으깨서 페이스트로 만듭니다',
        '구운 빵에 아보카도를 발라냅니다'
      ],
      cookingTime: 10,
      difficulty: 'easy',
      servings: 1,
      nutrition: {
        calories: 250,
        protein: 8,
        carbs: 25,
        fat: 15,
        fiber: 8
      },
      mealType: 'breakfast',
      allergens: [],
      dietaryRestrictions: ['vegetarian'],
      tags: ['간단', '건강식']
    },
    {
      id: '2',
      name: '닭가슴살 샐러드',
      description: '단백질이 풍부한 저녁 식사',
      ingredients: [
        { id: '4', name: '닭가슴살', amount: 150, unit: 'g', category: 'meat' },
        { id: '5', name: '양상추', amount: 2, unit: '잎', category: 'vegetable' },
        { id: '6', name: '토마토', amount: 1, unit: '개', category: 'vegetable' }
      ],
      instructions: [
        '닭가슴살을 구워줍니다',
        '야채를 씻어서 준비합니다',
        '모든 재료를 섞어서 드레싱을 뿌립니다'
      ],
      cookingTime: 20,
      difficulty: 'easy',
      servings: 1,
      nutrition: {
        calories: 300,
        protein: 35,
        carbs: 10,
        fat: 12,
        fiber: 5
      },
      mealType: 'dinner',
      allergens: [],
      dietaryRestrictions: [],
      tags: ['단백질', '다이어트']
    }
  ]

  const generateWeeklyPlan = async () => {
    setIsGeneratingPlan(true)
    try {
      const recipes = await AIService.generateWeeklyMealPlan(
        userPreferences,
        getWeekStartDate().toISOString()
      )
      
      // Convert recipes to weekly meals
      const newWeeklyMeals: WeeklyMeal[] = []
      const weekStart = getWeekStartDate()
      
      recipes.forEach((recipe, index) => {
        const dayOfWeek = (index % 7) // 0-6 (Sunday-Saturday)
        const mealType = index < 7 ? 'breakfast' : 'dinner'
        
        newWeeklyMeals.push({
          id: `meal-${index}`,
          dayOfWeek,
          mealType,
          recipe,
          isCompleted: false
        })
      })
      
      setWeeklyMeals(newWeeklyMeals)
    } catch (error) {
      console.error('Error generating plan:', error)
      // Fallback to mock data
      setWeeklyMeals(mockRecipes.map((recipe, index) => ({
        id: `meal-${index}`,
        dayOfWeek: index % 7,
        mealType: index < 7 ? 'breakfast' : 'dinner',
        recipe,
        isCompleted: false
      })))
    } finally {
      setIsGeneratingPlan(false)
    }
  }

  const handleAddMeal = (dayOfWeek: number, mealType: 'breakfast' | 'dinner') => {
    // For demo, add a random recipe
    const availableRecipes = mockRecipes.filter(r => r.mealType === mealType)
    if (availableRecipes.length > 0) {
      const randomRecipe = availableRecipes[Math.floor(Math.random() * availableRecipes.length)]
      const newMeal: WeeklyMeal = {
        id: `meal-${Date.now()}`,
        dayOfWeek,
        mealType,
        recipe: randomRecipe,
        isCompleted: false
      }
      setWeeklyMeals(prev => [...prev, newMeal])
    }
  }

  const handleRemoveMeal = (mealId: string) => {
    setWeeklyMeals(prev => prev.filter(meal => meal.id !== mealId))
  }

  const handleToggleComplete = (mealId: string) => {
    setWeeklyMeals(prev => 
      prev.map(meal => 
        meal.id === mealId 
          ? { ...meal, isCompleted: !meal.isCompleted }
          : meal
      )
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <ChefHat className="w-8 h-8 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900">
                1인 가구 주간 레시피 플래너
              </h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button
                onClick={generateWeeklyPlan}
                disabled={isGeneratingPlan}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                {isGeneratingPlan ? '생성 중...' : 'AI 식단 생성'}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-white p-1 rounded-lg shadow-sm mb-8">
          <Button
            variant={activeTab === 'calendar' ? 'default' : 'ghost'}
            onClick={() => setActiveTab('calendar')}
            className="flex items-center space-x-2"
          >
            <Calendar className="w-4 h-4" />
            <span>주간 캘린더</span>
          </Button>
          <Button
            variant={activeTab === 'chat' ? 'default' : 'ghost'}
            onClick={() => setActiveTab('chat')}
            className="flex items-center space-x-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>AI 상담</span>
          </Button>
          <Button
            variant={activeTab === 'settings' ? 'default' : 'ghost'}
            onClick={() => setActiveTab('settings')}
            className="flex items-center space-x-2"
          >
            <Settings className="w-4 h-4" />
            <span>설정</span>
          </Button>
        </div>

        {/* Tab Content */}
        {activeTab === 'calendar' && (
          <div className="space-y-8">
            <WeeklyCalendar
              weeklyMeals={weeklyMeals}
              onAddMeal={handleAddMeal}
              onRemoveMeal={handleRemoveMeal}
              onToggleComplete={handleToggleComplete}
            />
            
            {weeklyMeals.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <ShoppingCart className="w-5 h-5" />
                    <span>장바구니 생성</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    주간 식단에 필요한 모든 재료를 자동으로 계산하여 장바구니를 생성할 수 있습니다.
                  </p>
                  <Button className="bg-green-600 hover:bg-green-700">
                    장바구니 생성하기
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {activeTab === 'chat' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <AIChatbot userId="user1" />
            </div>
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>추천 레시피</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mockRecipes.map(recipe => (
                    <RecipeCard
                      key={recipe.id}
                      recipe={recipe}
                      className="text-sm"
                    />
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <Card>
            <CardHeader>
              <CardTitle>사용자 설정</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                알레르기, 식단 제한, 요리 실력 등을 설정할 수 있습니다.
              </p>
              {/* Settings form would go here */}
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
