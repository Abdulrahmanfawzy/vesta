"use client";

import { Button } from "@/components/ui/button";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div role="alert" className="py-20 text-center">
      <p className="mb-4">We couldn’t load the exchange requests.</p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
