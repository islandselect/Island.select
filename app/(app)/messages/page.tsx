export default function MessagesPage() {
  return (
    <main className="px-4 pt-10 pb-6 max-w-lg mx-auto">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-white">Messages</h1>
        <p className="text-gray-400 text-sm mt-1">Messagerie inter-sites</p>
      </header>

      <div className="flex flex-col items-center justify-center py-16 text-center">
        <span className="text-6xl mb-4">💬</span>
        <h2 className="text-white font-semibold text-lg mb-2">Bientôt disponible</h2>
        <p className="text-gray-400 text-sm max-w-xs">
          La messagerie entre utilisateurs des différentes apps sera disponible très prochainement.
        </p>
      </div>
    </main>
  )
}
