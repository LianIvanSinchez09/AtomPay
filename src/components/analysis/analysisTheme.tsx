export const CARD = [
  "relative isolate w-full min-w-0 overflow-hidden border",
  "border-[#CDE8E5] bg-linear-to-b from-white to-[#EEF7FF]/70 shadow-sm",
  "dark:border-[#3E432E]/70 dark:from-[#3E432E]/25 dark:to-black",
  "dark:shadow-[inset_0_1px_0_0_rgba(205,232,229,0.07),0_12px_32px_-16px_rgba(0,0,0,0.9)]",
].join(" ");

export const PANEL = [
  "border border-[#CDE8E5] bg-[#EEF7FF]/70",
  "dark:border-[#3E432E]/60 dark:bg-black/50",
  "dark:shadow-[inset_0_1px_0_0_rgba(205,232,229,0.04)]",
].join(" ");

export const ICON_CHIP_BASE =
  "flex shrink-0 items-center justify-center rounded-xl border border-[#CDE8E5] dark:border-[#A7D129]/20";

export const ICON_CHIP = `${ICON_CHIP_BASE} bg-[#EEF7FF] dark:bg-[#3E432E]/60`;

export function CardGlow() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute -right-24 -top-24 -z-10 h-64 w-64 rounded-full bg-[#4D869C]/10 blur-3xl dark:bg-[#A7D129]/10"
    />
  );
}