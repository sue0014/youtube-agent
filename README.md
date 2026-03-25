# Why I Feel This Way Lab — YouTube Content Agent

## 배포 방법 (10분 소요)

### Step 1. GitHub에 올리기
1. https://github.com 접속 → 로그인 (계정 없으면 무료 가입)
2. 우상단 "+" → "New repository"
3. Repository name: `youtube-agent`
4. "Create repository" 클릭
5. 이 폴더 안의 파일들을 전부 GitHub에 업로드

### Step 2. Vercel에 배포하기
1. https://vercel.com 접속 → "Sign up with GitHub"으로 로그인
2. "Add New Project" → 방금 만든 `youtube-agent` 선택
3. "Environment Variables" 섹션에서:
   - Name: `ANTHROPIC_API_KEY`
   - Value: 본인 Anthropic API 키 (https://console.anthropic.com 에서 발급)
4. "Deploy" 클릭

### Step 3. 완료
- 배포 완료되면 `yourproject.vercel.app` URL 생성
- 이 URL 북마크하면 언제든 접속 가능

## Anthropic API 키 발급
1. https://console.anthropic.com 접속
2. "API Keys" → "Create Key"
3. 키 복사 → Vercel 환경변수에 붙여넣기
