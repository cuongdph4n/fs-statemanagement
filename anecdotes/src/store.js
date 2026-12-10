
import { create } from 'zustand'
import { showNotification } from "./notificationStore"

const ANECDOTES_URL = "http://localhost:3001/anecdotes"
const sortAnecdotes = (anecdotes) =>
  anecdotes.toSorted((anecdoteA, anecdoteB) => anecdoteB.votes - anecdoteA.votes)

const useAnecdoteStore = create((set, get) => ({
  anecdotes: [],
  loading: true,
  error: null,
  filter: "",
  actions: {
    fetchAnecdotes: async () => {
      try {
        const response = await fetch(ANECDOTES_URL)
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const anecdotes = await response.json()
        set({ anecdotes: sortAnecdotes(anecdotes), loading: false, error: null })
      } catch (error) {
        set({
          loading: false,
          error: error instanceof Error ? error.message : "An unknown error occurred",
        })
      }
    },
    add: async (content) => {
      try {
        const response = await fetch(ANECDOTES_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ content, votes: 0 }),
        })
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const anecdote = await response.json()
        set((state) => ({
          anecdotes: [...state.anecdotes, anecdote],
          error: null,
        }))
        showNotification(`anecdote '${content}' created`)
        return true
      } catch (error) {
        set({
          error: error instanceof Error ? error.message : "An unknown error occurred",
        })
        return false
      }
    },
    setFilter: (filter) => set({ filter }),
    vote: async (id) => {
      const anecdote = get().anecdotes.find((item) => item.id === id)
      if (!anecdote) return false

      try {
        const response = await fetch(`${ANECDOTES_URL}/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ votes: anecdote.votes + 1 }),
        })
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const updatedAnecdote = await response.json()
        set((state) => ({
          anecdotes: sortAnecdotes(
            state.anecdotes.map((item) => item.id === id ? updatedAnecdote : item)
          ),
          error: null,
        }))
        showNotification(`you voted '${anecdote.content}'`)
        return true
      } catch (error) {
        set({
          error: error instanceof Error ? error.message : "An unknown error occurred",
        })
        return false
      }
    },
    deleteAnecdote: async (id) => {
      const anecdote = get().anecdotes.find((item) => item.id === id)
      if (!anecdote || anecdote.votes !== 0) return false

      try {
        const response = await fetch(`${ANECDOTES_URL}/${id}`, {
          method: "DELETE",
        })
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        set((state) => ({
          anecdotes: state.anecdotes.filter((item) => item.id !== id),
          error: null,
        }))
        return true
      } catch (error) {
        set({
          error: error instanceof Error ? error.message : "An unknown error occurred",
        })
        return false
      }
    },
  },
}))

export const useAnecdotes = () => {
  const anecdotes = useAnecdoteStore((state) => state.anecdotes)
  const filter = useAnecdoteStore((state) => state.filter)

  return anecdotes.filter((anecdote) =>
    anecdote.content.toLowerCase().includes(filter.toLowerCase())
  )
}
export const useControls = () =>
  useAnecdoteStore((state) => state.actions)

export const useAnecdoteStatus = () => ({
  loading: useAnecdoteStore((state) => state.loading),
  error: useAnecdoteStore((state) => state.error),
})
