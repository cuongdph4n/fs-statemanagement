import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createAnecdote, getAnecdotes, updateAnecdote } from '../requests'

const ANECDOTES_QUERY_KEY = ['anecdotes']

const useAnecdotes = () => {
  const queryClient = useQueryClient()

  const anecdotesQuery = useQuery({
    queryKey: ANECDOTES_QUERY_KEY,
    queryFn: getAnecdotes,
  })

  const createMutation = useMutation({
    mutationFn: createAnecdote,
    onSuccess: (createdAnecdote) => {
      queryClient.setQueryData(ANECDOTES_QUERY_KEY, (anecdotes = []) =>
        [...anecdotes, createdAnecdote],
      )
    },
  })

  const voteMutation = useMutation({
    mutationFn: (anecdote) => {
      const latest = queryClient
        .getQueryData(ANECDOTES_QUERY_KEY)
        ?.find((item) => item.id === anecdote.id)
      return updateAnecdote(latest || anecdote)
    },
    onMutate: (anecdote) => {
      queryClient.setQueryData(ANECDOTES_QUERY_KEY, (anecdotes = []) =>
        anecdotes.map((item) =>
          item.id === anecdote.id
            ? { ...item, votes: item.votes + 1 }
            : item,
        ),
      )
    },
    onSuccess: (updatedAnecdote) => {
      queryClient.setQueryData(ANECDOTES_QUERY_KEY, (anecdotes = []) =>
        anecdotes.map((item) =>
          item.id === updatedAnecdote.id ? updatedAnecdote : item,
        ),
      )
    },
  })

  const create = (content, callbacks = {}) => {
    createMutation.mutate(content, callbacks)
  }

  const vote = (anecdote, callbacks = {}) => {
    const current = queryClient
      .getQueryData(ANECDOTES_QUERY_KEY)
      ?.find((item) => item.id === anecdote.id)

    if (!current) return

    voteMutation.mutate(
      current,
      callbacks,
    )
  }

  return {
    anecdotes: anecdotesQuery.data,
    isLoading: anecdotesQuery.isLoading,
    isError: anecdotesQuery.isError,
    isCreating: createMutation.isPending,
    isVoting: voteMutation.isPending,
    create,
    vote,
  }
}

export default useAnecdotes
