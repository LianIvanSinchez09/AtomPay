import { useCallback, useEffect, useState } from "react";
import { getNotifications } from "../services/notificationService";
import { errorMessage } from "../services/apiError";
import type { NotificationItem } from "../types/notification";

export function useNotifications() {
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async (signal?: AbortSignal) => {
    try {
      const notis = await getNotifications({ signal });
      if (!signal?.aborted) {
        setItems(notis);
        setError(null);
      }
      return notis;
    } catch (err) {
      if (!signal?.aborted) {
        setError(errorMessage(err));
      }
      throw err;
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    refetch(controller.signal)
      .catch(() => {})
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [refetch]);

  return { items, setItems, loading, error, refetch };
}