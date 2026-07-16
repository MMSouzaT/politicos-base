import { MarcoTrajetoria } from "@/data/site";

export function Timeline({ items }: { items: MarcoTrajetoria[] }) {
  return (
    <ol className="relative border-l-2 border-gold-300/60 pl-8">
      {items.map((item) => (
        <li key={item.ano} className="relative pb-10 last:pb-0">
          <span className="absolute top-1 -left-[2.35rem] flex h-5 w-5 items-center justify-center rounded-full bg-navy-900 ring-4 ring-cream">
            <span className="h-2 w-2 rounded-full bg-gold-400" />
          </span>
          <p className="text-sm font-semibold tracking-wide text-gold-600 uppercase">{item.ano}</p>
          <h3 className="font-display mt-1 text-lg font-semibold text-navy-950">{item.titulo}</h3>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-navy-700/80">
            {item.descricao}
          </p>
        </li>
      ))}
    </ol>
  );
}
