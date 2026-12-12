import { useEffect, useRef, useState } from 'react'
import AnecdoteForm from './components/AnecdoteForm'
import Notification from './components/Notification'
import useAnecdotes from './hooks/useAnecdotes'

const App = () => {
  const [notification, setNotification] = useState('')
  const notificationTimer = useRef(null)
  const { anecdotes, isLoading, isError, create, vote } = useAnecdotes()

  useEffect(() => () => clearTimeout(notificationTimer.current), [])

  const showNotification = (message) => {
    clearTimeout(notificationTimer.current)
    setNotification(message)
    notificationTimer.current = setTimeout(() => setNotification(''), 5000)
  }

  const handleCreate = (content) => {
    create(content, {
      onSuccess: () => showNotification(`Created anecdote: "${content}"`),
      onError: (error) => showNotification(error.message),
    })
  }

  const handleVote = (anecdote) => {
    vote(anecdote, {
      onSuccess: () => showNotification(`You voted for "${anecdote.content}"`),
      onError: (error) => showNotification(error.message),
    })
  }

  if (isLoading) return null

  if (isError) {
    return (
      <div>
        anecdote service not available due to problems in server
      </div>
    )
  }

  return (
    <div>
      <h3>Anecdote app</h3>

      <Notification message={notification} />
      <AnecdoteForm onCreate={handleCreate} />

      {(anecdotes || []).map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => handleVote(anecdote)}>vote</button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default App