import { useRef } from "react"
import { useControls } from "../store"

const AnecdoteForm = () => {
  const inputRef = useRef(null)
  const { add } = useControls()

  const createAnecdote = async (event) => {
    event.preventDefault()
    const content = inputRef.current.value.trim()
    if (!content) return

    if (await add(content)) {
      inputRef.current.value = ""
    }
  }

  return (
    <>
      <h2>create new</h2>
      <form onSubmit={createAnecdote}>
        <div>
          <input data-testid="new" name="anecdote" ref={inputRef} />
        </div>
        <button type="submit">create</button>
      </form>
    </>
  )
}

export default AnecdoteForm
