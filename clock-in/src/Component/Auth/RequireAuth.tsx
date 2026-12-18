import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router";
import { apiFetch } from '../../lib/api';

type AuthStatus = "loading" | "authenticated" | "unauthenticated" | "error";

export default function RequireAuth() {
  const [status, setStatus] = useState<AuthStatus>("loading");

  useEffect(() => {
    const controller = new AbortController();

    async function checkSession() {
      try {
        const response = await apiFetch("/auth/me", {
          signal: controller.signal,
          cache: "no-store",
        });

        if (controller.signal.aborted) return;

        if (response.status === 401) {
          setStatus("unauthenticated");
        } else {
          setStatus(response.ok ? "authenticated" : "error");
        }
      } catch {
        if (!controller.signal.aborted) setStatus("error");
      }
    }

    void checkSession();

    return () => controller.abort();
  }, []);

  if (status === "loading") return <p>Memeriksa sesi...</p>;

  if (status === "error") return <p>Server tidak dapat dihubungi.</p>;

  if (status === "unauthenticated") {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}