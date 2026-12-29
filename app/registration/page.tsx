import { Suspense } from "react";
import Registration from "./registration";

type PageProps = {
  searchParams: Promise<{ role?: string }>;
};

export default async function RegistrationPage({ searchParams }: PageProps) {
  return (
    <Suspense fallback={null}>
      <RegistrationFromQuery searchParams={searchParams} />
    </Suspense>
  );
}

async function RegistrationFromQuery({ searchParams }: PageProps) {
  const params = await searchParams;
  const initialRole = params.role === "receiver" ? "receiver" : "donor";
  return <Registration initialRole={initialRole} />;
}
