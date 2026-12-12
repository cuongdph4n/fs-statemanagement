import AnecdoteForm from './components/AnecdoteForm'
import Notification from './components/Notification'
import useAnecdotes from './hooks/useAnecdotes'
import { useNotification } from './NotificationContext'

const App = () => {
  const { anecdotes, isLoading, isError, create, vote } = useAnecdotes()
  const { setNotification } = useNotification()

  const handleCreate = (content) => {
    create(content, {
      onSuccess: () => setNotification(`Created anecdote: "${content}"`),
      onError: (error) => setNotification(error.message),
    })
  }

  const handleVote = (anecdote) => {
    vote(anecdote, {
      onSuccess: () => setNotification(`You voted for "${anecdote.content}"`),
      onError: (error) => setNotification(error.message),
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

      <Notification />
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