export default function PageTitle({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-7 max-w-2xl">
      <h1 className="font-serif text-2xl md:text-[1.75rem] leading-tight">{title}</h1>
      {children && <p className="text-[0.95rem] leading-relaxed mt-2">{children}</p>}
    </div>
  );
}
