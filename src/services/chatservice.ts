import { api } from "./api";
import type { ChatHistoryItem } from "../types/types";


export const chat = async (userId: string, input: string) => {
  const { data } = await api.post("/chat/ai", {
    message: input,
  });

  return data;
};

export const getMessages = async (): Promise<ChatHistoryItem[]> => {
  const { data } = await api.get("/chat/ai");

  return Array.isArray(data) ? data : (data?.messages ?? []);
};

export const trainChatBot = async (userId: string) => {
  const { data } = await api.patch("/chat/ai")
};