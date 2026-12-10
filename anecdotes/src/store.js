
import { create } from 'zustand'

const getId = () => (100000 * Math.random()).toFixed(0)

const asObject = anecdote => ({
  content: anecdote,
  id: getId(),
  votes: 0
})

const useAnecdoteStore = create((set) => ({
  anecdotes: [],
  loading: true,
  error: null,
  filter: "",
  actions: {
    fetchAnecdotes: async () => {
      try {
        const response = await fetch("http://localhost:3001/anecdotes")
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const anecdotes = await response.json()
        set({ anecdotes, loading: false, error: null })
      } catch (error) {
        set({
          loading: false,
          error: error instanceof Error ? error.message : "An unknown error occurred",
        })
      }
    },
    add: (content) =>
      set((state) => ({
        anecdotes: [...state.anecdotes, asObject(content)],
      })),
    setFilter: (filter) => set({ filter }),
    vote: (id) =>
      set((state) => ({
        anecdotes: state.anecdotes
          .map((anecdote) =>
            anecdote.id === id
              ? { ...anecdote, votes: anecdote.votes + 1 }
              : anecdote
          )
          .toSorted((anecdoteA, anecdoteB) => anecdoteB.votes - anecdoteA.votes),
      })),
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
