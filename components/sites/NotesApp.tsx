'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'

type Note = { id: string; content: string; created_at: string }

export default function NotesApp({ userId }: { userId: string }) {
  const [notes, setNotes] = useState<Note[]>([])
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    supabase
      .from('notes')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data) setNotes(data)
        setLoading(false)
      })
  }, [])

  async function addNote() {
    if (!content.trim()) return
    const { data } = await supabase
      .from('notes')
      .insert({ content: content.trim(), user_id: userId })
      .select()
      .single()
    if (data) {
      setNotes(prev => [data, ...prev])
      setContent('')
    }
  }

  async function deleteNote(id: string) {
    await supabase.from('notes').delete().eq('id', id)
    setNotes(prev => prev.filter(n => n.id !== id))
  }

  return (
    <div className="space-y-4 max-w-lg mx-auto pb-6">
      <div className="flex gap-2">
        <textarea
          value={content}
          onChange={e => setContent(e.target.value)}
          placeholder="Nouvelle note..."
          rows={3}
          className="flex-1 bg-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-500 border border-gray-700 focus:border-indigo-500 focus:outline-none transition resize-none"
        />
      </div>
      <button
        onClick={addNote}
        disabled={!content.trim()}
        className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-medium rounded-xl py-3 transition"
      >
        Ajouter
      </button>

      {loading ? (
        <p className="text-gray-500 text-center py-8">Chargement...</p>
      ) : notes.length === 0 ? (
        <p className="text-gray-500 text-center py-8">Aucune note pour l&apos;instant</p>
      ) : (
        <div className="space-y-3">
          {notes.map(note => (
            <div key={note.id} className="bg-gray-900 rounded-xl p-4 flex gap-3">
              <p className="text-white text-sm flex-1 whitespace-pre-wrap">{note.content}</p>
              <button
                onClick={() => deleteNote(note.id)}
                className="text-gray-600 hover:text-red-400 transition flex-shrink-0"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
