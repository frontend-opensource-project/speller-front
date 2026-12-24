import { describe, expect, it } from 'vitest'
import {
  EMPTY_VIEWPORT,
  getViewportPages,
  orderFromViewport,
} from './order-pages'

// 높이 100짜리 구간 10개를 위에서부터 쌓는다
const rects = Array.from({ length: 10 }, (_, pageIdx) => ({
  pageIdx,
  top: pageIdx * 100,
  bottom: (pageIdx + 1) * 100,
}))

describe('getViewportPages', () => {
  it('보이는 구간과 위아래 한 화면 안의 구간을 가까운 순으로 나눈다', () => {
    expect(getViewportPages(rects, 450, 650)).toEqual({
      visible: [4, 5, 6],
      below: [7, 8],
      above: [3, 2],
    })
  })

  it('화면 경계에 닿기만 한 구간은 보이는 것으로 치지 않는다', () => {
    expect(getViewportPages(rects, 400, 600)).toEqual({
      visible: [4, 5],
      below: [6, 7],
      above: [3, 2],
    })
  })

  it('문서의 처음과 끝에서는 있는 쪽만 돌려준다', () => {
    expect(getViewportPages(rects, 0, 200)).toEqual({
      visible: [0, 1],
      below: [2, 3],
      above: [],
    })
    expect(getViewportPages(rects, 800, 1000)).toEqual({
      visible: [8, 9],
      below: [],
      above: [7, 6],
    })
  })
})

describe('orderFromViewport', () => {
  it('보이는 구간, 아래, 위 순서로 모든 구간을 한 번씩 줄 세운다', () => {
    const viewport = { visible: [3, 4], below: [5], above: [2] }
    expect(orderFromViewport(viewport, 8)).toEqual([3, 4, 5, 6, 7, 2, 1, 0])
  })

  it('화면 정보가 없으면 문서 순서다', () => {
    expect(orderFromViewport(EMPTY_VIEWPORT, 4)).toEqual([0, 1, 2, 3])
  })

  it('모든 구간이 보이면 보이는 순서 그대로다', () => {
    const viewport = { visible: [0, 1, 2], below: [], above: [] }
    expect(orderFromViewport(viewport, 3)).toEqual([0, 1, 2])
  })
})
