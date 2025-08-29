# 1인 가구 주간 레시피 플래너

AI가 추천하는 1인 가구 맞춤형 주간 식단 계획 서비스입니다. 매주 월요일 기준으로 아침·저녁 식단을 1주일 단위로 쉽게 계획하고, 필요한 재료를 자동으로 준비하며, AI 챗봇과 즉시 상담할 수 있는 웹 기반 서비스입니다.

## 🚀 주요 기능

### 1. 주간 레시피 캘린더
- 월~일 아침·저녁 레시피 캘린더
- 요일·식사별 카드 UI, 모바일 우선 레이아웃
- 레시피 요약(조리시간, 난이도, 영양정보)

### 2. AI 챗봇 레시피/재료 상담
- GPT-4 기반, 대체 재료·조리 팁 제공
- 레시피 카드를 드래그해 챗봇으로 전송 가능
- 실시간 요리 상담

### 3. 자동 장바구니·재료 리스트 생성
- 주간 플랜 확정 시 PDF/모바일 메모 형태로 저장 • 공유
- 제휴 쇼핑몰 링크 포함

### 4. 알레르기·식단 제한 필터
- 비건, 글루텐프리, 저탄고지 토글 옵션
- 개인 맞춤형 레시피 추천

## 🛠 기술 스택

- **Frontend**: Next.js 15, TypeScript, TailwindCSS
- **UI Components**: shadcn/ui, Lucide React
- **State Management**: @tanstack/react-query
- **Database**: Supabase
- **AI**: OpenAI GPT-4
- **Utilities**: date-fns, es-toolkit

## 📦 설치 및 실행

### 1. 저장소 클론
```bash
git clone https://github.com/your-username/weekly-recipe-planner.git
cd weekly-recipe-planner
```

### 2. 의존성 설치
```bash
npm install
```

### 3. 환경 변수 설정
`.env.local` 파일을 생성하고 다음 변수들을 설정하세요:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key_here
```

### 4. 개발 서버 실행
```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 🗄 데이터베이스 설정

Supabase에서 다음 테이블들을 생성해야 합니다:

### recipes 테이블
```sql
CREATE TABLE recipes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  ingredients JSONB,
  instructions TEXT[],
  cooking_time INTEGER,
  difficulty TEXT CHECK (difficulty IN ('easy', 'medium', 'hard')),
  servings INTEGER,
  nutrition JSONB,
  image_url TEXT,
  tags TEXT[],
  meal_type TEXT CHECK (meal_type IN ('breakfast', 'dinner')),
  allergens TEXT[],
  dietary_restrictions TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### weekly_plans 테이블
```sql
CREATE TABLE weekly_plans (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  week_start_date DATE NOT NULL,
  meals JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### user_preferences 테이블
```sql
CREATE TABLE user_preferences (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) UNIQUE,
  allergies TEXT[],
  dietary_restrictions TEXT[],
  cooking_skill TEXT CHECK (cooking_skill IN ('beginner', 'intermediate', 'advanced')),
  preferred_cooking_time INTEGER,
  household_size INTEGER,
  budget TEXT CHECK (budget IN ('low', 'medium', 'high')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## 🎯 사용자 여정

1. **월요일 아침 알림 수신** → 사이트 접속
2. **알레르기 필터 토글** → GPT-4 생성 주간 식단 수락 or 수정
3. **장바구니 생성** → 제휴몰 결제 or 오프라인 장보기
4. **주중 필요 시 AI 챗봇으로 재료 대체·조리 질문**
5. **주말 재접속** → 다음 주 식단 준비

## 📊 핵심 지표 (KPI)

- 주간 식단 완성률: 첫 방문 후 24시간 내 주간 플랜을 저장한 비율 ≥ 60%
- 자동 재료 리스트 다운로드/공유 수 ≥ 50% (식단 완성 사용자 대비)
- 주간 재방문율 ≥ 40%
- AI 챗봇 세션당 평균 만족도 ≥ 4.0/5

## 🚧 개발 로드맵

### Phase 1 (MVP) - 완료
- [x] 기본 UI 컴포넌트
- [x] 주간 캘린더
- [x] AI 챗봇 연동
- [x] 레시피 카드

### Phase 2 (향후 개발)
- [ ] 즐겨찾기 & 반복 예약
- [ ] 요리 완료 체크 · 타이머
- [ ] 커뮤니티 레시피 업로드 & 평점
- [ ] 모바일 앱

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 `LICENSE` 파일을 참조하세요.

## 📞 문의

프로젝트에 대한 문의사항이 있으시면 이슈를 생성해주세요.

---

**1인 가구 주간 레시피 플래너** - "한 주 식단을 5분 내로 완성"