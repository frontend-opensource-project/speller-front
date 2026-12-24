import { describe, expect, it } from 'vitest'
import { normalizeLineBreaks } from './normalize-line-breaks'

describe('normalizeLineBreaks', () => {
  it.each([
    ['윈도우 줄바꿈', '가\r\n나', '가\n나'],
    ['옛 맥 줄바꿈', '가\r나', '가\n나'],
    ['빈 줄', '가\r\n\r\n나', '가\n\n나'],
    ['섞인 줄바꿈', '가\r\n나\r다\n라', '가\n나\n다\n라'],
  ])('%s을 \\n 하나로 바꾼다', (_, input, expected) => {
    expect(normalizeLineBreaks(input)).toBe(expected)
  })

  it('이미 정규화한 글은 그대로 둔다', () => {
    const text = '가\n\n나 다\t라\n'
    expect(normalizeLineBreaks(text)).toBe(text)
  })
})
