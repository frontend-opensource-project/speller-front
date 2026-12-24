const STORAGE_KEY = 'feedbackSubmittedContent'

/**
 * 전송한 문의 내용을 완료 화면으로 넘긴다.
 *
 * @description
 * 주소에 붙이면 한글 약 1,800자부터 서버가 주소 길이를 거절해 완료 화면이 나오지 않고,
 * 방문 기록과 서버 로그에도 문의 내용이 남는다.
 */
const saveSubmittedContent = (content: string) => {
  try {
    sessionStorage.setItem(STORAGE_KEY, content)
  } catch {
    // 저장하지 못하면 완료 화면에 문의 내용만 비어 보인다
  }
}

const readSubmittedContent = () => {
  try {
    return sessionStorage.getItem(STORAGE_KEY) ?? ''
  } catch {
    return ''
  }
}

export { saveSubmittedContent, readSubmittedContent }
