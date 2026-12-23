/**
 * 헤더의 '앱 설치'·'확장 설치' 버튼이 함께 쓰는 스타일.
 * 1280px 보다 좁으면 메뉴가 두 줄로 꺾이므로 문구 없이 아이콘만 보여 준다.
 */
export const INSTALL_BUTTON_CLASS =
  'size-8 bg-primary/10 p-0 text-primary ring-1 ring-inset ring-primary/25 hover:bg-primary/15 hover:text-primary dark:bg-primary/20 dark:text-blue-100 dark:ring-blue-300/40 dark:hover:bg-primary/30 dark:hover:text-blue-100 tab:size-9 min-[1280px]:h-9 min-[1280px]:w-auto min-[1280px]:gap-1.5 min-[1280px]:rounded-full min-[1280px]:px-3.5 min-[1280px]:font-semibold'

/** 버튼 문구. 버튼과 같은 너비부터 보여 준다. */
export const INSTALL_BUTTON_LABEL_CLASS = 'hidden min-[1280px]:inline'
