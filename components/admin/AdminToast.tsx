"use client";

import { useEffect } from "react";

export default function AdminToast({
  message,
  onDismiss,
}: {
  message: string;
  onDismiss: () => void;
}) {
  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(onDismiss, 3400);
    return () => window.clearTimeout(timer);
  }, [message, onDismiss]);

  return <div className={`toast${message ? " show" : ""}`} role="status">{message}</div>;
}
