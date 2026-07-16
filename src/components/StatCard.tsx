export function StatCard({ valor, rotulo }: { valor: string; rotulo: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm">
      <p className="font-display text-4xl font-bold text-gold-400 sm:text-5xl">{valor}</p>
      <p className="mt-2 text-sm font-medium text-navy-200">{rotulo}</p>
    </div>
  );
}
