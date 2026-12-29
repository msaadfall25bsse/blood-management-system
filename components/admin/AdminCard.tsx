import type { ReactNode } from "react";

export default function AdminCard({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return <article id={id} className={`card ${className}`.trim()}>{children}</article>;
}
