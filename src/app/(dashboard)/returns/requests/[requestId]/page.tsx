import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Package } from "lucide-react";
import InfoCard from "@/components/layout/infoCard";
import { getProduct } from "@/features/returns/api/getProducts";
import { getReturnRequests } from "@/features/returns/api/getReturnRequests";
import StatusBadge from "@/features/returns/components/StatusBadge";
import { RETURN_STATUSES } from "@/features/returns/types";
import { formatDate } from "@/features/returns/utils";

type Props = {
  params: Promise<{ requestId: string }>;
  searchParams: Promise<{ page?: string; status?: string }>;
};

// TODO: replace the "—" values when the backend provides these fields
const MISSING = "—";

const POLICY_CHECKS = [
  "Within return period",
  "Product eligible for return",
  "Product condition meets policy",
  "Required evidence provided",
  "Original packaging/accessories included",
];

export default function ReturnDetailsPage(props: Props) {
  return (
    <Suspense fallback={<p className="py-20 text-center">Loading request details…</p>}>
      <ReturnDetails {...props} />
    </Suspense>
  );
}

async function ReturnDetails({ params, searchParams }: Props) {
  const { requestId } = await params;
  const query = await searchParams;

  // TEMPORARY: there is no "get one request" endpoint yet, so we search the same list page
  const status = RETURN_STATUSES.find((s) => s === query.status);
  const page = Math.max(1, Math.floor(Number(query.page)) || 1);
  const { items } = await getReturnRequests({ status, page });
  const request = items.find((item) => item.id === requestId);
  if (!request) notFound();

  const product = request.productId ? await getProduct(request.productId) : null;
  const image = product?.product_image_url ?? request.image;

  return (
    <div className="mt-5.5">
      <div className="flex h-9 items-center gap-20 text-2xl">
        <h2>Request Number</h2>
        <span>{request.rmaNo}</span>
        <span className="flex">[<StatusBadge status={request.status} />]</span>
      </div>

      <div className="ml-1.75 mt-5.5 flex max-w-[1111px] flex-wrap items-stretch gap-x-4 gap-y-3">
        <InfoCard
          title="1.Product"
          icon={
            image ? (
              <Image src={image} alt={product?.product_name ?? "Product"} width={64} height={64} unoptimized className="size-16 object-contain" />
            ) : (
              <Package className="size-16 text-neutral-700" />
            )
          }
        >
          <p>{product?.product_name ?? MISSING}</p>
          <p>Item ID: <span className="text-status-pending">#{request.itemId}</span></p>
          <p>Price: {request.unitPrice === null ? MISSING : `${request.unitPrice.toLocaleString("en-US")}$`}</p>
        </InfoCard>

        <InfoCard title="2.Return Information">
          <p>Reason: {request.reason}</p>
          <p>Request Date: {formatDate(request.requestDate)}</p>
          <p>Return Type: {MISSING}</p>
          <p>Return amount: {MISSING}</p>
        </InfoCard>

        <InfoCard title="3.Customer Information" className="w-[379px]">
          <p>Customer name: {MISSING}</p>
          <p>Email: {MISSING}</p>
          <p>Phone number: {MISSING}</p>
          <p>Shipping address: {MISSING}</p>
        </InfoCard>

        <InfoCard title="4.Customer Notes">
          <p className="text-center">{request.note || MISSING}</p>
        </InfoCard>

        <InfoCard title="5. Return Policy Eligibility">
          {/* No check marks until the API confirms each rule */}
          <ul className="text-base">
            {POLICY_CHECKS.map((check) => (
              <li key={check}>{MISSING} {check}</li>
            ))}
          </ul>
        </InfoCard>
      </div>

      {request.status === "pending" && (
        // TODO: connect with server actions when the endpoints are ready
        <div className="mt-10 flex justify-center gap-12 text-2xl text-white">
          <button type="button" disabled className="h-14 w-[220px] rounded-2xl bg-accept disabled:cursor-not-allowed">Accept</button>
          <button type="button" disabled className="h-14 w-[220px] rounded-2xl bg-reject disabled:cursor-not-allowed">Reject</button>
        </div>
      )}
    </div>
  );
}
