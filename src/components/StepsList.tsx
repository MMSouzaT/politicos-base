export function StepsList({
  steps,
}: {
  steps: { titulo: string; descricao: string }[];
}) {
  return (
    <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <li
          key={step.titulo}
          className="relative rounded-2xl border border-navy-950/8 bg-white p-6 shadow-card"
        >
          <span className="font-display flex h-10 w-10 items-center justify-center rounded-full bg-navy-950 text-base font-semibold text-gold-300">
            {index + 1}
          </span>
          <h3 className="font-display mt-4 text-base font-semibold text-navy-950">
            {step.titulo}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-navy-700/80">{step.descricao}</p>
        </li>
      ))}
    </ol>
  );
}
