import type {Run} from "../types/run.ts";
import {mockRuns} from "../mocks/runs.ts";

const MOCK_DELAY = 1550;
const ERROR_PROBABILITY = 0.3;

export async function fetchRuns(): Promise<Run[]> {
  await new Promise((resolve) =>
      window.setTimeout(resolve, MOCK_DELAY)
  );

  const shouldFail =      Math.random() < ERROR_PROBABILITY;

  if (shouldFail) {
    throw new Error('Не удалось получить список запусков');
  }

  return [...mockRuns];
}