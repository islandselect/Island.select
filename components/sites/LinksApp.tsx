'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'

type Link = { id: string; url: string; title: string | null; created_at: string }

export default function LinksApp({ userId }: { userId: string }) {
  const [links, setLinks] = useState<Link[]>([])
  const [url, setUrl] = useState('')
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    supabase
      .from('links')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data) setLinks(data)
        setLoading(false)
      })
  }, [])

  async function addLink() {
    if (!url.trim()) return
    const safeUrl = url.startsWith('http') ? url.trim() : `https://${url.trim()}`
    const { data } = await supabase
      .from('links')
      .insert({ url: safeUrl, title: title.trim() || null, user_id: userId })
      .select()
      .single()
    if (data) {
      setLinks(prev => [data, ...prev])
      setUrl('')
      setTitle('')
    }
  }

  async function deleteLink(id: string) {
    await supabase.from('links').delete().eq('id', id)
    setLinks(prev => prev.filter(l => l.id !== id))
  }

  function getDomain(url: string) {
    try { return new URL(url).hostname.replace('www.', '') } catch { return url }
  }

  return (
    <div className="space-y-4 max-w-lg mx-auto pb-6">
      <div className="bg-gray-900 rounded-xl p-4 space-y-3">
        <input
          type="url"
          value={url}
          onChange={e => setUrl(e.target.value)}
          placeholder="https://exemple.com"
          className="w-full bg-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-500 border border-gray-700 focus:border-amber-500 focus:outline-none transition"
        />
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Titre (optionnel)"
          className="w-full bg-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-500 border border-gray-700 focus:border-amber-500 focus:outline-none transition"
        />
        <button
          onClick={addLink}
          disabled={!url.trim()}
          className="w-full bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-white font-medium rounded-xl py-3 transition"
        >
          Sauvegarder
        </button>
      </div>

      {loading ? (
        <p className="text-gray-500 text-center py-8">Chargement...</p>
      ) : links.length === 0 ? (
        <p className="text-gray-500 text-center py-8">Aucun lien sauvegardé</p>
      ) : (
        <div className="space-y-3">
          {links.map(link => (
            <div key={link.id} className="bg-gray-900 rounded-xl p-4 flex items-start gap-3">
              <div className="flex-1 min-w-0">
                <a href={link.url} target="_blank" rel="noopener noreferrer"
                  className="text-amber-400 font-medium text-sm hover:underline block truncate">
                  {link.title || getDomain(link.url)}
                </a>
                <p className="text-gray-500 text-xs mt-0.5 truncate">{getDomain(link.url)}</p>
              </div>
              <button onClick={() => deleteLink(link.id)} className="text-gray-600 hover:text-red-400 transition flex-shrink-0">×</button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
