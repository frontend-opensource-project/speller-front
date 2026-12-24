/**
 * @description
 * basePath 가 붙는 스테이징 전용 next/image 로더. (next.config.ts 에서 basePath 가 있을 때만 쓴다)
 * next/image 는 `/logo.svg` 처럼 문자열로 넘긴 public 경로에 basePath 를 붙이지 않아,
 * 그대로 두면 스테이징 화면이 같은 도메인의 운영 이미지를 불러온다.
 * import 한 이미지는 assetPrefix 가 이미 붙어 있으므로 그대로 둔다.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

export default function imageLoader({ src }: { src: string }) {
  if (!src.startsWith('/') || src.startsWith('//')) return src
  if (src.startsWith(`${basePath}/`)) return src

  return `${basePath}${src}`
}
