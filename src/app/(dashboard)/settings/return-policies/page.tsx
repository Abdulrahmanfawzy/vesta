import ReturnPolicies from "@/components/settings/ReturnPolicies"
import SectionHeader from "@/components/settings/SectionHeader"

export default function ReturnPoliciesPage() {
  return (
    <>
      <SectionHeader title="Return & Refund Settings" href="/settings" open />
      <ReturnPolicies />
    </>
  );
}