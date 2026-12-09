import { create } from 'zustand'
import { useShallow } from 'zustand/react/shallow'

export const useFeedbackStore = create((set) => ({
  good: 0,
  neutral: 0,
  bad: 0,
  actions: {
    giveFeedback: (feedback) =>
      set((state) => ({ [feedback]: state[feedback] + 1 })),
  },
}))

export const selectGood = (state) => state.good
export const selectNeutral = (state) => state.neutral
export const selectBad = (state) => state.bad
export const selectAll = (state) => state.good + state.neutral + state.bad
export const selectAverage = (state) => {
  const all = selectAll(state)
  return all === 0 ? 0 : (state.good - state.bad) / all
}
export const selectPositive = (state) => {
  const all = selectAll(state)
  return all === 0 ? 0 : (state.good / all) * 100
}

export const useValues = () =>
  useFeedbackStore(
    useShallow((state) => ({
      good: selectGood(state),
      neutral: selectNeutral(state),
      bad: selectBad(state),
      all: selectAll(state),
      average: selectAverage(state),
      positive: selectPositive(state),
    })),
  )

export const useControls = () =>
  useFeedbackStore((state) => state.actions)
