import { Recipe, FilterOptions } from '@/types'

const OPENAI_API_KEY = process.env.OPENAI_API_KEY

export class AIService {
  private static async callOpenAI(prompt: string, systemPrompt?: string) {
    if (!OPENAI_API_KEY) {
      throw new Error('OpenAI API key is not configured')
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: systemPrompt || '당신은 1인 가구를 위한 요리 전문가입니다. 친근하고 실용적인 조언을 제공해주세요.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 1000,
        temperature: 0.7,
      }),
    })

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.statusText}`)
    }

    const data = await response.json()
    return data.choices[0].message.content
  }

  static async generateWeeklyMealPlan(
    userPreferences: any,
    weekStartDate: string
  ): Promise<Recipe[]> {
    const prompt = `
다음 조건에 맞는 1주일 아침과 저녁 식단을 생성해주세요:

사용자 정보:
- 알레르기: ${userPreferences.allergies.join(', ') || '없음'}
- 식단 제한: ${userPreferences.dietaryRestrictions.join(', ') || '없음'}
- 요리 실력: ${userPreferences.cookingSkill}
- 선호 조리 시간: ${userPreferences.preferredCookingTime}분 이하
- 예산: ${userPreferences.budget}

요구사항:
1. 월요일부터 일요일까지 아침 7개, 저녁 7개 총 14개 레시피
2. 각 레시피는 다음 정보를 포함해야 함:
   - 이름 (한국어)
   - 간단한 설명
   - 재료 목록 (수량과 단위 포함)
   - 조리 단계 (3-5단계)
   - 조리 시간 (분)
   - 난이도 (easy/medium/hard)
   - 1인분 기준 영양 정보 (칼로리, 단백질, 탄수화물, 지방, 섬유질)
   - 알레르기 정보
   - 식단 제한 정보

3. JSON 형식으로 응답해주세요.
4. 실제로 만들 수 있는 실용적인 레시피여야 합니다.
5. 계절에 맞는 재료를 사용해주세요.
6. 1인 가구에 적합한 분량으로 설정해주세요.

응답은 반드시 유효한 JSON 형식이어야 합니다.
`

    const systemPrompt = `당신은 1인 가구를 위한 요리 전문가입니다. 
실용적이고 맛있는 레시피를 제공하며, 사용자의 알레르기와 식단 제한을 반드시 고려합니다.
응답은 항상 유효한 JSON 형식이어야 합니다.`

    try {
      const response = await this.callOpenAI(prompt, systemPrompt)
      const recipes = JSON.parse(response)
      return recipes
    } catch (error) {
      console.error('Error generating meal plan:', error)
      throw new Error('식단 생성에 실패했습니다. 다시 시도해주세요.')
    }
  }

  static async getRecipeAdvice(recipe: Recipe, question: string): Promise<string> {
    const prompt = `
레시피 정보:
- 이름: ${recipe.name}
- 설명: ${recipe.description}
- 재료: ${recipe.ingredients.map(i => `${i.name} ${i.amount}${i.unit}`).join(', ')}
- 조리 단계: ${recipe.instructions.join('\n')}
- 조리 시간: ${recipe.cookingTime}분
- 난이도: ${recipe.difficulty}

사용자 질문: ${question}

위 레시피에 대한 질문에 친근하고 실용적인 답변을 해주세요. 
대체 재료, 조리 팁, 시간 절약 방법 등을 포함해서 답변해주세요.
`

    try {
      const response = await this.callOpenAI(prompt)
      return response
    } catch (error) {
      console.error('Error getting recipe advice:', error)
      throw new Error('조언을 받아오는데 실패했습니다. 다시 시도해주세요.')
    }
  }

  static async getGeneralCookingAdvice(question: string): Promise<string> {
    const prompt = `
사용자 질문: ${question}

1인 가구 요리에 대한 일반적인 질문입니다. 
실용적이고 친근한 톤으로 답변해주세요.
요리 초보자도 이해할 수 있도록 설명해주세요.
`

    try {
      const response = await this.callOpenAI(prompt)
      return response
    } catch (error) {
      console.error('Error getting cooking advice:', error)
      throw new Error('조언을 받아오는데 실패했습니다. 다시 시도해주세요.')
    }
  }

  static async suggestRecipeSubstitutions(
    originalIngredient: string,
    reason: string
  ): Promise<string> {
    const prompt = `
재료 대체 요청:
- 원재료: ${originalIngredient}
- 대체 이유: ${reason}

위 재료를 대체할 수 있는 실용적인 대안들을 제시해주세요.
각 대체재의 장단점과 사용 시 주의사항도 함께 알려주세요.
`

    try {
      const response = await this.callOpenAI(prompt)
      return response
    } catch (error) {
      console.error('Error suggesting substitutions:', error)
      throw new Error('대체 재료 추천에 실패했습니다. 다시 시도해주세요.')
    }
  }
}
