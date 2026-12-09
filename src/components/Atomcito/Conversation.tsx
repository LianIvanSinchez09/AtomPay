
import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import InputBox from "./InputBox";
import { chat, getMessages } from "../../services/chatservice";
import DialogueContainer from "./DialogueContainer";
import type { Message } from "../../types/types";
import { useAuth } from "../../context/AuthContext";

const Conversation = () => {
  const { user } = useAuth();
  const userId = user?.id;

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const firstScrollRef = useRef(true);

  const cacheKey = userId
    ? `atomcito_messages_${userId}`
    : null;

  console.log(cacheKey);
  

  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(true);

  useEffect(() => {
    if (!cacheKey) return;

    let cancelled = false;

    const loadMessages = async () => {
      try {
        const cachedMessages = sessionStorage.getItem(cacheKey);

        if (cachedMessages) {
          const parsedMessages: Message[] = JSON.parse(cachedMessages);
          if (!cancelled) {
            setMessages(parsedMessages);
            setLoadingHistory(false);
          }
          return;
        }
        const history = await getMessages();
        if (history.length > 0) {
          setMessages(history);
          sessionStorage.setItem(
            cacheKey,
            JSON.stringify(history)
          );
        }
      } catch (error) {
        console.error("Error al cargar el historial:", error);
      } finally {
        if (!cancelled) {
          setLoadingHistory(false);
        }
      }
    };

    loadMessages();

    return () => {
      cancelled = true;
    };
  }, [cacheKey]);

  useEffect(() => {
    if (!cacheKey || loadingHistory) return;

    sessionStorage.setItem(
      cacheKey,
      JSON.stringify(messages)
    );
  }, [messages, cacheKey, loadingHistory]);

  const memoizedMessages = useMemo(
    () => messages,
    [messages]
  );

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    el.scrollTo({
      top: el.scrollHeight,
      behavior: firstScrollRef.current ? "auto" : "smooth",
    });

    if (messages.length > 0) {
      firstScrollRef.current = false;
    }
  }, [messages]);

  const getRawMessage = async (input: string) => {
    try {
      setLoading(true);

      const response = await chat(userId!, input);

      return response.output;
    } catch (error) {
      console.error("Error al obtener respuesta de Atomcito:", error);
      return "No pude procesar tu mensaje. Intentá nuevamente.";
    } finally {
      setLoading(false);
    }
  };

  const handleRawMessage = async (input: string) => {
    const userMessage: Message = {
      id: Date.now(),
      input,
      user: "user",
    };

    setMessages((prev) => [...prev, userMessage]);

    const response = await getRawMessage(input);

    const assistantMessage: Message = {
      id: Date.now() + 1,
      input: response || "No recibí una respuesta.",
      user: "assistant",
    };

    setMessages((prev) => [...prev, assistantMessage]);
  };

  // console.log(messages);
  

  return (
    <div className="mx-auto flex h-full min-h-0 w-full max-w-4xl flex-col">
      <div
        ref={scrollRef}
        className="min-h-0 flex-1 overflow-y-auto p-5"
      >
        {loadingHistory && (
          <div className="text-gray-400 p-3">
            Cargando conversación...
          </div>
        )}

        <DialogueContainer messages={memoizedMessages} />

        {loading && (
          <div className="text-gray-400 p-3">
            Atomcito está escribiendo...
          </div>
        )}
      </div>

      <InputBox
        inputRef={inputRef}
        fn={handleRawMessage}
        disabled={loading || loadingHistory || !userId}
      />
    </div>
  );
};

export default Conversation;
