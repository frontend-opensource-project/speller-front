import type { Metadata } from 'next'
import { connection } from 'next/server'
import { AD_FREE, ROUTES, SITE_NAME, seoMetadata } from '@/shared/config'
import { SpellerAppJsonLd } from '@/shared/ui/json-ld'
import { SpellerPage } from '@/pages/speller'
import { getRecentNotices } from '@/entities/notice'

// 이 페이지의 Metadata 객체
export const metadata: Metadata = {
  // 메인 페이지는 접미사 없이 사이트명만 노출한다.
  title: {
    absolute: SITE_NAME,
  },
  keywords: [
    '맞춤법',
    '문법',
    '문서교정',
    '교열',
    '한국어',
    '부산대학교',
    '나라인포테크',
    '무료',
    '글쓰기',
    '띄어쓰기',
    '오타교정',
    '순화용어',
    '한국어 문법',
    '한국어 글쓰기',
    '자기소개서',
    '한국어 교육',
    '한글',
    '한국어 학습',
    'Korean as Second Language',
    'Korean speller',
    'spell checker',
    'spell error correction',
    'grammar checker',
    'grammar error correction',
  ],

  ...seoMetadata(ROUTES.speller),
}

const Page = async () => {
  // 최근 공지가 빌드할 때의 내용으로 굳지 않도록 요청마다 그린다
  // (광고 없는 버전은 IP 를 확인하지 않아 이 줄이 없으면 정적 페이지가 된다)
  await connection()
  const recentNotices = await getRecentNotices()

  return (
    <>
      {/* '무료'로 소개하는 검색용 정보라 광고 없는 버전에는 넣지 않는다 */}
      {!AD_FREE && <SpellerAppJsonLd />}
      <SpellerPage recentNotices={recentNotices} />
    </>
  )
}

export default Page
