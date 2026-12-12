const ANECDOTES_URL = "http://localhost:3001/anecdotes"

const checkResponse = (response) => {
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }
  return response
}

const anecdoteService = {
  getAll: async () => {
    const response = checkResponse(await fetch(ANECDOTES_URL))
    return response.json()
  },
  createNew: async (content) => {
    const response = checkResponse(await fetch(ANECDOTES_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content, votes: 0 }),
    }))
    return response.json()
  },
  update: async (id, changes) => {
    const response = checkResponse(await fetch(`${ANECDOTES_URL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(changes),
    }))
    return response.json()
  },
  deleteOne: async (id) => {
    checkResponse(await fetch(`${ANECDOTES_URL}/${id}`, {
      method: "DELETE",
    }))
  },
}

export default anecdoteService
