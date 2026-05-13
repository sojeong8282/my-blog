'use server'

import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

export async function publishPost(formData: FormData) {
  const supabase = await createClient()

  const title = formData.get('title') as string
  const excerpt = formData.get('excerpt') as string
  const imageUrl = formData.get('imageUrl') as string
  const categoryId = formData.get('categoryId') as string
  const content = formData.get('content') as string

  if (!title || !content) {
    return { error: '제목과 내용을 모두 입력해주세요.' }
  }

  const newPost = {
    title,
    excerpt,
    image_url: imageUrl || null,
    category_id: categoryId || null,
    content,
  }

  const { data, error } = await supabase
    .from('posts')
    .insert([newPost])
    .select()
    .single()

  if (error) {
    console.error('Error publishing post:', error)
    return { error: '포스트 발행 중 오류가 발생했습니다. RLS 권한을 확인해주세요.' }
  }

  redirect(`/post/${data.id}`)
}
