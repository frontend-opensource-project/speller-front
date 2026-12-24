'use client'

import {
  startTransition,
  useActionState,
  useEffect,
  useState,
  type FormEvent,
} from 'react'
import { useRouter } from 'next/navigation'

import { Button } from '@/shared/ui/button'
import { Label } from '@/shared/ui/label'
import { TextCounter } from '@/shared/ui/text-counter'
import { Textarea } from '@/shared/ui/textarea'
import { toast } from '@/shared/lib/use-toast'
import { feedbackReportAction } from '../api/feedback-report-action'
import { saveSubmittedContent } from '../lib/submitted-content-storage'
import { ContactInfo } from './contact-info'

// 네트워크가 끊기면 액션 호출 자체가 실패한다. 그대로 두면 화면 전체가 오류 화면으로
// 바뀌어 작성한 내용이 사라지므로, 서버가 돌려준 실패와 같은 값으로 바꾼다
const submitFeedback: typeof feedbackReportAction = async (
  prevState,
  formData,
) => {
  try {
    return await feedbackReportAction(prevState, formData)
  } catch (error) {
    return { data: null, error: String(error) }
  }
}

const FeedbackForm = () => {
  const router = useRouter()
  const [content, setContent] = useState('')
  const [state, formAction, isPending] = useActionState(submitFeedback, {
    data: null,
    error: null,
  })
  // 전송에 성공하면 완료 화면으로 넘어가는 동안에도 다시 보내지 못하게 한다
  const isButtonDisabled = content.length <= 0 || isPending || !!state.data

  useEffect(() => {
    if (state.data) {
      saveSubmittedContent(state.data)
      router.push('/feedback/submitted')
    }

    if (state.error) {
      toast({
        variant: 'destructive',
        description: '문의를 보내지 못했습니다.\n잠시 후 다시 시도해 주세요.',
      })
      console.error(state.error)
    }
  }, [state, router])

  // form의 action으로 넘기면 전송에 실패해도 React가 입력 내용을 지우므로 직접 호출한다
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    startTransition(() => formAction(formData))
  }

  return (
    <form className='flex grid-cols-1 flex-col' onSubmit={handleSubmit}>
      {/* 문의 내용 */}
      <div className='mt-2 flex flex-col gap-3 pc:mt-[1.125rem] pc:grid pc:grid-cols-[9.25rem_1fr] pc:gap-0'>
        <FormLabel htmlFor='description' label='문의 내용' />
        <div
          className='flex h-full max-h-[13.75rem] min-h-56 w-full flex-col rounded-lg bg-white px-5 py-4 dark:bg-dark-surface pc:max-h-[21.25rem] pc:min-h-[21.25rem]'
          id='description'
        >
          <Textarea
            name='feedback-text'
            onChange={text => setContent(text)}
            placeholder='내용을 입력해 주세요.'
            className='text-slate-600 dark:text-dark-text pc:text-xl pc:leading-[160%] pc:tracking-[-0.025rem]'
          />
          <TextCounter count={content.length} className='self-start' />
        </div>
      </div>
      {/* 폼 전송 버튼 */}
      <div className='mt-3 flex flex-col-reverse items-center justify-between gap-2 pb-[5.4375rem] text-end tab:mt-4 pc:flex-row'>
        <ContactInfo />
        <Button
          className='h-[3.375rem] w-full text-lg tab:w-32 pc:h-16 pc:w-[9.625rem] pc:text-[1.375rem]'
          type='submit'
          variant='action'
          disabled={isButtonDisabled}
        >
          {isPending ? '전송중...' : '전송하기'}
        </Button>
      </div>
    </form>
  )
}

const FormLabel = ({ label, htmlFor }: { label: string; htmlFor: string }) => {
  return (
    <Label
      htmlFor={htmlFor}
      className='text-lg font-semibold leading-[138%] tracking-[-0.0225rem] text-slate-600 after:ml-0.5 after:text-blue-500 after:content-["*"] dark:text-dark-text pc:text-2xl pc:tracking-[-0.03rem]'
    >
      {label}
    </Label>
  )
}

export { FeedbackForm }
