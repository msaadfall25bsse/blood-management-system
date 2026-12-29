import { Suspense } from "react";
import ForgotPassword from "./forgot-password";

type PageProps = {
  searchParams: Promise<{ role?: string }>;
};

export default function ForgotPasswordPage({ searchParams }: PageProps) {
  return (
    <Suspense fallback={null}>
      <ForgotPasswordFromQuery searchParams={searchParams} />
    </Suspense>
  );
}

async function ForgotPasswordFromQuery({ searchParams }: PageProps) {
  const params = await searchParams;
  const role = params.role === "donor" || params.role === "receiver" ? params.role : "admin";
  return <ForgotPassword initialRole={role} />;
}
