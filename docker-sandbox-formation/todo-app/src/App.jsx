import { useState } from 'react'

export default function App() {
  const [taches, setTaches] = useState([])
  const [texte, setTexte] = useState('')

  function ajouter(e) {
    e.preventDefault()
    const t = texte.trim()
    if (!t) return
    setTaches([...taches, { id: Date.now(), texte: t, faite: false }])
    setTexte('')
  }

  function basculer(id) {
    setTaches(taches.map((t) => (t.id === id ? { ...t, faite: !t.faite } : t)))
  }

  function supprimer(id) {
    setTaches(taches.filter((t) => t.id !== id))
  }

  return (
    <main className="carte">
      <h1>Ma to-do list</h1>

      <form onSubmit={ajouter}>
        <input
          value={texte}
          onChange={(e) => setTexte(e.target.value)}
          placeholder="Nouvelle tâche..."
        />
        <button type="submit">Ajouter</button>
      </form>

      {taches.length === 0 ? (
        <p className="vide">Aucune tâche pour l'instant.</p>
      ) : (
        <ul>
          {taches.map((t) => (
            <li key={t.id} className={t.faite ? 'faite' : ''}>
              <label>
                <input type="checkbox" checked={t.faite} onChange={() => basculer(t.id)} />
                <span>{t.texte}</span>
              </label>
              <button className="suppr" onClick={() => supprimer(t.id)} aria-label="Supprimer">
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
