'use server'

import {
  SpellerApi,
  userReplacePayloadSchema,
  type UserReplacePayload,
} from '@/entities/speller'
import axios from 'axios'

export const logUserReplaceAction = async (payload: UserReplacePayload) => {
  try {
    const validatedPayload = userReplacePayloadSchema.parse(payload)
    await SpellerApi.logUserReplace(validatedPayload)
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.message)
    } else {
      throw new Error(String(error))
    }
  }
}
