import Logo from "../../../pages/public/Home/Logo";

const NATIVE = 400;
const ORBIT2 = 1.2;
const SLOT = 60;
const SCALE = SLOT / (NATIVE * ORBIT2);

const AnswerAtomcito = ({ content }: { content: string }) => {
  return (
    <div className="flex min-w-0 items-end gap-3">
      <div className="w-15 h-15 shrink-0 rounded-full bg-[#2c3533] flex items-center justify-center overflow-hidden">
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

      {content && (
        <div className="rounded-2xl rounded-bl-sm bg-[#2c3533] p-4 text-white whitespace-pre-wrap wrap-break-word">
          {content}
        </div>
      )}
    </div>
  );
};

export default AnswerAtomcito;