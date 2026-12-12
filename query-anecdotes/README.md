# Query Anecdotes

## First Question

> Please update the `query-anecdotes` folder so it uses TanStack Query correctly.

I also asked for:

- A `requests` file for API calls.
- A custom TanStack Query hook that exposes query/mutation state and functions as an object.

## Copilot Environment

- **Copilot plan:** Not specified in the session.
- **Mode:** Interactive implementation in GitHub Copilot CLI.
- **Permissions:** Approved for dependency installation and workspace file edits. Browser testing was not approved.
- **Model:** Powered by `mai-code-2-flash`.

## Process

1. Reviewed the existing `query-anecdotes` React application and backend API.
2. Installed `@tanstack/react-query`.
3. Added `src/requests.js` to separate fetching, creating, and updating anecdotes from the React components.
4. Added `src/hooks/useAnecdotes.js` with a query, create and vote mutations, cache updates, and exposed state/action properties.
5. Added `QueryClientProvider` in `src/main.jsx`.
6. Connected the app, anecdote form, vote buttons, loading/error states, and notifications.

## Result

The implementation uses TanStack Query for server state:

- Anecdotes are fetched from the backend and displayed.
- New anecdotes are created through a mutation and added to the cached list.
- Voting updates the cached anecdote immediately and persists the new vote count.
- Backend fetch failures show the service-unavailable message.
- Create and vote actions show notifications that disappear after five seconds.
- Short anecdote validation errors are shown as notifications.
