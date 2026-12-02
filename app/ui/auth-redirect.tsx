"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

const AUTH_STORAGE_KEY = "vainam-authenticated";
const PROTECTED_ROUTES: string[] = ["/dashboard", "/finance", "/notifications", "/apps", "/calendar"];

/** Sets the authentication state in local storage and dispatches a change event. */
export function setVainamAuthenticated(): void {
  window.localStorage.setItem(AUTH_STORAGE_KEY, "true");
  window.dispatchEvent(new Event("vainam-auth-changed"));
}

/** Checks whether the user is authenticated based on local storage. */
export function isVainamAuthenticated(): boolean {
  return window.localStorage.getItem(AUTH_STORAGE_KEY) === "true";
}

/** Handles authentication-based route redirection for protected pages and root. */
export default function AuthRedirect(): null {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const loggedIn = isVainamAuthenticated();
    const isProtectedRoute = PROTECTED_ROUTES.some(
      (route) => pathname === route || pathname.startsWith(`${route}/`),
    );

    if (loggedIn && pathname === "/") {
      router.replace("/dashboard");
      return;
    }

    if (!loggedIn && isProtectedRoute) {
      router.replace("/");
    }
  }, [pathname, router]);

  return null;
}