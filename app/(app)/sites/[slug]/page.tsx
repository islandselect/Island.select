import { notFound } from 'next/navigation'
import NotesApp from '@/components/sites/NotesApp'
import TasksApp from '@/components/sites/TasksApp'
import LinksApp from '@/components/sites/LinksApp'
import { createClient } from '@/lib/supabase/server'

const SITES: Record<string, { name: string; icon: string; color: string }> = {
  notes: { name: 'Notes', icon: '📝', color: '#6366f1' },
  tasks: { name: 'Tâches', icon: '✅', color: '#10b981' },
  links: { name: 'Liens', icon: '🔗', color: '#f59e0b' },
}

export default async function SitePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const site = SITES[slug]
  if (!site) notFound()

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) notFound()

  return (
    <main className="min-h-screen">
      <header className="px-4 pt-10 pb-4 flex items-center gap-3 border-b border-gray-800">
        <span className="text-3xl">{site.icon}</span>
        <h1 className="text-xl font-bold text-white">{site.name}</h1>
      </header>
      <div className="px-4 pt-4">
        {slug === 'notes' && <NotesApp userId={user.id} />}
        {slug === 'tasks' && <TasksApp userId={user.id} />}
        {slug === 'links' && <LinksApp userId={user.id} />}
      </div>
    </main>
  )
}
