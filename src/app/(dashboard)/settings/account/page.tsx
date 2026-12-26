import AccountForm from "@/components/settings/AccountForm";
import SectionHeader from "@/components/settings/SectionHeader"

export default function AccountPage() {
  return (
    <>
      <SectionHeader title="Account and Profile" href="/settings" open />
      <AccountForm />
    </>
  );
}