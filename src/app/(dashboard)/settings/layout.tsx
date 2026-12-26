import Header from "@/components/settings/Header"
import Tabs from "@/components/settings/Tabs"
export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background px-5 py-5 text-primary md:px-10">
      <Header />
      <Tabs />
      <section className="mt-8">{children}</section>
    </div>
  );
}