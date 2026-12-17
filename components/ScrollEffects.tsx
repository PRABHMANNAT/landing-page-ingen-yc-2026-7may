"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export default function ScrollEffects() {
  const path = usePathname();
  useEffect(() => {
    let stop: (() => void) | undefined;
    let disposed = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        import("./scroll").then(({ mount }) => {
          if (!disposed) stop = mount();
        });
      },
      { rootMargin: "500px" },
    );
    document
      .querySelectorAll("main>section:not(:first-child),.tools,.tour,footer")
      .forEach((el) => observer.observe(el));
    return () => {
      disposed = true;
      stop?.();
      observer.disconnect();
    };
  }, [path]);
  return null;
}
