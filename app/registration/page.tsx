import { Suspense } from "react";
import Registration from "./registration";

type PageProps = {
  searchParams: Promise<{
    role?: string;
    method?: string;
    name?: string;
    email?: string;
  }>;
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
  const initialMethod = params.method === "Google" ? "Google" : undefined;
  return (
    <Registration
      initialRole={initialRole}
      initialMethod={initialMethod}
      initialName={params.name}
      initialEmail={params.email}
    />
  );
}
