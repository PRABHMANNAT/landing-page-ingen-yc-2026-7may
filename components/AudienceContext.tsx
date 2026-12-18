"use client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
export type Audience = "student" | "recruiter";
export function useAudience(initialStudent = false) {
  const path = usePathname(),
    router = useRouter();
  const [student, set] = useState(initialStudent);
  useEffect(() => {
    const read = () =>
      set(new URLSearchParams(location.search).get("view") === "student");
    read();
    window.addEventListener("popstate", read);
    window.addEventListener("audiencechange", read);
    return () => {
      window.removeEventListener("popstate", read);
      window.removeEventListener("audiencechange", read);
    };
  }, [path]);
  const local = path === "/features" || path === "/demo";
  const audience: Audience =
    path === "/students" || (local && student) ? "student" : "recruiter";
  function setAudience(value: Audience) {
    if (local) {
      window.history.pushState(
        null,
        "",
        path + (value === "student" ? "?view=student" : ""),
      );
      window.dispatchEvent(new Event("audiencechange"));
    } else router.push(value === "student" ? "/students" : "/");
  }
  return { audience, setAudience };
}
