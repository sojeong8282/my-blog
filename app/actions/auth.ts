'use server'

import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

export type FormState = {
  type: 'error' | 'success' | null;
  message: string;
} | null;

export async function authenticate(prevState: FormState, formData: FormData): Promise<FormState> {
  const supabase = await createClient()

  const mode = formData.get('mode') as string
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  if (!email || !password) {
    return { type: 'error', message: '이메일과 비밀번호를 모두 입력해주세요.' }
  }

  if (mode === 'signup') {
    if (password.length < 6) {
      return { type: 'error', message: '비밀번호는 최소 6자 이상이어야 합니다.' }
    }

    const { error } = await supabase.auth.signUp({
      email,
      password,
    })

    if (error) {
      return { type: 'error', message: error.message || '회원가입에 실패했습니다.' }
    }

    return { type: 'success', message: '회원가입이 완료되었습니다!' }
  } else {
    // login mode
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      return { type: 'error', message: '로그인에 실패했습니다. 이메일과 비밀번호를 확인해주세요.' }
    }

    return { type: 'success', message: '로그인 성공!' }
  }
}
