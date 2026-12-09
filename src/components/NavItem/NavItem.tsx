import { NavItemProps } from "../../types/types";
// import MotionButton from "../MotionButton";
import { motion } from "motion/react";
import "./NavItem.css";

export default function NavItem({
  label,
  icon: Icon,
  flexCol,
  active,
  onClick,
  layoutId,
  children,
  gap = 2,
}: NavItemProps) {
  return (
    <>
      <button
        type="button"
        onClick={onClick}
        title={label}
        className={`
        relative
        flex
${flexCol ? "flex-col" : ""}
        w-full
        items-center
        cursor-pointer
        justify-center
        rounded-xl
        px-4
        py-3
        ${gap}
        text-white

        transition-all
        duration-200

        hover:bg-white/10
        hover:text-[#A7D129]
      `}
      >
        {active && (
          <motion.div
            layoutId={layoutId}
            className="
            absolute
            inset-0
            rounded-xl
            bg-white/10
          "
            transition={{
              type: "spring",
              stiffness: 500,
              damping: 35,
            }}
          />
        )}
        <div className="flex items-center justify-center">
          <Icon size={22} className="relative z-10 shrink-0" />
          <div className="relative right-2 bottom-5">{children}</div>
        </div>
          <motion.span
            initial={false}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 0.2,
            }}
            className={`
            relative
            z-10
            ml-2
            overflow-hidden
            whitespace-nowrap
            text-base
          `}
          >
            {label}
          </motion.span>
      </button>
    </>
  );
}
