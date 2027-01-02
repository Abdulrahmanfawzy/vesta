import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ResetForm } from "@/components/reset-form";

async function ResetContent() {
  if (!(await cookies()).has("resetToken")) redirect("/forgot-password");
  return <ResetForm />;
}

export default function Page() {
  return (
    <Suspense fallback={null}>
      <ResetContent />
    </Suspense>
  );
}