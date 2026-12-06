import React, { memo } from "react";
import Dialogue from "./Dialogue";
import type { DialogueContainerProps } from "../../types/types";

const DialogueContainer = memo(({ messages }: DialogueContainerProps) => {
  return (
    <div className="flex flex-col gap-4 w-full">
      {messages.map((message) => (
        <Dialogue
          key={message.id}
          input={message.input}
          user={message.user}
        />
      ))}
    </div>
  );
});

export default DialogueContainer;