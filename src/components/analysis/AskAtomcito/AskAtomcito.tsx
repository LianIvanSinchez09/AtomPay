import { useCallback, useState } from "react";
import { chat } from "../../../services/chatservice";
import AskAtomcitoButton from "./AskAtomcitoButton";
import AnswerAtomcito from "./AnswerAtomcito";
import AtomcitoAnswerDrawer from "./AtomcitoAnswerDrawer";

// Cuántos caracteres se muestran en la tarjeta; el resto va al panel lateral.
const PREVIEW_CHARS = 180;

const preview = (text: string) => {
  if (text.length <= PREVIEW_CHARS) return text;

  // Corta en el último espacio para no partir una palabra.
  return text.slice(0, PREVIEW_CHARS).replace(/\s+\S*$/, "") + "…";
};

const AskAtomcito = ({ messageUser }: { messageUser: string }) => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(false);

  const closeDrawer = useCallback(() => setOpen(false), []);

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const userId: string = user?.id ?? "";

  const handleRawMessage = async (input: string) => {
    if (loading) return;

    try {
      setLoading(true);

      const response = await chat(userId, input);

      setMessage(response.output || "No recibí una respuesta.");
    } catch (error) {
      console.error("Error al obtener respuesta de Atomcito:", error);
      setMessage("No pude procesar tu mensaje. Intentá nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  const isLong = message.length > PREVIEW_CHARS;

  return (
    <div className="flex min-w-0 flex-wrap items-end justify-between gap-2 p-2">
      <AnswerAtomcito content={preview(message)} />

      {message === "" ? (
        <AskAtomcitoButton
          fn={handleRawMessage}
          param={messageUser}
          text={messageUser}
        />
      ) : (
        isLong && (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="cursor-pointer rounded-full border border-[#4D869C] px-4 py-2 text-sm font-semibold text-[#4D869C] transition hover:bg-[#4D869C] hover:text-white dark:border-[#A7D129] dark:text-[#A7D129] dark:hover:bg-[#A7D129] dark:hover:text-black"
          >
            Ver respuesta completa
          </button>
        )
      )}

      <AtomcitoAnswerDrawer
        open={open}
        onClose={closeDrawer}
        title={messageUser}
        content={message}
      />
    </div>
  );
};

export default AskAtomcito;