import React, { useState } from 'react'
import { WeeklyMeal, Recipe } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight, Plus, Calendar } from 'lucide-react'
import { getDayOfWeekName, generateWeekDates, getWeekStartDate } from '@/lib/utils'
import { RecipeCard } from './RecipeCard'

interface WeeklyCalendarProps {
  weeklyMeals: WeeklyMeal[]
  onAddMeal?: (dayOfWeek: number, mealType: 'breakfast' | 'dinner') => void
  onRemoveMeal?: (mealId: string) => void
  onToggleComplete?: (mealId: string) => void
  onViewRecipe?: (recipe: Recipe) => void
  className?: string
}

export function WeeklyCalendar({
  weeklyMeals,
  onAddMeal,
  onRemoveMeal,
  onToggleComplete,
  onViewRecipe,
  className = ''
}: WeeklyCalendarProps) {
  const [currentWeekStart, setCurrentWeekStart] = useState(getWeekStartDate())
  
  const weekDates = generateWeekDates(currentWeekStart)
  
  const getMealForDay = (dayOfWeek: number, mealType: 'breakfast' | 'dinner') => {
    return weeklyMeals.find(meal => 
      meal.dayOfWeek === dayOfWeek && meal.mealType === mealType
    )
  }

  const goToPreviousWeek = () => {
    const newWeekStart = new Date(currentWeekStart)
    newWeekStart.setDate(newWeekStart.getDate() - 7)
    setCurrentWeekStart(newWeekStart)
  }

  const goToNextWeek = () => {
    const newWeekStart = new Date(currentWeekStart)
    newWeekStart.setDate(newWeekStart.getDate() + 7)
    setCurrentWeekStart(newWeekStart)
  }

  const goToCurrentWeek = () => {
    setCurrentWeekStart(getWeekStartDate())
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Week Navigation */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            size="sm"
            onClick={goToPreviousWeek}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={goToCurrentWeek}
          >
            <Calendar className="w-4 h-4 mr-2" />
            이번 주
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={goToNextWeek}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="text-lg font-semibold">
          {currentWeekStart.toLocaleDateString('ko-KR', { 
            year: 'numeric', 
            month: 'long' 
          })} {currentWeekStart.getDate()}일 ~ {weekDates[6].toLocaleDateString('ko-KR', { 
            month: 'long', 
            day: 'numeric' 
          })}일
        </div>
      </div>

      {/* Weekly Calendar Grid */}
      <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
        {weekDates.map((date, dayIndex) => {
          const dayOfWeek = date.getDay()
          const breakfastMeal = getMealForDay(dayOfWeek, 'breakfast')
          const dinnerMeal = getMealForDay(dayOfWeek, 'dinner')
          
          return (
            <Card key={dayIndex} className="min-h-[400px]">
              <CardHeader className="pb-3">
                <CardTitle className="text-center text-lg">
                  <div className="text-sm text-gray-500 mb-1">
                    {getDayOfWeekName(dayOfWeek)}
                  </div>
                  <div className="text-xl font-bold">
                    {date.getDate()}
                  </div>
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Breakfast Section */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-medium text-yellow-700">아침</h3>
                    {!breakfastMeal && onAddMeal && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onAddMeal(dayOfWeek, 'breakfast')}
                        className="h-6 w-6 p-0"
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    )}
                  </div>
                  
                  {breakfastMeal ? (
                    <div className="relative">
                      <RecipeCard
                        recipe={breakfastMeal.recipe}
                        onViewDetails={onViewRecipe}
                        className="text-xs"
                      />
                      <div className="absolute top-2 right-2 flex space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onToggleComplete?.(breakfastMeal.id)}
                          className={`h-6 w-6 p-0 ${
                            breakfastMeal.isCompleted 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          ✓
                        </Button>
                        {onRemoveMeal && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onRemoveMeal(breakfastMeal.id)}
                            className="h-6 w-6 p-0 bg-red-100 text-red-700 hover:bg-red-200"
                          >
                            ×
                          </Button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="h-24 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                      <span className="text-gray-400 text-xs">레시피 추가</span>
                    </div>
                  )}
                </div>

                {/* Dinner Section */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-medium text-blue-700">저녁</h3>
                    {!dinnerMeal && onAddMeal && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onAddMeal(dayOfWeek, 'dinner')}
                        className="h-6 w-6 p-0"
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    )}
                  </div>
                  
                  {dinnerMeal ? (
                    <div className="relative">
                      <RecipeCard
                        recipe={dinnerMeal.recipe}
                        onViewDetails={onViewRecipe}
                        className="text-xs"
                      />
                      <div className="absolute top-2 right-2 flex space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onToggleComplete?.(dinnerMeal.id)}
                          className={`h-6 w-6 p-0 ${
                            dinnerMeal.isCompleted 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          ✓
                        </Button>
                        {onRemoveMeal && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onRemoveMeal(dinnerMeal.id)}
                            className="h-6 w-6 p-0 bg-red-100 text-red-700 hover:bg-red-200"
                          >
                            ×
                          </Button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="h-24 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                      <span className="text-gray-400 text-xs">레시피 추가</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
