import { describe, expect, it } from 'vitest'
import { LONG_PAGE_SIZE, NORMAL_PAGE_SIZE, splitPages } from './split-pages'

const line = (length: number, char = '가') => char.repeat(length)

describe('splitPages', () => {
  it('빈 글도 한 구간이다', () => {
    expect(splitPages('', 1000)).toEqual([{ start: 0, end: 0 }])
  })

  it('줄 끝까지의 길이가 기준과 같으면 자르지 않고, 1자라도 넘으면 자른다', () => {
    expect(splitPages(`${line(1000)}\n끝`, 1000)).toEqual([
      { start: 0, end: 1002 },
    ])
    expect(splitPages(`${line(1001)}\n끝`, 1000)).toEqual([
      { start: 0, end: 1001 },
      { start: 1001, end: 1003 },
    ])
  })

  it('기준을 넘긴 줄의 끝에서 자르고, 자른 자리의 줄바꿈은 다음 구간이 가져간다', () => {
    const text = Array.from({ length: 7 }, () => line(400)).join('\n')
    const pages = splitPages(text, 1000)

    expect(pages).toEqual([
      { start: 0, end: 1202 },
      { start: 1202, end: 2405 },
      { start: 2405, end: text.length },
    ])
    expect(text[pages[1].start]).toBe('\n')
    expect(text[pages[2].start]).toBe('\n')
  })

  it('줄 중간에서는 자르지 않는다', () => {
    // 줄바꿈이 없는 글
    expect(splitPages(line(5000), 1000)).toEqual([{ start: 0, end: 5000 }])
    // 마지막 줄은 아무리 길어도 앞 구간에 붙는다
    expect(splitPages(`${line(600)}\n${line(3000)}`, 1000)).toEqual([
      { start: 0, end: 3601 },
    ])
  })

  it('이모지는 UTF-16 길이(2)로 센다', () => {
    expect(splitPages(`${line(500, '😀')}\n끝`, 1000)).toHaveLength(1)
    expect(splitPages(`${line(501, '😀')}\n끝`, 1000)).toHaveLength(2)
  })

  it.each([NORMAL_PAGE_SIZE, LONG_PAGE_SIZE])(
    '구간을 이어 붙이면 원문과 같다 (기준 %i자)',
    pageSize => {
      const text = Array.from({ length: 60 }, (_, i) =>
        line((i * 37) % 450, i % 7 === 0 ? '😀' : '가'),
      ).join('\n')
      const pages = splitPages(text, pageSize)

      expect(pages.length).toBeGreaterThan(1)
      expect(pages.map(p => text.slice(p.start, p.end)).join('')).toBe(text)
    },
  )
})
