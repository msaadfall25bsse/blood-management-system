import type { Metadata } from "next";
import "./admin.css";

export const metadata: Metadata = {
  title: "Admin Dashboard — Community Blood Donation & Stock System",
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return children;
}
