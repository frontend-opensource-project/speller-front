import { describe, expect, it, vi } from 'vitest'
import type { CorrectInfo, LongCheckState } from '@/entities/speller'
import { groupErrors } from './group-errors'

// 진입점(index.ts)은 화면 컴포넌트와 API 클라이언트까지 불러오므로, 쓰는 함수만 원본에서 가져온다
vi.mock('@/entities/speller', async () => ({
  ...(await import('@/entities/speller/model/long-check-slice')),
  ...(await import('@/entities/speller/lib/parse-candidate-words')),
}))

type State = Pick<LongCheckState, 'pages' | 'ignored'>
type ErrorInput = Pick<CorrectInfo, 'orgStr' | 'candWord'> &
  Partial<CorrectInfo>

// 적은 순서대로 errorIdx와 위치를 매긴다
const page = (
  errors: ErrorInput[],
  status: LongCheckState['pages'][number]['status'] = 'done',
): LongCheckState['pages'][number] => ({
  start: 0,
  end: 1000,
  status,
  errInfo: errors.map((error, errorIdx) => ({
    errorIdx,
    correctMethod: 1,
    start: errorIdx * 10,
    end: errorIdx * 10 + 2,
    help: '',
    ...error,
  })),
})

const state = (
  pages: State['pages'],
  ignored: State['ignored'] = {},
): State => ({ pages, ignored })

const A = { orgStr: '됬다', candWord: '됐다|되었다' }
const B = { orgStr: '않돼', candWord: '안 돼' }

describe('groupErrors', () => {
  it('구간이 달라도 같은 오류는 한 묶음으로 모은다', () => {
    const groups = groupErrors(state([page([A, B]), page([A])]))

    expect(groups).toHaveLength(2)
    expect(groups[0]).toMatchObject({
      orgStr: '됬다',
      firstCandidate: '됐다',
      remaining: 2,
    })
    expect(groups[0].items.map(item => item.key)).toEqual(['0:0', '1:0'])
  })

  it('1순위 대치어나 오류 유형이 다르면 다른 묶음이다', () => {
    const groups = groupErrors(
      state([
        page([
          A,
          { ...A, candWord: '되었다|됐다' },
          { ...A, correctMethod: 2 },
          { ...A, candWord: '됐다|됬었다' }, // 2순위만 다르면 같은 묶음
        ]),
      ]),
    )

    expect(groups.map(group => group.items.length)).toEqual([2, 1, 1])
  })

  it('수정하거나 무시한 오류는 남은 개수에서 뺀다', () => {
    const groups = groupErrors(
      state([page([{ ...A, crtStr: '됐다' }, A, A])], { '0:1': true }),
    )

    expect(groups).toHaveLength(1)
    expect(groups[0].items).toHaveLength(3)
    expect(groups[0].remaining).toBe(1)
  })

  it('검사를 마친 구간만 묶는다', () => {
    const groups = groupErrors(
      state([page([A], 'loading'), page([A]), page([A], 'failed')]),
    )

    expect(groups).toHaveLength(1)
    expect(groups[0].items.map(item => item.key)).toEqual(['1:0'])
  })

  it('기본은 문서에 처음 나온 순서다 (errInfo가 섞여 있어도 위치 기준)', () => {
    const groups = groupErrors(
      state([
        page([
          { ...A, start: 50 },
          { ...B, start: 5 },
        ]),
      ]),
    )

    expect(groups.map(group => group.orgStr)).toEqual(['않돼', '됬다'])
  })

  it('많은 순으로 정렬하고, 횟수가 같으면 문서 순서를 지킨다', () => {
    const C = { orgStr: '몇일', candWord: '며칠' }
    const groups = groupErrors(state([page([A, B, C, C])]), 'count')

    expect(groups.map(group => group.orgStr)).toEqual(['몇일', '됬다', '않돼'])
  })

  it('대치어가 없는 오류도 묶는다', () => {
    const groups = groupErrors(state([page([{ orgStr: '뷁', candWord: '' }])]))

    expect(groups[0].firstCandidate).toBe('')
  })
})
