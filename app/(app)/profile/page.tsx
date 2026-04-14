import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import LogoutButton from '@/components/LogoutButton'

export default async function ProfilePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  return (
    <main className="px-4 pt-10 pb-6 max-w-lg mx-auto">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-white">Profil</h1>
      </header>

      <div className="bg-gray-900 rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-indigo-600 flex items-center justify-center text-2xl font-bold text-white">
            {user.email?.[0].toUpperCase()}
          </div>
          <div>
            <p className="text-white font-semibold">{user.email?.split('@')[0]}</p>
            <p className="text-gray-400 text-sm">{user.email}</p>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-4">
          <p className="text-gray-500 text-xs mb-1">Membre depuis</p>
          <p className="text-white text-sm">
            {new Date(user.created_at).toLocaleDateString('fr-FR', {
              year: 'numeric', month: 'long', day: 'numeric',
            })}
          </p>
        </div>

        <div className="border-t border-gray-800 pt-4">
          <p className="text-gray-400 text-xs mb-3">
            Ce compte vous donne accès à toutes les applications de l&apos;écosystème.
          </p>
          <LogoutButton />
        </div>
      </div>
    </main>
  )
}
