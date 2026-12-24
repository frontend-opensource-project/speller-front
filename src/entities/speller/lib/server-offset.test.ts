import { describe, expect, it } from 'vitest'
import type { ErrorInfo } from '../model/speller-schema'
import { toUtf16ErrInfo } from './server-offset'

const ZWSP = '\u200b'
const BOM = '\ufeff'
const FAMILY = '👨\u200d👩\u200d👧' // 이모지 3개를 ZWJ(서식 문자)로 이은 한 글자

const error = (start: number, end: number, orgStr = '됬다'): ErrorInfo => ({
  errorIdx: 0,
  correctMethod: 1,
  start,
  end,
  orgStr,
  candWord: '됐다',
  help: '',
})

describe('toUtf16ErrInfo', () => {
  // 서버 위치는 UTF-16 단위로 세되 서식 문자는 빼고 센다
  it.each([
    ['일반 글자', '이것은 됬다', 4],
    ['이모지', '😀 됬다', 3],
    ['피부색 이모지', '👍🏽 됬다', 5],
    ['국기', '🇰🇷 됬다', 5],
    ['ZWSP', `가${ZWSP}나 됬다`, 3],
    ['BOM', `${BOM}됬다`, 0],
    ['ZWJ로 이은 이모지', `${FAMILY} 됬다`, 7],
  ])('%s 뒤의 오류를 원문 위치로 바꾼다', (_, text, serverStart) => {
    const { errInfo, invalid } = toUtf16ErrInfo(text, [
      error(serverStart, serverStart + 2),
    ])

    expect(invalid).toEqual([])
    expect(errInfo).toHaveLength(1)
    expect(errInfo[0].start).toBe(text.indexOf('됬다'))
    expect(text.slice(errInfo[0].start, errInfo[0].end)).toBe('됬다')
  })

  it('오류 가운데의 서식 문자는 범위에 넣고, 뒤따르는 서식 문자는 뺀다', () => {
    const text = `됬${ZWSP}다${ZWSP} 끝`
    const { errInfo } = toUtf16ErrInfo(text, [error(0, 2)])

    expect(errInfo).toMatchObject([{ start: 0, end: 3 }])
  })

  it('서버가 이모지를 공백으로 바꿔 보낸 오류도 받아들인다', () => {
    const { errInfo, invalid } = toUtf16ErrInfo('😀됬다', [
      error(0, 4, '  됬다'),
    ])

    expect(errInfo).toMatchObject([{ start: 0, end: 4 }])
    expect(invalid).toEqual([])
  })

  it('원문과 맞지 않는 오류만 따로 빼고, 나머지는 순서대로 돌려준다', () => {
    const text = '됬다 그리고 않돼'
    const first = error(0, 2)
    const wrongWord = error(3, 6, '됬다요')
    const outOfRange = error(20, 22)
    const reversed = error(5, 3, '') // 시작이 끝보다 뒤
    const last = error(7, 9, '않돼')

    const { errInfo, invalid } = toUtf16ErrInfo(text, [
      first,
      wrongWord,
      outOfRange,
      reversed,
      last,
    ])

    expect(errInfo).toEqual([first, last])
    expect(invalid).toEqual([wrongWord, outOfRange, reversed])
  })
})
