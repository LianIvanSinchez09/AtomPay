import React from "react";
import Logo from "../../pages/public/Home/Logo";
import { UserCircle } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const NATIVE = 400;
const ORBIT2 = 1.2;
const SLOT = 60;
const SCALE = SLOT / (NATIVE * ORBIT2);

const Dialogue = ({ input, user }: DialogueProps) => {
  const isUser = user === "user";
  const { user: authUser } = useAuth();

  const avatarUrl = authUser?.avatarUrl;

  return (
    <div
      className={`flex w-full items-end gap-3 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {!isUser && (
        <div className="flex h-15 w-15 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#dbe9ef] dark:bg-[#2c3533]">
          <div
            style={{
              width: NATIVE,
              height: NATIVE,
              zoom: SCALE,
            }}
          >
            <Logo
              spinning={true}
              circle={false}
              bubbles={false}
              width={NATIVE}
              height={NATIVE}
            />
          </div>
        </div>
      )}
      <div
        className={`max-w-[75%] whitespace-pre-wrap wrap-break-word rounded  p-4 shadow-sm ${
          isUser
            ? "rounded-br-sm bg-[#4D869C] bg-linear-to-br from-[#4D869C] to-[#2c5565] text-white dark:bg-[#181d1c] dark:bg-none"
            : "rounded-bl-sm  border-[#4D869C]/40 bg-[#cfe3ec] bg-linear-to-br from-[#d9eaf1] to-[#a9cddc] text-neutral-900 dark:border-transparent dark:bg-[#2c3533] dark:bg-none dark:text-white dark:shadow-none"
        }`}
      >
        {input}
      </div>
      {isUser && (
        <div className="flex h-15 w-15 shrink-0 items-center justify-center">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt="Foto de perfil"
              className="h-10 w-10 rounded-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          ) : (
            <UserCircle
              size={40}
              className="text-neutral-400 dark:text-gray-400"
            />
          )}
        </div>
      )}
    </div>
  );
};

export default React.memo(Dialogue);
