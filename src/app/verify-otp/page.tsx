import { Suspense } from "react";
import { OtpForm } from "@/components/otp-form";

type Props = { searchParams: Promise<{ email?: string }> };

async function OtpContent({ searchParams }: Props) {
  const { email = "" } = await searchParams;
  return <OtpForm email={email} />;
}

export default function Page(props: Props) {
  return (
    <Suspense fallback={null}>
      <OtpContent {...props} />
    </Suspense>
  );
}