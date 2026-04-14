import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'

const SITES = [
  {
    slug: 'notes',
    name: 'Notes',
    description: 'Capturez vos idées instantanément',
    icon: '📝',
    color: 'from-indigo-600 to-indigo-800',
  },
  {
    slug: 'tasks',
    name: 'Tâches',
    description: 'Organisez votre liste de tâches',
    icon: '✅',
    color: 'from-emerald-600 to-emerald-800',
  },
  {
    slug: 'links',
    name: 'Liens',
    description: 'Sauvegardez vos liens utiles',
    icon: '🔗',
    color: 'from-amber-600 to-amber-800',
  },
]

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const displayName = user?.email?.split('@')[0] ?? 'Utilisateur'

  return (
    <main className="px-4 pt-10 pb-6 max-w-lg mx-auto">
      <header className="mb-8">
        <p className="text-gray-400 text-sm">Bonjour,</p>
        <h1 className="text-2xl font-bold text-white">{displayName} 👋</h1>
      </header>

      <section>
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4">
          Vos applications
        </h2>
        <div className="grid grid-cols-1 gap-4">
          {SITES.map(site => (
            <Link
              key={site.slug}
              href={`/sites/${site.slug}`}
              className={`bg-gradient-to-br ${site.color} rounded-2xl p-5 flex items-center gap-4 active:scale-95 transition-transform`}
            >
              <span className="text-4xl">{site.icon}</span>
              <div>
                <h3 className="text-white font-semibold text-lg">{site.name}</h3>
                <p className="text-white/70 text-sm">{site.description}</p>
              </div>
              <span className="ml-auto text-white/50 text-xl">›</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <div className="bg-gray-900 rounded-2xl p-4 flex items-center gap-3">
          <span className="text-2xl">🔐</span>
          <div>
            <p className="text-white text-sm font-medium">Compte unique</p>
            <p className="text-gray-400 text-xs">{user?.email}</p>
          </div>
        </div>
      </section>
    </main>
  )
}
