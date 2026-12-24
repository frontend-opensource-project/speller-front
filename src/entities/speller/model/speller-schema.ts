import { z } from 'zod'

export enum CorrectMethod {
  어법 = 1,
  문맥 = 2,
  분석실패 = 3,
  흔한실수 = 4,
}

export const CorrectMethodEnum = z.nativeEnum(CorrectMethod)

export const errorInfoSchema = z.object({
  errorIdx: z.number(), // 에러 번호(0~n)
  correctMethod: z.number(), // 교정 방법 번호(1~n)
  start: z.number(), // str 안에서의 오류 문자열 시작 위치(0~n)
  end: z.number(), // str 안에서의 오류 문자열 끝 위치(0~n)
  orgStr: z.string(), // 오류 문자열
  candWord: z.string(), // 교정 대치어 문자열('|'로 구분)
  help: z.string(), // 도움말 내용
})

export const correctInfoSchema = errorInfoSchema.extend({
  crtStr: z.string().optional(),
})

export const checkPayloadSchema = z.object({
  text: z.string(), // 검사할 텍스트 내용
  isStrictCheck: z.boolean().optional(), // 강한 검사 여부
  pageIdx: z.number().optional(), // 현재 페이지 번호
  pageSize: z.number().int().min(500).max(2000).optional(), // 페이지 분할 기준 글자 수
})

export const checkResponseSchema = z.object({
  str: z.string(), // 현재 페이지에서 검사한 텍스트 전체
  errInfo: z.array(errorInfoSchema),
  totalPageCnt: z.number(), // 전체 페이지 수(1~n)
  remaningText: z.string(), // 다음 페이지에서 검사해야 할 나머지 텍스트
})

// 서버 오류 응답 본문 (HTTP 4xx/5xx)
export const serverErrorBodySchema = z.object({
  errorMessage: z.string().nullish(), // Spring Exception.getMessage() 값 (메시지 없는 예외는 null)
  errorCode: z.number(), // HTTP 상태 또는 AWS 연결 응답 코드 (20초 제한 초과 시 504)
})

export const clickReplacePayloadSchema = z.object({
  errorWord: z.string(), // 오류 문자열
  replaceWord: z.string(), // 사용자가 선택한 대치어
  sentence: z.string(), // 오류 문자열을 포함한 주변 문맥 문자열 (오류 문자열 좌/우 4개 단어 포함)
  wordList: z.string(), // 교정 대치어들 문자열 ('|'로 구분됨)
})

export const userReplacePayloadSchema = z.object({
  errorWord: z.string(), // 오류 문자열
  replaceWord: z.string(), // 사용자가 입력한 대치어
  sentence: z.string(), // 오류 문자열을 포함한 주변 문맥 문자열 (오류 문자열 좌/우)
})

// 한 번에 받을 미수정 로그의 최대 개수
const NOT_CHANGE_LIMIT = 10000

// 잘못된 항목마다 오류가 쌓여 큰 배열을 검증하면 메모리를 많이 쓴다 (GHSA-mrhx-c7xc-m3w5).
// 개수를 먼저 확인하고, 넘으면 항목은 검증하지 않는다
export const notChangePayloadSchema = z
  .array(z.unknown())
  .max(NOT_CHANGE_LIMIT)
  .pipe(
    z.array(
      z.object({
        errorWord: z.string(), // 오류 문자열
        replaceWord: z.string(), // 1순위 대치어
        sentence: z.string(), // 오류 문자열을 포함한 주변 문맥 문자열 (오류 문자열 좌/우)
      }),
    ),
  )

export type ErrorInfo = z.infer<typeof errorInfoSchema>
export type CorrectInfo = z.infer<typeof correctInfoSchema>
export type CheckPayload = z.infer<typeof checkPayloadSchema>
export type CheckResponse = z.infer<typeof checkResponseSchema>
export type ClickReplacePayload = z.infer<typeof clickReplacePayloadSchema>
export type UserReplacePayload = z.infer<typeof userReplacePayloadSchema>
export type NotChangePayload = z.infer<typeof notChangePayloadSchema>
export type ServerErrorBody = z.infer<typeof serverErrorBodySchema>
