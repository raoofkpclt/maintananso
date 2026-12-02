import { WhatsAppIcon } from "../ui/Icons";
import { NUM } from "../../data/site";

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${NUM}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-[22px] right-[18px] z-40 flex items-center gap-2.5 rounded-full bg-[#25D366] p-3.5 text-[15px] font-bold text-white shadow-[0_14px_34px_-8px_rgba(37,211,102,.7)]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 animate-ring rounded-full border-2 border-[#25D366]"
      />
      <WhatsAppIcon className="size-[30px] flex-none" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap transition-all duration-300 group-hover:ml-0.5 group-hover:mr-2 group-hover:max-w-[150px] group-focus-visible:ml-0.5 group-focus-visible:mr-2 group-focus-visible:max-w-[150px]">
        Chat with us
      </span>
    </a>
  );
}