import { Suspense } from "react";
import LoginPage from "./login";

type PageProps = {
  searchParams: Promise<{ role?: string }>;
};

export default function Page({ searchParams }: PageProps) {
  return (
    <Suspense fallback={null}>
      <LoginFromQuery searchParams={searchParams} />
    </Suspense>
  );
}

async function LoginFromQuery({ searchParams }: PageProps) {
  const params = await searchParams;
  const initialRole =
    params.role === "donor" ? "donor" : params.role === "receiver" ? "receiver" : "admin";
  return <LoginPage initialRole={initialRole} />;
}
