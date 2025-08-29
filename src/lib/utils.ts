import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCookingTime(minutes: number): string {
  if (minutes < 60) {
    return `${minutes}분`
  }
  const hours = Math.floor(minutes / 60)
  const remainingMinutes = minutes % 60
  if (remainingMinutes === 0) {
    return `${hours}시간`
  }
  return `${hours}시간 ${remainingMinutes}분`
}

export function formatDifficulty(difficulty: string): string {
  const difficultyMap = {
    easy: '쉬움',
    medium: '보통',
    hard: '어려움'
  }
  return difficultyMap[difficulty as keyof typeof difficultyMap] || difficulty
}

export function formatMealType(mealType: string): string {
  const mealTypeMap = {
    breakfast: '아침',
    dinner: '저녁'
  }
  return mealTypeMap[mealType as keyof typeof mealTypeMap] || mealType
}

export function getDayOfWeekName(day: number): string {
  const days = ['일', '월', '화', '수', '목', '금', '토']
  return days[day] || ''
}

export function calculateTotalCost(items: any[]): number {
  return items.reduce((total, item) => total + (item.estimatedCost || 0), 0)
}

export function groupIngredientsByCategory(ingredients: any[]): Record<string, any[]> {
  return ingredients.reduce((groups, ingredient) => {
    const category = ingredient.category || 'other'
    if (!groups[category]) {
      groups[category] = []
    }
    groups[category].push(ingredient)
    return groups
  }, {})
}

export function generateWeekDates(startDate: Date): Date[] {
  const dates: Date[] = []
  for (let i = 0; i < 7; i++) {
    const date = new Date(startDate)
    date.setDate(date.getDate() + i)
    dates.push(date)
  }
  return dates
}

export function getWeekStartDate(date: Date = new Date()): Date {
  const d = new Date(date)
  const day = d.getDay()
  const diff = d.getDate() - day + (day === 0 ? -6 : 1) // 월요일을 시작으로
  return new Date(d.setDate(diff))
}

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}
