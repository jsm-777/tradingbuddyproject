import { createClient } from '@/lib/supabase/server'
import { AdminClient } from './AdminClient'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const supabase = createClient()
  const { data: concepts } = await supabase
    .from('concepts')
    .select('*')
    .order('level_id')
    .order('sort_order')

  return <AdminClient concepts={concepts ?? []} adminPassword={process.env.ADMIN_PASSWORD ?? 'jasmin123'} />
}
