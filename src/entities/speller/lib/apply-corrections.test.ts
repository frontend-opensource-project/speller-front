import { describe, expect, it } from 'vitest'
import type { CorrectInfo } from '../model/speller-schema'
import { applyCorrections } from './apply-corrections'

const TEXT = '됬다 그리고 않돼 그리고 몇일'

// [오류어, 대치어] 목록을 원문에서 찾아 교정 정보로 만든다
const corrections = (text: string, items: [string, string | undefined][]) =>
  Object.fromEntries(
    items.map(([orgStr, crtStr], errorIdx): [number, CorrectInfo] => {
      const start = text.indexOf(orgStr)
      return [
        errorIdx,
        {
          errorIdx,
          correctMethod: 1,
          start,
          end: start + orgStr.length,
          orgStr,
          candWord: '',
          help: '',
          crtStr,
        },
      ]
    }),
  )

describe('applyCorrections', () => {
  it('고른 대치어가 없으면 원문 그대로다', () => {
    expect(applyCorrections(TEXT, {})).toBe(TEXT)
    expect(
      applyCorrections(TEXT, corrections(TEXT, [['됬다', undefined]])),
    ).toBe(TEXT)
  })

  it('앞에서 길이가 늘거나 줄어도 뒤의 오류를 제자리에서 바꾼다', () => {
    const info = corrections(TEXT, [
      ['됬다', '되었습니다'], // 길어짐
      ['않돼', '안'], // 짧아짐
      ['몇일', '며칠'], // 그대로
    ])
    expect(applyCorrections(TEXT, info)).toBe(
      '되었습니다 그리고 안 그리고 며칠',
    )
  })

  it('고르지 않은 오류는 건너뛰고 나머지만 바꾼다', () => {
    const info = corrections(TEXT, [
      ['됬다', '되었습니다'],
      ['않돼', undefined],
      ['몇일', '며칠'],
    ])
    expect(applyCorrections(TEXT, info)).toBe(
      '되었습니다 그리고 않돼 그리고 며칠',
    )
  })

  it('붙어 있는 오류도 서로 겹치지 않게 바꾼다', () => {
    const text = '됬다않돼'
    const info = corrections(text, [
      ['됬다', '됐다. '],
      ['않돼', '안 돼'],
    ])
    expect(applyCorrections(text, info)).toBe('됐다. 안 돼')
  })

  it('이모지와 줄바꿈 뒤의 오류도 제자리에서 바꾼다', () => {
    const text = '😀👍🏽\n됬다\n끝'
    expect(applyCorrections(text, corrections(text, [['됬다', '됐다']]))).toBe(
      '😀👍🏽\n됐다\n끝',
    )
  })
})
