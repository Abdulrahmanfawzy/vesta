import NotificationToggle from "@/components/settings/NotificationToggle";
import SectionHeader from "@/components/settings/SectionHeader"

export default function SettingsPage() {
  return (
    <>
      <SectionHeader title="Account and Profile" href="/settings/account" />
      <NotificationToggle />
      <SectionHeader title="Return & Refund Settings" href="/settings/return-policies" />
    </>
  );
}