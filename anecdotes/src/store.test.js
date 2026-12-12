import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  useAnecdoteStatus,
  useAnecdoteStore,
  useAnecdotes,
  useControls,
} from "./store";

vi.mock("./services/anecdotes", () => ({
  default: {
    getAll: vi.fn(),
    createNew: vi.fn(),
    update: vi.fn(),
    deleteOne: vi.fn(),
  },
}));

import anecdoteService from "./services/anecdotes";

describe("anecdote store", () => {
  beforeEach(() => {
    useAnecdoteStore.setState({
      anecdotes: [],
      loading: true,
      error: null,
      filter: "",
    });
    vi.clearAllMocks();
  });

  it("initializes with anecdotes returned by the backend", async () => {
    const anecdotes = [
      { id: "1", content: "First anecdote", votes: 1 },
      { id: "2", content: "Most popular anecdote", votes: 3 },
    ];
    anecdoteService.getAll.mockResolvedValue(anecdotes);

    const { result } = renderHook(() => ({
      anecdotes: useAnecdotes(),
      status: useAnecdoteStatus(),
      controls: useControls(),
    }));

    await act(async () => {
      await result.current.controls.fetchAnecdotes();
    });

    expect(result.current.anecdotes).toEqual([anecdotes[1], anecdotes[0]]);
    expect(result.current.status).toEqual({
      loading: false,
      error: null,
    });
    expect(anecdoteService.getAll).toHaveBeenCalledOnce();
  });
});
