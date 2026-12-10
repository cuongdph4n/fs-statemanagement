import { useEffect } from "react"
import AnecdoteForm from "./components/AnecdoteForm"
import AnecdoteList from "./components/AnecdoteList"
import Filter from "./components/Filter"
import Notification from "./components/Notification"
import { useAnecdoteStatus, useControls } from "./store"

const App = () => {
  const { fetchAnecdotes } = useControls()
  const { loading, error } = useAnecdoteStatus()

  useEffect(() => {
    fetchAnecdotes()
  }, [fetchAnecdotes])

  return (
    <div>
      <h2>Anecdotes</h2>
      {loading && <p>Loading anecdotes...</p>}
      {error && <p role="alert">Anecdote request failed: {error}</p>}
      <Notification />
      <Filter />
      <AnecdoteList />
      <AnecdoteForm />
    </div>
  )
}

export default App
