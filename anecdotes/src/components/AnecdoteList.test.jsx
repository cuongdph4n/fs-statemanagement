import { act, cleanup, render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { useAnecdoteStore } from "../store"
import Filter from "./Filter"
import AnecdoteList from "./AnecdoteList"

vi.mock("../services/anecdotes", () => ({
  default: {
    getAll: vi.fn(),
    createNew: vi.fn(),
    update: vi.fn(),
    deleteOne: vi.fn(),
  },
}))

import anecdoteService from "../services/anecdotes"

describe("AnecdoteList", () => {
  afterEach(cleanup)

  beforeEach(() => {
    useAnecdoteStore.setState({
      anecdotes: [],
      loading: true,
      error: null,
      filter: "",
    })
    vi.clearAllMocks()
  })

  it("displays anecdotes in descending vote order from the store", async () => {
    const anecdotes = [
      { id: "1", content: "Fewer votes", votes: 1 },
      { id: "2", content: "Most votes", votes: 3 },
      { id: "3", content: "Some votes", votes: 2 },
    ]
    anecdoteService.getAll.mockResolvedValue(anecdotes)

    const { container } = render(<AnecdoteList />)

    await act(async () => {
      await useAnecdoteStore.getState().actions.fetchAnecdotes()
    })

    const displayedAnecdotes = Array.from(container.children, (element) =>
      element.firstElementChild.textContent
    )
    expect(displayedAnecdotes).toEqual([
      "Most votes",
      "Some votes",
      "Fewer votes",
    ])
  })

  it("displays only anecdotes matching the filter", async () => {
    useAnecdoteStore.setState({
      anecdotes: [
        { id: "3", content: "Keep the code readable", votes: 3 },
        { id: "2", content: "Software helps people", votes: 2 },
        { id: "1", content: "We love software quality", votes: 1 },
      ],
      loading: false,
      error: null,
      filter: "",
    })

    const user = userEvent.setup()
    render(
      <>
        <Filter />
        <div data-testid="anecdote-list">
          <AnecdoteList />
        </div>
      </>
    )

    await user.type(screen.getByTestId("filter"), "software")

    const list = screen.getByTestId("anecdote-list")
    const displayedAnecdotes = Array.from(list.children, (element) =>
      element.firstElementChild.textContent
    )
    expect(displayedAnecdotes).toEqual([
      "Software helps people",
      "We love software quality",
    ])
  })

  it("increases the votes for the selected anecdote", async () => {
    const anecdote = { id: "1", content: "An anecdote", votes: 1 }
    const otherAnecdote = { id: "2", content: "Another anecdote", votes: 2 }
    useAnecdoteStore.setState({
      anecdotes: [otherAnecdote, anecdote],
      loading: false,
    })
    anecdoteService.update.mockResolvedValue({ ...anecdote, votes: 2 })

    const user = userEvent.setup()
    render(<AnecdoteList />)

    const anecdoteElement = screen.getByText("An anecdote").parentElement
    await user.click(within(anecdoteElement).getByRole("button", { name: "vote" }))

    expect(anecdoteService.update).toHaveBeenCalledOnce()
    expect(anecdoteService.update).toHaveBeenCalledWith("1", { votes: 2 })
    await waitFor(() => {
      expect(within(anecdoteElement).getByText("has 2")).toBeTruthy()
    })
    expect(within(screen.getByText("Another anecdote").parentElement).getByText("has 2")).toBeTruthy()
  })
})
