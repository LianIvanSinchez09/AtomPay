import { useEffect, useRef } from "react";
import "@n8n/chat/style.css";
import { createChat } from "@n8n/chat";
import { ChatBot } from "../../types/types";
import { JSX } from "react";
import InputBox from "../../components/Atomcito/InputBox.tsx";
import Conversation from "../../components/Atomcito/Conversation.tsx";
import { trainChatBot } from "../../services/chatservice.ts";


const Atomcito = (): JSX.Element => {

  const user = JSON.parse(localStorage.getItem("user"))

  trainChatBot(user.id)

  return(
    <div className="h-full w-full">
      <Conversation/>
    </div>
  )
};

export default Atomcito;