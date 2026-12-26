import SectionHeader from "@/components/settings/SectionHeader"

export default function HelpCenterPage() {
  return (
    <>
      <SectionHeader title="FAQs" href="/settings/help-center/faqs" />
      <SectionHeader title="Contact Support" href="/settings/help-center/contact-support" />
      <SectionHeader title="My Support Tickets" href="/settings/help-center/tickets" />
    </>
  );
}