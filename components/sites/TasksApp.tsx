'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'

type Task = { id: string; title: string; done: boolean }

export default function TasksApp({ userId }: { userId: string }) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data) setTasks(data)
        setLoading(false)
      })
  }, [])

  async function addTask() {
    if (!title.trim()) return
    const { data } = await supabase
      .from('tasks')
      .insert({ title: title.trim(), user_id: userId, done: false })
      .select()
      .single()
    if (data) {
      setTasks(prev => [data, ...prev])
      setTitle('')
    }
  }

  async function toggleTask(id: string, done: boolean) {
    await supabase.from('tasks').update({ done: !done }).eq('id', id)
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !done } : t))
  }

  async function deleteTask(id: string) {
    await supabase.from('tasks').delete().eq('id', id)
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  const pending = tasks.filter(t => !t.done)
  const done = tasks.filter(t => t.done)

  return (
    <div className="space-y-4 max-w-lg mx-auto pb-6">
      <div className="flex gap-2">
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addTask()}
          placeholder="Nouvelle tâche..."
          className="flex-1 bg-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-500 border border-gray-700 focus:border-emerald-500 focus:outline-none transition"
        />
        <button
          onClick={addTask}
          disabled={!title.trim()}
          className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white font-bold rounded-xl px-5 transition"
        >
          +
        </button>
      </div>

      {loading ? (
        <p className="text-gray-500 text-center py-8">Chargement...</p>
      ) : tasks.length === 0 ? (
        <p className="text-gray-500 text-center py-8">Aucune tâche pour l&apos;instant</p>
      ) : (
        <>
          {pending.length > 0 && (
            <div className="space-y-2">
              {pending.map(task => (
                <div key={task.id} className="bg-gray-900 rounded-xl px-4 py-3 flex items-center gap-3">
                  <button
                    onClick={() => toggleTask(task.id, task.done)}
                    className="w-6 h-6 rounded-full border-2 border-emerald-500 flex-shrink-0"
                  />
                  <span className="text-white text-sm flex-1">{task.title}</span>
                  <button onClick={() => deleteTask(task.id)} className="text-gray-600 hover:text-red-400 transition">×</button>
                </div>
              ))}
            </div>
          )}
          {done.length > 0 && (
            <div className="space-y-2 opacity-50">
              <p className="text-xs text-gray-500 uppercase tracking-wider">Terminées</p>
              {done.map(task => (
                <div key={task.id} className="bg-gray-900 rounded-xl px-4 py-3 flex items-center gap-3">
                  <button
                    onClick={() => toggleTask(task.id, task.done)}
                    className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0"
                  >
                    <span className="text-white text-xs">✓</span>
                  </button>
                  <span className="text-gray-400 text-sm flex-1 line-through">{task.title}</span>
                  <button onClick={() => deleteTask(task.id)} className="text-gray-600 hover:text-red-400 transition">×</button>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}
