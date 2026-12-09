import { create } from "zustand";
import { useShallow } from "zustand/react/shallow";

const useFeedbackStore = create((set) => ({
  good: 0,
  neutral: 0,
  bad: 0,
  actions: {
    giveFeedback: (feedback) =>
      set((state) => ({ [feedback]: state[feedback] + 1 })),
  },
}));

const selectGood = (state) => state.good;
const selectNeutral = (state) => state.neutral;
const selectBad = (state) => state.bad;
const selectAll = (state) => state.good + state.neutral + state.bad;
const selectAverage = (state) => {
  const all = selectAll(state);
  return all === 0 ? 0 : (state.good - state.bad) / all;
};
const selectPositive = (state) => {
  const all = selectAll(state);
  return all === 0 ? 0 : (state.good / all) * 100;
};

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
  );

export const useControls = () => useFeedbackStore((state) => state.actions);
