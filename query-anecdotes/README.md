# Query Anecdotes

## Questions

1. **TanStack Query implementation**

   > Update the `query-anecdotes` folder to use TanStack Query correctly, using a `requests` file for API calls and a custom hook that exposes query/mutation state and functions as an object.

2. **Notification state management**

   > Use the Context API to manage notification state. Show a notification when a new anecdote is created or an anecdote is voted on. Keep each notification visible for five seconds, and handle mutation errors in the registered error callbacks. Put the notification context in `NotificationContext.jsx` and hide its implementation details from consumers.

## Copilot Environment

- **Copilot plan:** Not specified in the session.
- **Mode:** Interactive implementation in GitHub Copilot CLI.
- **Session AI cost:** 51 credits.
- **Permissions:** Approved for dependency installation and workspace file edits.
- **Model:** Powered by `mai-code-2-flash`.

## Process

### Question 1: TanStack Query

1. Reviewed the existing `query-anecdotes` React application and backend API.
2. Installed `@tanstack/react-query`.
3. Added `src/requests.js` to separate fetching, creating, and updating anecdotes from the React components.
4. Added `src/hooks/useAnecdotes.js` with a query, create and vote mutations, cache updates, and exposed state/action properties.
5. Added `QueryClientProvider` in `src/main.jsx`.
6. Connected the app, anecdote form, vote buttons, loading/error states, and notification callbacks.

### Question 2: Notification Context

1. Added `src/NotificationContext.jsx` to encapsulate notification state and the five-second timer.
2. Added a custom `useNotification` hook so consumers do not manage context implementation details directly.
3. Updated `App.jsx` to set notifications from create and vote success or error callbacks.
4. Updated `components/Notification.jsx` to read the current notification from context.

## Result

- **Question 1 — TanStack Query:** Anecdotes are fetched and displayed; new anecdotes and votes are handled through mutations and reflected in the cache. Backend fetch failures show the service-unavailable message.
- **Question 2 — Notification Context:** Create and vote actions show notifications that disappear after five seconds. Too-short anecdote validation errors are shown through the mutation error callback, and notification state is encapsulated in the context provider.
