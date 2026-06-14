import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const form = await req.formData()
  const file = form.get('file') as File | null
  const slug = form.get('slug') as string
  const milestoneId = form.get('milestoneId') as string

  if (!file) return NextResponse.json({ error: 'No file' }, { status: 400 })
  if (file.size > 10 * 1024 * 1024) return NextResponse.json({ error: 'File too large (max 10MB)' }, { status: 400 })

  const ext = file.name.split('.').pop() ?? 'jpg'
  const path = `chart-examples/${slug}/${milestoneId}/${Date.now()}.${ext}`

  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)

  const supabase = createClient()
  const { error } = await supabase.storage
    .from('chart-examples')
    .upload(path, buffer, { contentType: file.type, upsert: true })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  const { data: { publicUrl } } = supabase.storage.from('chart-examples').getPublicUrl(path)

  return NextResponse.json({ url: publicUrl })
}
