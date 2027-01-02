import TicketDetails from "@/components/settings/tickets/TicketDetails"

export default async function TicketPage({
  params,
}: {
  params: Promise<{ ticketId: string }>;
}) {
  const { ticketId } = await params;
  return <TicketDetails id={ticketId} />;
}