import { z } from 'zod'

export const bugReportPayloadSchema = z.object({
  strTitle: z.string().trim().min(1), // 사용자 의견
  inputStr: z.string(), // 오류 문자열을 포함한 주변 문맥 문자열 (오류 문자열 좌/우)
  errorWord: z.string(), // 오류 문자열
  replaceWord: z.string(), // 교정 대치어들 문자열 (<br>로 구분)
  comment: z.string().trim().min(1), // 사용자 의견
})

export type BugReportPayload = z.infer<typeof bugReportPayloadSchema>
