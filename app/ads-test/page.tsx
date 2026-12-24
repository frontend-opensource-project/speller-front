import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AD_FREE, ROUTES, seoMetadata } from '@/shared/config'
import { AdsTestPage } from '@/pages/ads-test'

export const metadata: Metadata = {
  title: '광고 테스트',
  ...seoMetadata(ROUTES.adsTest),
}

const Page = () => {
  if (AD_FREE) notFound()
  return <AdsTestPage />
}

export default Page
