import Image from "next/image";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-dvh font-sans text-bark bg-cream lg:grid lg:grid-cols-2">
      <div className="hidden lg:block relative bg-bark">
        <Image src="/hero/02.jpg" alt="" fill priority sizes="50vw" className="object-cover" />
      </div>
      <div className="flex min-h-dvh items-center justify-center px-5 py-12">
        <div className="w-full max-w-sm">
          <Image src="/ada-logo.png" alt="ADA Design" width={160} height={80} priority className="h-16 w-auto mb-10 mix-blend-multiply" />
          {children}
        </div>
      </div>
    </main>
  );
}
