import { describe, expect, it } from 'vitest'
import {
  findLongParagraphs,
  LONG_PARAGRAPH_LIMIT,
} from './find-long-paragraphs'

const paragraph = (length: number) => '가'.repeat(length)

describe('findLongParagraphs', () => {
  it('기준과 같은 길이는 괜찮고, 1자라도 넘으면 찾아낸다', () => {
    expect(findLongParagraphs(paragraph(LONG_PARAGRAPH_LIMIT))).toEqual([])
    expect(findLongParagraphs(paragraph(LONG_PARAGRAPH_LIMIT + 1))).toEqual([
      { start: 0, end: LONG_PARAGRAPH_LIMIT + 1 },
    ])
  })

  it('짧은 문단이 이어진 긴 글은 찾지 않는다', () => {
    const text = Array.from({ length: 5 }, () => paragraph(9000)).join('\n')
    expect(findLongParagraphs(text)).toEqual([])
  })

  it('긴 문단이 여러 개면 원문 순서대로 줄바꿈을 뺀 위치를 돌려준다', () => {
    const long = LONG_PARAGRAPH_LIMIT + 5
    const text = `머리말\n${paragraph(long)}\n\n${paragraph(long)}\n`

    expect(findLongParagraphs(text)).toEqual([
      { start: 4, end: 4 + long },
      { start: 4 + long + 2, end: 4 + long + 2 + long },
    ])
  })

  it.each(['', '\n', '\n\n'])('내용이 없는 글(%j)도 처리한다', text => {
    expect(findLongParagraphs(text)).toEqual([])
  })
})
