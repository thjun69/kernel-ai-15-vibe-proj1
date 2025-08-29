import React from 'react'
import { Recipe } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Clock, ChefHat, Users, Utensils } from 'lucide-react'
import { formatCookingTime, formatDifficulty, formatMealType } from '@/lib/utils'

interface RecipeCardProps {
  recipe: Recipe
  onViewDetails?: (recipe: Recipe) => void
  onAddToPlan?: (recipe: Recipe) => void
  isInPlan?: boolean
  className?: string
}

export function RecipeCard({
  recipe,
  onViewDetails,
  onAddToPlan,
  isInPlan = false,
  className = ''
}: RecipeCardProps) {
  return (
    <Card className={`recipe-card ${className}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg font-semibold text-gray-900 mb-2">
              {recipe.name}
            </CardTitle>
            <p className="text-sm text-gray-600 line-clamp-2">
              {recipe.description}
            </p>
          </div>
          <div className="flex flex-col items-end space-y-1">
            <span className={`meal-time-badge ${
              recipe.mealType === 'breakfast' ? 'breakfast-badge' : 'dinner-badge'
            }`}>
              {formatMealType(recipe.mealType)}
            </span>
            <span className={`difficulty-badge ${recipe.difficulty}`}>
              {formatDifficulty(recipe.difficulty)}
            </span>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{formatCookingTime(recipe.cookingTime)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>{recipe.servings}인분</span>
            </div>
            <div className="flex items-center space-x-1">
              <Utensils className="w-4 h-4" />
              <span>{recipe.nutrition.calories}kcal</span>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-900 mb-2">주요 재료</h4>
          <div className="flex flex-wrap gap-1">
            {recipe.ingredients.slice(0, 4).map((ingredient, index) => (
              <span
                key={index}
                className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"
              >
                {ingredient.name}
              </span>
            ))}
            {recipe.ingredients.length > 4 && (
              <span className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                +{recipe.ingredients.length - 4}개
              </span>
            )}
          </div>
        </div>

        {recipe.allergens.length > 0 && (
          <div className="mb-4">
            <h4 className="text-sm font-medium text-red-600 mb-1">알레르기 정보</h4>
            <div className="flex flex-wrap gap-1">
              {recipe.allergens.map((allergen, index) => (
                <span
                  key={index}
                  className="inline-block bg-red-100 text-red-700 text-xs px-2 py-1 rounded"
                >
                  {allergen}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewDetails?.(recipe)}
            className="flex-1"
          >
            상세보기
          </Button>
          <Button
            variant={isInPlan ? "secondary" : "default"}
            size="sm"
            onClick={() => onAddToPlan?.(recipe)}
            className="flex-1"
            disabled={isInPlan}
          >
            {isInPlan ? '추가됨' : '식단에 추가'}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
