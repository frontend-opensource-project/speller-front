import { notFound } from 'next/navigation'
import { AD_FREE } from '@/shared/config'

/** 광고 없는 버전에서는 묻고 답하기를 제공하지 않는다 */
const Layout = ({ children }: { children: React.ReactNode }) => {
  if (AD_FREE) notFound()
  return children
}

export default Layout
