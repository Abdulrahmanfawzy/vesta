import Image from "next/image";

export function AuthShell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="relative flex min-h-screen items-center justify-center bg-[url('/login-bg.jpg')] bg-cover bg-center p-4 ">
        <Image
                src="/login-sc.jpg"
                alt=""
                fill
                priority
                sizes="100vw"
                className="-z-10 h-full object-fill opacity-80 "
              />
      
      <Image src="/vesta-icon.svg" alt="Vesta" width={181} height={181} className="absolute left-6 top-3 drop-shadow-[0_2px_5px_rgba(0,0,0,0.4)]" />
      <div className="w-full max-w-lg">
        <h1 className=" text-center text-[48px] font-bold leading-[150%] tracking-[-1.1%] text-white font-inter mb-12">{title}</h1>
        <div className="rounded-3xl p-4 bg-white text-black border border-border ">{children}</div>
      </div>
    </main>
  );
}