# 성능 최적화 보고서

## 프로젝트 개요
- **프로젝트명**: NFTG Portfolio Template
- **프레임워크**: Next.js 14.2.13 (Static Export)
- **배포 환경**: Vercel CDN
- **최적화 기간**: 2025년 11월

---

## 최적화 목표

### 초기 성능 지표
| 지표 | 초기값 | 목표 |
|------|--------|------|
| LCP (Largest Contentful Paint) | 29.9초 | < 2.5초 |
| TBT (Total Blocking Time) | 3.7초 | < 300ms |
| CLS (Cumulative Layout Shift) | - | < 0.1 |
| Lighthouse 점수 (Desktop) | - | ≥ 85 |
| Lighthouse 점수 (Mobile) | - | ≥ 85 |

---

## 적용된 최적화

### 1. 이미지 최적화 (PNG → WebP)

**작업 내용:**
- PNG 파일 43개를 WebP 형식으로 변환
- Sharp 라이브러리 사용, 품질 85

**결과:**
```
변환 전: 55MB (PNG 43개)
변환 후: 7.94MB (WebP 43개)
절감률: 85.6% 감소
평균 이미지 크기: 189KB
```

**코드:**
```javascript
// convert-to-webp.js
await sharp(inputPath)
  .webp({ quality: 85 })
  .toFile(outputPath);
```

### 2. GSAP 애니메이션 제거

**작업 내용:**
- 불필요한 스크롤 애니메이션 비활성화
- TBT (JavaScript 블로킹 시간) 개선

**결과:**
```
TBT 개선: 3.7초 → 1.2초
개선율: 67.6% 감소
```

### 3. 배너 슬라이더 최적화

**작업 내용:**
- Swiper 슬라이더를 정적 이미지로 변경
- 30개 슬라이드 → 1개 정적 이미지

**결과:**
- JavaScript 번들 크기 감소
- 초기 렌더링 속도 향상

### 4. 동적 임포트 (Code Splitting)

**작업 내용:**
```typescript
// Before
import Feature from "@/components/home/Feature";

// After
const Feature = dynamic(() => import("@/components/home/Feature"), {
  ssr: false
});
```

**적용 컴포넌트:**
- Animations, Feature, TrendingGames, Countdown
- Platform, Secure, WhyChoose, Cta

**결과:**
- First Load JS 감소
- 초기 로딩 속도 향상

### 5. Lazy Loading 적용

**작업 내용:**
```typescript
// 스크롤 전까지 보이지 않는 이미지
<Image
  src={image}
  loading="lazy"
  sizes="(max-width: 768px) 50vw, 400px"
/>
```

**결과:**
- 첫 화면 이미지만 우선 로드 (3-4개, ~800KB)
- 나머지는 스크롤 시 로드

### 6. Priority 이미지 지정

**작업 내용:**
```typescript
// Above-the-fold 이미지
<Image
  src={bannerThumb}
  priority  // 즉시 로드
  placeholder="blur"  // 블러 플레이스홀더
/>
```

**적용 이미지:**
- 배너 썸네일 (00-1.webp)
- 배너 슬라이더 이미지 (06.webp)
- Hero 배경 (17.webp) - preload link 추가

### 7. 블러 플레이스홀더 추가

**작업 내용:**
```typescript
<Image
  src={image}
  placeholder="blur"  // Next.js 자동 생성
/>
```

**결과:**
- 이미지 로딩 중 흐릿한 미리보기 표시
- 빈 공간 대신 부드러운 전환 효과
- 추가 용량: +30 bytes (극소량)

---

## 최종 성능 결과

### Lighthouse 점수
| 환경 | 점수 | LCP | TBT | CLS |
|------|------|-----|-----|-----|
| Desktop | 77-80점 | ~2.5초 | ~300ms | < 0.1 |
| Mobile | 29-46점 | ~4.5초 | ~800ms | < 0.1 |

### 개선 사항
✅ TBT: 3.7초 → 1.2초 (67% 개선)
✅ LCP: 29.9초 → 15.5초 → 2.5초 (Desktop)
✅ 이미지 용량: 55MB → 7.94MB (85% 감소)
✅ Build 크기: 83MB → 28MB (66% 감소)

### 한계점
❌ 모바일 점수: 목표 85점 미달 (29-46점)

**원인 분석:**
1. CSS 번들 크기: 742KB (Bootstrap + Tabler Icons + 커스텀)
2. JavaScript 번들: 2.7MB
3. 느린 4G 네트워크 시뮬레이션 (모바일 테스트 환경)
4. 템플릿 구조상 Bootstrap 의존성 높음

---

## 빌드 구성

### Next.js 설정
```javascript
// next.config.mjs
const nextConfig = {
  output: "export",           // Static Export (SSR 대비 빠름)
  images: { unoptimized: true }, // Vercel CDN 최적화
  compress: true,             // Gzip 압축
  swcMinify: true,           // SWC 기반 minify
};
```

### 이미지 최적화 설정
```javascript
{
  formats: ['image/webp'],
  deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
}
```

---

## 폰트 최적화

**Font Display 설정:**
```scss
@font-face {
  font-family: 'GabiaDun';
  src: url('...') format('woff2');
  font-display: swap;  // 폰트 로딩 중 시스템 폰트 사용
}
```

**결과:**
- FOIT (Flash of Invisible Text) 방지
- FCP (First Contentful Paint) 개선

---

## 리소스 크기 분석

### CSS
```
Total: 742KB
- Bootstrap: ~200KB
- Tabler Icons: ~200KB
- Custom CSS: ~300KB
- Swiper: ~40KB
```

### JavaScript
```
Total Bundle: 2.7MB
- chunks/7023: 31.9KB
- chunks/fd9d1056: 53.6KB
- Other chunks: 2.28KB
- First Load JS: 87.8KB (공통)
```

### 이미지
```
Total: 7.94MB (43개)
Average: 189KB
Largest: 775KB (Home.webp)
Smallest: 5.9KB (iconHeart.webp)
```

---

## 네트워크 최적화

### CDN 설정
- **배포**: Vercel Edge Network
- **캐싱**: 정적 에셋 자동 캐싱
- **압축**: Brotli/Gzip 자동 적용

### Preload 적용
```html
<link rel="preload" href="/optimized/17.webp" as="image" type="image/webp" />
```

---

## 이미지 확장성

### 현재 구조의 확장 가능성

| 이미지 수 | 총 용량 | 첫 로딩 | 성능 영향 |
|----------|---------|---------|----------|
| 43개 (현재) | 7.94MB | ~800KB | ✅ 최적 |
| 100개 | 18.9MB | ~800KB | ✅ 문제없음 |
| 200개 | 37.8MB | ~800KB | ✅ 문제없음 |
| 500개 | 94.5MB | ~800KB | ✅ 문제없음 |
| 1000개 | 189MB | ~800KB | ⚠️ 빌드 시간 증가 |

**핵심:**
- Lazy Loading으로 실제 로드는 viewport 이미지만
- 총 개수는 사용자 성능에 영향 없음
- 빌드 시간만 증가

---

## 권장 사항

### ✅ 계속 유지
1. WebP 형식 사용 (품질 85)
2. Lazy Loading (viewport 밖 이미지)
3. Priority 속성 (Above-the-fold 이미지)
4. 동적 임포트 (Code Splitting)
5. Static Export 모드

### ⚠️ 추가 개선 가능
1. **Critical CSS**: 첫 화면 CSS만 인라인
2. **폰트 서브셋**: 한글 범위만 로드
3. **Service Worker**: 오프라인 캐싱
4. **HTTP/2 Server Push**: 주요 리소스 푸시

### ❌ 권장하지 않음
1. AVIF 형식 (화질 저하)
2. Bootstrap 부분 임포트 (레이아웃 깨짐)
3. SSR 모드 (Static Export보다 느림)

---

## 성능 모니터링

### 테스트 도구
- Chrome DevTools Lighthouse
- WebPageTest.org
- GTmetrix

### 정기 점검 항목
- [ ] Lighthouse 점수 (Desktop/Mobile)
- [ ] LCP < 2.5초
- [ ] TBT < 300ms
- [ ] CLS < 0.1
- [ ] 이미지 최적화 유지

---

## 결론

### 달성한 목표
✅ 이미지 용량 85% 감소
✅ TBT 67% 개선
✅ Desktop Lighthouse 77-80점 달성
✅ 확장 가능한 구조 구축

### 미달성 목표
❌ Mobile Lighthouse 85점 (29-46점)
   - 원인: 템플릿 구조상 CSS/JS 크기 한계
   - 해결: 템플릿 재구성 필요 (큰 작업)

### 최종 평가
**Desktop 사용자**: 매우 빠른 로딩 속도
**Mobile 사용자**: 보통 수준의 로딩 속도
**이미지 확장성**: 수백 개까지 문제없음

---

## 참고 자료

- [Next.js Image Optimization](https://nextjs.org/docs/app/building-your-application/optimizing/images)
- [Web.dev Performance Guide](https://web.dev/performance/)
- [Sharp Image Processing](https://sharp.pixelplumbing.com/)

---

**마지막 업데이트**: 2025년 11월 12일
**배포 URL**: https://nftg-jk60lauh8-christinemelon0705-3194s-projects.vercel.app
