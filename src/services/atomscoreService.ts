import { api } from "./api";
import type { AtomScoreLevel, AtomScoreInput, AtomScore } from "../types/types";


export const getAtomScore = async (): Promise<AtomScore | null> => {
  const { data } = await api.get<AtomScore | null>("/atomScore");
  return data;
};

export const createAtomScore = async (
  score: AtomScoreInput,
  recommendation?: string,
): Promise<AtomScore> => {
  const { data } = await api.post<AtomScore>("/atomScore", {
    score,
    recommendation,
  });
  return data;
};

export const updateAtomScore = async (
  id: string,
  score: AtomScoreInput,
  recommendation?: string,
): Promise<AtomScore> => {
  const { data } = await api.patch<AtomScore>(`/atomScore/${id}`, {
    score,
    recommendation,
  });
  return data;
};