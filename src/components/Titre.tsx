export function Titre({ children, intro }: { children: React.ReactNode; intro?: string }) {
  return (
    <div className="mb-8">
      <h1 className="text-3xl sm:text-4xl font-bold leading-tight">{children}</h1>
      {intro && <p className="mt-3 text-lg text-texte-doux whitespace-pre-line">{intro}</p>}
    </div>
  );
}
