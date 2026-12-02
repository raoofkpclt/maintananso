export default function SectionHead({ title, note }: { title: string; note: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-[30px] mb-12">
      <h2 className="max-w-[640px] text-[clamp(30px,4vw,50px)] font-extrabold text-navy">{title}</h2>
      <p className="max-w-[400px] m-0 text-mute">{note}</p>
    </div>
  );
}