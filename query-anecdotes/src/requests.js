const ANECDOTES_URL = 'http://localhost:3001/anecdotes'

const parseError = async (response) => {
  try {
    const body = await response.json()
    return body.error || `Request failed with status ${response.status}`
  } catch {
    return `Request failed with status ${response.status}`
  }
}

export const getAnecdotes = async () => {
  const response = await fetch(ANECDOTES_URL)
  if (!response.ok) {
    throw new Error(await parseError(response))
  }
  return response.json()
}

export const createAnecdote = async (content) => {
  const response = await fetch(ANECDOTES_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content, votes: 0 }),
  })
  if (!response.ok) {
    throw new Error(await parseError(response))
  }
  return response.json()
}

export const updateAnecdote = async (anecdote) => {
  const response = await fetch(`${ANECDOTES_URL}/${anecdote.id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ votes: anecdote.votes }),
  })
  if (!response.ok) {
    throw new Error(await parseError(response))
  }
  return response.json()
}
