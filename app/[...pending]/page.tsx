import { notFound, redirect } from "next/navigation";

// Only send page visits to early access. Missing files and endpoints stay 404s.
export default async function PendingPage({
  params,
}: {
  params: Promise<{ pending: string[] }>;
}) {
  const { pending } = await params;
  if (
    ["api", "_next", ".well-known"].includes(pending[0]) ||
    pending.some((part) => part.includes("."))
  )
    notFound();
  redirect("/signup");
}
