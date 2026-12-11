import React from "react";
import { ArrowRight } from "lucide-react";
import { InputBoxProps } from "../../types/types";

const InputBox = ({ inputRef, fn, disabled }: InputBoxProps) => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message = inputRef.current?.value.trim();

    if (!message || disabled) return;

    fn(message);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full shrink-0 p-5">
      <div className="flex w-full justify-between rounded-full border border-[#4D869C]/30 bg-white p-3 shadow-sm dark:border-transparent dark:bg-[#181d1c] dark:shadow-none">
        <input
          ref={inputRef}
          disabled={disabled}
          className="m-2 w-full rounded-full bg-[#e8f1f5] p-3 text-neutral-900 outline-none placeholder:text-neutral-500 focus:ring-2 focus:ring-[#4D869C]/40 disabled:opacity-50 dark:bg-[#2c3533] dark:text-white dark:placeholder:text-neutral-400 dark:focus:ring-[#A7D129]/30"
          type="text"
          placeholder="Pregunta a Atomcito..."
        />

        <button
          type="submit"
          disabled={disabled}
          aria-label="Enviar mensaje"
          className="flex cursor-pointer items-center justify-center rounded-full bg-[#4D869C] bg-linear-to-br from-[#4D869C] to-[#2c5565] p-4 text-white transition-opacity hover:opacity-90 disabled:opacity-50 dark:bg-[#2c3533] dark:bg-none"
        >
          <ArrowRight />
        </button>
      </div>
    </form>
  );
};

export default InputBox;